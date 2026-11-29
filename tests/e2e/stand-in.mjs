// Test stand-in for the three outside services the app talks to, so the full
// order -> payment -> delivery path can run without real accounts (see README.md here):
//   /rest/v1     the subset of the Supabase REST API the app uses, backed by a real local Postgres
//   /storage/v1  file uploads and signed links, kept on disk
//   /pg          Cashfree's Orders API (create / fetch), plus /pg/_pay/<id> to simulate a payment
//   /emails      the email provider: messages are kept so the checks can read login codes
import http from 'node:http';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.E2E_DATABASE_URL });
const FILES = path.join(process.env.E2E_TMP || '.', 'files');
const PORT = Number(process.env.E2E_STAND_IN_PORT || 54331);
const cfOrders = new Map();
const uploads = [];
const removed = [];
const emails = [];

const colTypes = {};
const colRows = await pool.query("select table_name, column_name, udt_name from information_schema.columns where table_schema='public'");
for (const r of colRows.rows) {
  if (!colTypes[r.table_name]) colTypes[r.table_name] = {};
  colTypes[r.table_name][r.column_name] = r.udt_name;
}

function ident(s) {
  if (!/^[a-z_][a-z0-9_]*$/.test(s)) throw new Error('bad identifier ' + s);
  return '"' + s + '"';
}

function encode(table, col, v) {
  const type = colTypes[table] ? colTypes[table][col] : undefined;
  return type === 'jsonb' && v !== null ? JSON.stringify(v) : v;
}

// Split on commas that are not inside parentheses or double quotes.
function splitTop(s) {
  const out = [];
  let depth = 0;
  let cur = '';
  let quoted = false;
  for (const ch of s) {
    if (ch === '"') quoted = !quoted;
    if (!quoted && ch === '(') depth++;
    if (!quoted && ch === ')') depth--;
    if (!quoted && ch === ',' && depth === 0) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur) out.push(cur);
  return out;
}

function unquote(v) {
  return v.startsWith('"') && v.endsWith('"') ? v.slice(1, -1) : v;
}

const OPS = { eq: '=', neq: '<>', lt: '<', gte: '>=', gt: '>', lte: '<=' };

function cond(col, expr, params) {
  const dot = expr.indexOf('.');
  const op = expr.slice(0, dot);
  const raw = expr.slice(dot + 1);
  if (op === 'in') {
    params.push(splitTop(raw.slice(1, -1)).map(unquote));
    return ident(col) + ' = any($' + params.length + ')';
  }
  if (op === 'ilike') {
    params.push(unquote(raw).replace(/\*/g, '%'));
    return ident(col) + ' ilike $' + params.length;
  }
  if (op === 'is') {
    if (raw !== 'null') throw new Error('unsupported is.' + raw);
    return ident(col) + ' is null';
  }
  if (!OPS[op]) throw new Error('unsupported op ' + op);
  params.push(unquote(raw));
  return ident(col) + ' ' + OPS[op] + ' $' + params.length;
}

// "(a.eq.1,and(b.eq.2,c.lt.3))" -> list of SQL conditions, joined by the caller.
function logic(expr, params) {
  return splitTop(expr.slice(1, -1)).map((part) => {
    const m = /^(and|or)(\(.*\))$/s.exec(part);
    if (m) return '(' + logic(m[2], params).join(m[1] === 'and' ? ' and ' : ' or ') + ')';
    const dot = part.indexOf('.');
    return cond(part.slice(0, dot), part.slice(dot + 1), params);
  });
}

function where(query, params) {
  const parts = [];
  for (const [k, v] of query) {
    if (['select', 'order', 'limit', 'offset', 'columns'].includes(k)) continue;
    if (k === 'or') parts.push('(' + logic(v, params).join(' or ') + ')');
    else if (k === 'and') parts.push('(' + logic(v, params).join(' and ') + ')');
    else parts.push(cond(k, v, params));
  }
  return parts.length ? ' where ' + parts.join(' and ') : '';
}

function selectList(sel) {
  if (!sel || sel === '*') return 't.*';
  return splitTop(sel.replace(/\s/g, ''))
    .map((c) => {
      if (c === '*') return 't.*';
      if (c === 'projects(*)') return '(select row_to_json(p) from projects p where p.id = t.project_id) as projects';
      return 't.' + ident(c);
    })
    .join(', ');
}

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (d) => chunks.push(d));
    req.on('end', () => resolve(Buffer.concat(chunks)));
  });
}

