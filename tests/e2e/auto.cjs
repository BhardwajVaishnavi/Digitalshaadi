// End-to-end run with automatic video switched on (NEXT_PUBLIC_AUTO_VIDEO=1).
// Run with: tests/e2e/run.sh auto
const { createHmac } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { writeFileSync, readFileSync } = require('node:fs');
const path = require('node:path');
const TMP = process.env.E2E_TMP;
const VIDEO_FILE = path.join(TMP, 'auto-video.mp4');
const { chromium } = require('playwright');
const pg = require('pg');

const APP = process.env.NEXT_PUBLIC_APP_URL;
const SECRET = process.env.CASHFREE_SECRET_KEY;
const pool = new pg.Pool({ connectionString: process.env.E2E_DATABASE_URL });

let failures = 0;
function check(name, ok, detail) {
  if (!ok) failures++;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail !== undefined ? '  -> ' + detail : ''));
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const post = (path, body, headers) => fetch(APP + path, { method: 'POST', headers: { 'content-type': 'application/json', ...(headers || {}) }, body: typeof body === 'string' ? body : JSON.stringify(body) });
const one = async (sql, params) => (await pool.query(sql, params)).rows[0];

function webhook(cfOrderId, rupees, paymentId) {
  const body = JSON.stringify({ type: 'PAYMENT_SUCCESS_WEBHOOK', data: { order: { order_id: cfOrderId, order_amount: rupees }, payment: { cf_payment_id: paymentId, payment_status: 'SUCCESS', payment_amount: rupees } } });
  const ts = String(Date.now());
  const sig = createHmac('sha256', SECRET).update(ts + body).digest('base64');
  return post('/api/webhooks/cashfree', body, { 'x-webhook-timestamp': ts, 'x-webhook-signature': sig });
}
async function waitFor(orderId, test, seconds) {
  for (let i = 0; i < seconds * 2; i++) {
    const row = await one('select * from orders where id = $1', [orderId]);
    if (test(row)) return row;
    await sleep(500);
  }
  return one('select * from orders where id = $1', [orderId]);
}
function probe(file) {
  return JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]).toString());
}