function send(res, code, obj) {
  res.writeHead(code, { 'content-type': 'application/json' });
  res.end(obj === undefined ? '' : JSON.stringify(obj));
}

async function rest(req, res, url) {
  const segments = url.pathname.split('/'); // ['', 'rest', 'v1', <table> | 'rpc', <fn>]
  const first = segments[3];
  const second = segments[4];
  const body = await readBody(req);

  if (first === 'rpc') {
    const args = JSON.parse(body.toString() || '{}');
    const keys = Object.keys(args);
    const call = keys.map((k, i) => ident(k) + ' => $' + (i + 1)).join(', ');
    const r = await pool.query('select ' + ident(second) + '(' + call + ') as v', keys.map((k) => args[k]));
    return send(res, 200, r.rows[0].v);
  }

  const table = first;
  const query = [...url.searchParams];
  const params = [];
  const wantsRows = (req.headers.prefer || '').includes('return=representation');
  const single = (req.headers.accept || '').includes('vnd.pgrst.object');
  const sel = url.searchParams.get('select');

  const reply = (rows) => {
    if (!single) return send(res, 200, rows);
    if (rows.length !== 1) {
      return send(res, 406, { code: 'PGRST116', details: rows.length + ' rows', message: 'JSON object requested, multiple (or no) rows returned' });
    }
    return send(res, 200, rows[0]);
  };

  if (req.method === 'GET') {
    let sql = 'select ' + selectList(sel) + ' from ' + ident(table) + ' t' + where(query, params);
    const order = url.searchParams.get('order');
    if (order) {
      const [col, dir] = order.split('.');
      sql += ' order by ' + ident(col) + (dir === 'desc' ? ' desc' : ' asc');
    }
    const limit = url.searchParams.get('limit');
    if (limit) sql += ' limit ' + Number(limit);
    const offset = url.searchParams.get('offset');
    if (offset) sql += ' offset ' + Number(offset);
    return reply((await pool.query(sql, params)).rows);
  }

  if (req.method === 'POST') {
    const row = JSON.parse(body.toString());
    const cols = Object.keys(row);
    const sql =
      'insert into ' + ident(table) + ' as t (' + cols.map(ident).join(', ') + ') values (' + cols.map((_, i) => '$' + (i + 1)).join(', ') + ') returning ' + selectList(sel);
    const r = await pool.query(sql, cols.map((c) => encode(table, c, row[c])));
    return wantsRows ? reply(r.rows) : send(res, 201);
  }

  if (req.method === 'PATCH') {
    const row = JSON.parse(body.toString());
    const cols = Object.keys(row);
    cols.forEach((c) => params.push(encode(table, c, row[c])));
    const sets = cols.map((c, i) => ident(c) + ' = $' + (i + 1)).join(', ');
    const sql = 'update ' + ident(table) + ' as t set ' + sets + where(query, params) + ' returning ' + selectList(sel);
    const r = await pool.query(sql, params);
    return wantsRows ? reply(r.rows) : send(res, 204);
  }

  if (req.method === 'DELETE') {
    const r = await pool.query('delete from ' + ident(table) + ' as t' + where(query, params) + ' returning ' + selectList(sel), params);
    return wantsRows ? reply(r.rows) : send(res, 204);
  }

  return send(res, 405, { message: 'unsupported method' });
}

async function storage(req, res, p) {
  const signPrefix = '/storage/v1/object/sign/';
  const publicPrefix = '/storage/v1/object/public/';
  const objectPrefix = '/storage/v1/object/';

  if (p.startsWith(signPrefix)) {
    const key = decodeURIComponent(p.slice(signPrefix.length));
    if (req.method === 'POST') {
      const body = JSON.parse((await readBody(req)).toString() || '{}');
      // Batch signing: POST /object/sign/<bucket> with { expiresIn, paths }.
      if (Array.isArray(body.paths)) {
        return send(res, 200, body.paths.map((item) => ({ path: item, signedURL: '/object/sign/' + key + '/' + item + '?token=test', error: null })));
      }
      return send(res, 200, { signedURL: '/object/sign/' + key + '?token=test' });
    }
    const file = await readFile(path.join(FILES, key));
    // Like Supabase Storage, files can be fetched from any origin (the order page's share buttons do this).
    res.writeHead(200, { 'content-type': key.endsWith('.pdf') ? 'application/pdf' : key.endsWith('.mp4') ? 'video/mp4' : 'image/png', 'access-control-allow-origin': '*' });
    return res.end(file);
  }
  if (p.startsWith(publicPrefix)) {
    const file = await readFile(path.join(FILES, decodeURIComponent(p.slice(publicPrefix.length))));
    res.writeHead(200, { 'content-type': 'image/jpeg' });
    return res.end(file);
  }
  if (req.method === 'DELETE') {
    // supabase-js remove(): DELETE /object/<bucket> with { prefixes: [paths] }
    const bucket = decodeURIComponent(p.slice(objectPrefix.length));
    const { prefixes = [] } = JSON.parse((await readBody(req)).toString() || '{}');
    for (const item of prefixes) {
      await rm(path.join(FILES, bucket, item), { force: true });
      removed.push(bucket + '/' + item);
    }
    return send(res, 200, prefixes.map((name) => ({ name })));
  }
  if (req.method === 'POST') {
    const key = decodeURIComponent(p.slice(objectPrefix.length));
    const data = await readBody(req);
    await mkdir(path.dirname(path.join(FILES, key)), { recursive: true });
    await writeFile(path.join(FILES, key), data);
    uploads.push({ key, bytes: data.length, type: req.headers['content-type'] });
    return send(res, 200, { Key: key, Id: 'x' });
  }
  return send(res, 404, { message: 'no storage route' });
}

async function cashfree(req, res, p) {
  if (p === '/pg/orders' && req.method === 'POST') {
    if (req.headers['x-client-secret'] !== process.env.CASHFREE_SECRET_KEY || req.headers['x-api-version'] !== '2023-08-01') {
      return send(res, 401, { message: 'bad credentials' });
    }
    const o = JSON.parse((await readBody(req)).toString());
    const customer = o.customer_details || {};
    const meta = o.order_meta || {};
    const valid =
      /^[A-Za-z0-9_-]{3,45}$/.test(o.order_id || '') && o.order_amount > 0 && o.order_currency === 'INR' && /^\d{10}$/.test(customer.customer_phone || '') && customer.customer_id && meta.return_url;
    if (!valid) return send(res, 400, { message: 'invalid order request' });
    const rec = {
      order_id: o.order_id,
      order_amount: o.order_amount,
      order_status: 'ACTIVE',
      payment_session_id: 'session_' + o.order_id,
      return_url: meta.return_url,
      notify_url: meta.notify_url,
    };
    cfOrders.set(o.order_id, rec);
    return send(res, 200, rec);
  }
  if (p.startsWith('/pg/orders/') && req.method === 'GET') {
    const rec = cfOrders.get(decodeURIComponent(p.slice('/pg/orders/'.length)));
    return rec ? send(res, 200, rec) : send(res, 404, { message: 'order not found' });
  }
  if (p.startsWith('/pg/_pay/')) {
    const rec = cfOrders.get(p.slice('/pg/_pay/'.length));
    if (rec) rec.order_status = 'PAID';
    return send(res, 200, rec || {});
  }
  return send(res, 404, { message: 'no cashfree route' });
}

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    const p = url.pathname;
    try {
      if (p.startsWith('/rest/v1/')) return await rest(req, res, url);
      if (p.startsWith('/storage/v1/object/')) return await storage(req, res, p);
      if (p.startsWith('/pg/')) return await cashfree(req, res, p);
      if (p === '/emails' && req.method === 'POST') {
        // Stand-in for the email provider: keep each message so the checks can read login codes.
        if (req.headers.authorization !== 'Bearer ' + process.env.RESEND_API_KEY) return send(res, 401, { message: 'bad key' });
        emails.push(JSON.parse((await readBody(req)).toString()));
        return send(res, 200, { id: 'email_' + emails.length });
      }
      if (p === '/_state') return send(res, 200, { uploads, removed, emails, cfOrders: [...cfOrders.values()] });
      return send(res, 404, { message: 'no route ' + p });
    } catch (e) {
      console.error(req.method, req.url, e.message);
      return send(res, 500, { message: String(e.message), code: e.code });
    }
  })
  .listen(PORT, () => console.log('test stand-in listening on ' + PORT));