const events = [
  { id: 'a1', type: 'HALDI', title: 'Haldi', date: '2027-03-10', time: '10:00', venue: 'Kapoor Residence', city: 'Delhi', mapUrl: 'https://maps.app.goo.gl/haldi' },
  { id: 'a2', type: 'SANGEET', title: 'Sangeet', date: '2027-03-11', time: '19:00', venue: 'The Leela', city: 'Delhi', mapUrl: '' },
  { id: 'a3', type: 'WEDDING', title: 'Wedding', date: '2027-03-12', time: '18:30', venue: 'ITC Maurya', city: 'Delhi', mapUrl: 'https://maps.app.goo.gl/wedding' },
  { id: 'a4', type: 'RECEPTION', title: 'Reception', date: '2027-03-13', time: '20:00', venue: 'ITC Maurya', city: 'Delhi', mapUrl: '' },
];
const wedding = { brideName: 'Meera', groomName: 'Kabir', hostingSide: 'BRIDE', brideParents: 'Mrs. Lata & Mr. Vinod Kapoor', groomParents: 'Mrs. Rekha & Mr. Sunil Malhotra', tradition: 'HINDU', invocation: '॥ श्री गणेशाय नमः ॥', hashtag: '#MeeraKaKabir', events };
const orderBody = (over) => ({ templateSlug: 'minimal-cream', wedding, tier: 'BUNDLE', bumps: ['OTHER_SIDE', 'EXPRESS'], contact: { name: 'Riya Kapoor', phone: '9876543210', email: 'riya@example.com' }, whatsappConsent: true, ...(over || {}) });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ httpCredentials: { username: process.env.ADMIN_USER, password: process.env.ADMIN_PASSWORD } });
  const page = await ctx.newPage();
  const pageErrors = [];
  // Record which page an error happened on; a bare message is hard to trace.
  page.on('pageerror', (e) => pageErrors.push(page.url().replace(APP, '') + ' :: ' + e.message.slice(0, 700)));
  // A development build reports hydration problems on the console, with the full explanation.
  page.on('console', (m) => {
    if (m.type() === 'error' && /hydrat/i.test(m.text())) pageErrors.push(page.url().replace(APP, '') + ' :: ' + m.text().slice(0, 2500));
  });

  // ---- site wording follows the switch ------------------------------------
  const home = await (await fetch(APP + '/')).text();
  check('pricing and FAQ promise video in minutes, not 24 hours', home.includes('ready in minutes') && !home.includes('within 24 hours'));
  check('no "video" badges when every design has one', !home.includes('Video + image'));

  // ---- order on a design that had no video before ---------------------------
  let res = await post('/api/orders', orderBody());
  const created = await res.json();
  let row = await one('select * from orders where id = $1', [created.orderId]);
  check('express add-on is dropped and not charged when video is automatic', res.status === 200 && row.amount_paise === 124800 && !row.bumps.includes('EXPRESS'), row.amount_paise + ' ' + row.bumps);

  res = await post('/api/internal/video', { orderId: created.orderId });
  check('video function refuses callers without the secret', res.status === 401, res.status);

  const t0 = Date.now();
  await webhook(row.cashfree_order_id, 1248, 'pay_auto_1');
  row = await waitFor(created.orderId, (r) => r.fulfilment === 'VIDEO_PENDING' || r.fulfilment === 'DELIVERED', 90);
  const tStatics = ((Date.now() - t0) / 1000).toFixed(0);
  const orderUrl = APP + '/order/' + created.orderId + '?k=' + created.token;
  await page.goto(orderUrl, { waitUntil: 'domcontentloaded' });
  await page.getByText('Congratulations').waitFor({ timeout: 20000 });
  const waiting = await page.locator('main').innerText();
  check('while the video renders, images are downloadable and the page says the video is on its way', waiting.includes('being created') && (await page.getByRole('link', { name: 'Download', exact: true }).count()) === 10, 'statics after ' + tStatics + 's');

  row = await waitFor(created.orderId, (r) => r.fulfilment === 'DELIVERED' || r.video_status === 'FAILED', 240);
  const tTotal = ((Date.now() - t0) / 1000).toFixed(0);
  const videos = row.deliverables.filter((d) => d.kind === 'VIDEO');
  check('order is delivered automatically with a video for each family', row.fulfilment === 'DELIVERED' && row.video_status === 'DONE' && videos.length === 2 && row.deliverables.length === 12, row.fulfilment + '/' + row.video_status + ' after ' + tTotal + 's');
  check('video rendered once', row.video_attempts === 1, row.video_attempts);
  const sentMail = (await (await fetch(process.env.SUPABASE_URL + '/_state')).json()).emails.filter((m) => m.to[0] === 'riya@example.com');
  check('customer gets the "invitations ready" email, then one "video ready" email', sentMail.filter((m) => m.subject.includes('are ready')).length === 1 && sentMail.filter((m) => m.subject.includes('video invitation')).length === 1, sentMail.map((m) => m.subject).join(' | '));

  await page.getByRole('link', { name: 'Download', exact: true }).nth(11).waitFor({ timeout: 20000 });
  check('order page updates by itself to show the videos', (await page.getByRole('link', { name: 'Download', exact: true }).count()) === 12);
  const href = await page.locator('li', { hasText: 'Video invitation' }).first().getByRole('link').getAttribute('href');
  writeFileSync(VIDEO_FILE, Buffer.from(await (await fetch(href)).arrayBuffer()));
  const info = probe(VIDEO_FILE);
  const v = info.streams.find((s) => s.codec_type === 'video');
  const a = info.streams.find((s) => s.codec_type === 'audio');
  const duration = Number(info.format.duration);
  const sizeMb = readFileSync(VIDEO_FILE).length / 1024 / 1024;
  check('video is 720x1280 H.264, 20.1 s for 4 functions with closing card', v.codec_name === 'h264' && v.width === 720 && v.height === 1280 && Math.abs(duration - 20.1) < 0.3, v.width + 'x' + v.height + ' ' + duration.toFixed(2) + 's');
  check('video carries the music track', Boolean(a) && a.codec_name === 'aac', a ? a.codec_name : 'no audio');
  check('video is small enough to send on WhatsApp (under 16 MB)', sizeMb < 16, sizeMb.toFixed(2) + ' MB');

  await page.goto(APP + '/admin', { waitUntil: 'networkidle' });
  const admin = await page.locator('body').innerText();
  check('nothing lands in the team video queue', admin.includes('No videos waiting.'));

  // ---- correction made while a video is rendering -----------------------------
  res = await post('/api/orders', orderBody({ contact: { name: 'Second Buyer', phone: '9876500002', email: 'second@example.com' }, bumps: [] }));
  const second = await res.json();
  let row2 = await one('select * from orders where id = $1', [second.orderId]);
  await webhook(row2.cashfree_order_id, 999, 'pay_auto_2');
  row2 = await waitFor(second.orderId, (r) => r.fulfilment === 'VIDEO_PENDING' && r.video_status === 'RENDERING', 90);
  const midRender = row2.video_status === 'RENDERING';
  await page.goto(APP + '/admin/orders/' + second.orderId, { waitUntil: 'networkidle' });
  await page.locator('#c-groomName').fill('Kabir Singh');
  await page.getByRole('button', { name: 'Save correction and re-render' }).click();
  await page.getByText('Saved. New files are being prepared').waitFor({ timeout: 15000 });
  row2 = await waitFor(second.orderId, (r) => r.fulfilment === 'DELIVERED' && r.video_status === 'DONE', 240);
  const project2 = await one('select data from projects where id = $1', [row2.project_id]);
  check('correction during a render: order ends delivered with corrected details and one video', midRender && row2.fulfilment === 'DELIVERED' && project2.data.groomName === 'Kabir Singh' && row2.deliverables.filter((d) => d.kind === 'VIDEO').length === 1, 'caught mid-render=' + midRender + ' ' + row2.fulfilment);
  const log = readFileSync(path.join(TMP, 'server.log'), 'utf8');
  check('the video with the old details was discarded', log.includes('was superseded and discarded'));

  // ---- single-function plan has no video ----------------------------------------
  res = await post('/api/orders', orderBody({ wedding: { ...wedding, events: [events[2]] }, tier: 'STARTER', bumps: [], contact: { name: 'Third Buyer', phone: '9876500003', email: 'third@example.com' } }));
  const third = await res.json();
  let row3 = await one('select * from orders where id = $1', [third.orderId]);
  await webhook(row3.cashfree_order_id, 499, 'pay_auto_3');
  row3 = await waitFor(third.orderId, (r) => r.fulfilment === 'DELIVERED', 90);
  check('single-function order is delivered without a video', row3.fulfilment === 'DELIVERED' && row3.deliverables.length === 2 && !row3.deliverables.some((d) => d.kind === 'VIDEO'));

  // ---- builder -------------------------------------------------------------------
  await page.goto(APP + '/create?template=minimal-cream', { waitUntil: 'networkidle' });
  await page.fill('#brideName', 'A');
  await page.fill('#groomName', 'B');
  await page.locator('input[type=date]').first().fill('2027-03-05');
  await page.getByRole('button', { name: '+ Haldi' }).click();
  await page.locator('input[type=date]').nth(1).fill('2027-03-04');
  await page.getByRole('button', { name: 'See my invitations →' }).last().click();
  await page.getByRole('button', { name: 'Continue to checkout →' }).click();
  await page.waitForSelector('text=Choose your plan');
  const checkout = await page.locator('main').innerText();
  check('checkout offers no express add-on and shows no "pick a video design" warning', !checkout.includes('Express video delivery') && !checkout.includes('is an image and PDF design') && checkout.includes('Second set for the other family'));

  check('no browser errors on any page', pageErrors.length === 0, JSON.stringify(pageErrors));
  console.log(failures === 0 ? '\nALL CHECKS PASSED' : '\n' + failures + ' CHECK(S) FAILED');
  await browser.close();
  await pool.end();
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error('E2E crashed:', e);
  process.exit(2);
});
