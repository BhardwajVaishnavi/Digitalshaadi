// End-to-end run of the paid path with videos made by hand (the default mode).
// Run with: tests/e2e/run.sh manual
const { createHmac } = require('node:crypto');
const { chromium } = require('playwright');
const pg = require('pg');

const APP = process.env.NEXT_PUBLIC_APP_URL;
const STACK = process.env.SUPABASE_URL;
const SECRET = process.env.CASHFREE_SECRET_KEY;
const pool = new pg.Pool({ connectionString: process.env.E2E_DATABASE_URL });

let failures = 0;
const pageErrors = [];
let errorsSeen = 0;
let openBrowser = null;
const rscLog = [];
function check(name, ok, detail) {
  // Say where a browser error first showed up, so it can be traced to a step.
  if (pageErrors.length > errorsSeen) {
    console.log('  (browser error appeared before the next check: ' + pageErrors.slice(errorsSeen).join(' | ').slice(0, 300) + ')');
    errorsSeen = pageErrors.length;
  }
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

async function waitFor(orderId, wanted, seconds) {
  for (let i = 0; i < seconds; i++) {
    const row = await one('select fulfilment from orders where id = $1', [orderId]);
    if (wanted.includes(row.fulfilment)) return row.fulfilment;
    await sleep(1000);
  }
  return (await one('select fulfilment from orders where id = $1', [orderId])).fulfilment;
}

const wedding = {
  brideName: 'Meera',
  groomName: 'Kabir',
  hostingSide: 'BRIDE',
  brideParents: 'Mrs. Lata & Mr. Vinod Kapoor',
  groomParents: 'Mrs. Rekha & Mr. Sunil Malhotra',
  tradition: 'HINDU',
  invocation: '॥ श्री गणेशाय नमः ॥',
  hashtag: '#MeeraKaKabir',
  events: [
    { id: 'a1', type: 'HALDI', title: 'Haldi', date: '2027-03-10', time: '10:00', venue: 'Kapoor Residence', city: 'Delhi', mapUrl: 'https://maps.app.goo.gl/haldi' },
    { id: 'a2', type: 'SANGEET', title: 'Sangeet', date: '2027-03-11', time: '19:00', venue: 'The Leela', city: 'Delhi', mapUrl: '' },
    { id: 'a3', type: 'WEDDING', title: 'Wedding', date: '2027-03-12', time: '18:30', venue: 'ITC Maurya', city: 'Delhi', mapUrl: 'https://maps.app.goo.gl/wedding' },
    { id: 'a4', type: 'RECEPTION', title: 'Reception', date: '2027-03-13', time: '20:00', venue: 'ITC Maurya', city: 'Delhi', mapUrl: '' },
  ],
};
const orderBody = (over) => ({
  templateSlug: 'royal-maroon',
  wedding,
  tier: 'BUNDLE',
  bumps: ['OTHER_SIDE', 'EXPRESS', 'OTHER_SIDE'],
  contact: { name: 'Riya Kapoor', phone: '+91 98765 43210', email: 'riya@example.com' },
  whatsappConsent: true,
  tracking: { utm: { utm_source: 'meta', utm_campaign: 'hindu_test' }, sourceUrl: APP + '/create' },
  ...(over || {}),
});

(async () => {
  const browser = await chromium.launch();
  openBrowser = browser;
  const ctx = await browser.newContext({ httpCredentials: { username: process.env.ADMIN_USER, password: process.env.ADMIN_PASSWORD } });
  const page = await ctx.newPage();
  // Background refreshes of the main page (React Server Component requests), reported if the run crashes.
  const started = new Map();
  page.on('request', (r) => { if (r.headers()['rsc'] || (r.resourceType() === 'script' && r.url().includes('/_next/'))) started.set(r, Date.now()); });
  const settle = (r, outcome) => {
    if (!started.has(r)) return;
    rscLog.push(`${new Date().toISOString().slice(11, 23)} ${r.url().replace(APP, '').slice(0, 70)} ${outcome} after ${Date.now() - started.get(r)} ms`);
    started.delete(r);
    if (rscLog.length > 30) rscLog.shift();
  };
  page.on('requestfinished', async (r) => {
    const response = await r.response();
    let note = String(response?.status());
    if (r.url().includes('/order/') && started.has(r)) {
      const body = await response.text().catch(() => '');
      note += ` (${body.length} bytes, preparing=${body.includes('Preparing your high-quality')}, download=${body.includes('"Download"') || body.includes('>Download<')})`;
    }
    settle(r, note);
  });
  page.on('requestfailed', (r) => settle(r, 'failed: ' + r.failure()?.errorText));
  // Record which page an error happened on; a bare message is hard to trace.
  page.on('pageerror', (e) => pageErrors.push(page.url().replace(APP, '') + ' :: ' + e.message.slice(0, 700)));
  // With E2E_DUMP_DIR set, keep the server's HTML and the page as the browser ended up with it
  // whenever a browser error happens, so a mismatch can be compared line by line.
  if (process.env.E2E_DUMP_DIR) {
    const fs = require('node:fs');
    let lastDocument = null;
    page.on('response', async (r) => {
      if (r.request().resourceType() === 'document' && r.status() === 200) {
        try { lastDocument = { url: r.url(), body: await r.text() }; } catch { /* redirects have no body */ }
      }
    });
    page.on('pageerror', async () => {
      const n = pageErrors.length;
      await new Promise((r) => setTimeout(r, 1500));
      fs.writeFileSync(process.env.E2E_DUMP_DIR + '/error-' + n + '-server.html', lastDocument ? lastDocument.url + '\n' + lastDocument.body : 'none');
      fs.writeFileSync(process.env.E2E_DUMP_DIR + '/error-' + n + '-client.html', await page.content());
    });
  }
  // A development build reports hydration problems on the console, with the full explanation.
  page.on('console', (m) => {
    if (m.type() === 'error' && /hydrat/i.test(m.text())) pageErrors.push(page.url().replace(APP, '') + ' :: ' + m.text().slice(0, 2500));
  });

  // ---- 1. create order -------------------------------------------------
  let res = await post('/api/orders', orderBody());
  let created = await res.json();
  check('order is created with a payment session', res.status === 200 && Boolean(created.paymentSessionId), res.status + ' ' + JSON.stringify(created).slice(0, 120));
  const orderId = created.orderId;
  const token = created.token;
  let row = await one('select * from orders where id = $1', [orderId]);
  check('server computed the price itself (999 + 249 + 149, duplicate add-on ignored)', row.amount_paise === 139700, row.amount_paise);
  check('order starts unpaid', row.status === 'CREATED' && row.fulfilment === 'PENDING');
  const project = await one('select * from projects where id = $1', [row.project_id]);
  check('phone normalised and consent + campaign stored', project.phone === '9876543210' && project.whatsapp_consent === true && project.tracking.utm.utm_campaign === 'hindu_test', project.phone);
  check('blank map link stored as not provided', project.data.events[1].mapUrl === undefined);

  res = await post('/api/orders', orderBody({ contact: { name: 'No Email', phone: '9876543299' } }));
  check('checkout needs an email (it is the customer\'s login)', res.status === 400, (await res.json()).error);

  res = await post('/api/orders', orderBody({ tier: 'STARTER' }));
  check('plan too small for 4 functions is refused', res.status === 400, (await res.json()).error);

  // ---- 2. order page before paying --------------------------------------
  const orderUrl = APP + '/order/' + orderId + '?k=' + token;
  await page.goto(orderUrl, { waitUntil: 'networkidle' });
  check('unpaid order page offers to pay', (await page.content()).includes('Your payment is not complete yet') && (await page.getByRole('button', { name: /Pay ₹1,397 now/ }).count()) === 1);
  // The order page streams (it shows a loading placeholder first), so a refused visitor gets the
  // "not found" message in a 200 response rather than a 404 status. What matters is what they see.
  const refused = await (await fetch(APP + '/order/' + orderId + '?k=wrongtoken')).text();
  check('order page needs the secret link', refused.includes('We could not find that page') && !refused.includes('Meera') && !refused.includes('9876543210'));
  res = await fetch(APP + '/render/' + orderId + '?secret=' + process.env.RENDER_SECRET + '&event=0');
  check('unpaid order cannot be rendered clean, even with the render secret', res.status === 404, res.status);

  // ---- 3. webhooks ---------------------------------------------------------
  res = await webhook(row.cashfree_order_id, 999, 'pay_wrong');
  row = await one('select * from orders where id = $1', [orderId]);
  check('webhook with the wrong amount does not mark the order paid', res.status === 200 && row.status === 'CREATED');

  res = await webhook(row.cashfree_order_id, 1397, 'pay_1001');
  const res2 = await webhook(row.cashfree_order_id, 1397, 'pay_1001');
  row = await one('select * from orders where id = $1', [orderId]);
  check('signed payment webhook marks the order paid', res.status === 200 && row.status === 'PAID' && row.cf_payment_id === 'pay_1001', row.status);
  check('duplicate webhook is accepted and changes nothing', res2.status === 200 && row.cf_payment_id === 'pay_1001');

  // ---- 4. fulfilment -------------------------------------------------------
  const state = await waitFor(orderId, ['VIDEO_PENDING', 'DELIVERED', 'FAILED'], 90);
  row = await one('select * from orders where id = $1', [orderId]);
  check('files rendered; order waits only for its video', state === 'VIDEO_PENDING', state + ' attempts=' + row.fulfil_attempts);
  const kinds = row.deliverables.map((d) => d.kind);
  check('4 images + 1 PDF for each family (10 files)', kinds.filter((k) => k === 'IMAGE').length === 8 && kinds.filter((k) => k === 'PDF').length === 2, kinds.join(','));
  check('rendered once despite two webhooks', row.fulfil_attempts === 1, row.fulfil_attempts);

  await page.goto(orderUrl, { waitUntil: 'networkidle' });
  const html = await page.content();
  check('paid order page shows downloads and the video note', html.includes('Congratulations') && (await page.getByRole('link', { name: 'Download', exact: true }).count()) === 10 && html.includes('within 2 hours'));
  // ---- 4b. the private link: kept out of the address bar, easy to keep ----------------
  check('the secret key is moved out of the address bar', page.url() === APP + '/order/' + orderId, page.url().replace(APP, ''));
  await page.reload({ waitUntil: 'networkidle' });
  check('the order still opens after a refresh', (await page.locator('main').innerText()).includes('Congratulations'));
  check('the page offers the full private link to copy or send to WhatsApp', (await page.getByLabel('Your private order link').inputValue()) === orderUrl && (await page.getByRole('button', { name: 'Send to my WhatsApp' }).count()) === 1);
  const stranger = await browser.newContext();
  const strangerPage = await stranger.newPage();
  const strangerRes = await strangerPage.goto(APP + '/order/' + orderId, { waitUntil: 'networkidle' });
  const strangerText = await strangerPage.locator('body').innerText();
  check('without the private link, the order cannot be opened', strangerText.includes('We could not find that page') && !strangerText.includes('Congratulations') && !strangerText.includes('Download'));
  const headers = strangerRes.headers();
  check('pages refuse to be framed by other sites', headers['x-frame-options'] === 'DENY' && headers['x-content-type-options'] === 'nosniff');
  await stranger.close();
  check('no share buttons on a browser that cannot share files', (await page.getByRole('button', { name: /Share/ }).count()) === 0);

  // A phone that can share: stub the browser's share sheet and record what it is handed.
  const phone = await browser.newContext();
  await phone.addInitScript(() => {
    window.__shared = [];
    navigator.canShare = () => true;
    navigator.share = async (data) => {
      window.__shared.push((data.files || []).map((f) => f.name + '|' + f.type + '|' + f.size));
    };
  });
  const phonePage = await phone.newPage();
  await phonePage.goto(orderUrl, { waitUntil: 'networkidle' });
  await phonePage.getByRole('button', { name: 'Share all 4 images on WhatsApp' }).click();
  await phonePage.waitForFunction(() => window.__shared.length === 1, null, { timeout: 20000 });
  const shared = await phonePage.evaluate(() => window.__shared[0]);
  check('"share all" hands this family\'s four images to the phone\'s share sheet', shared.length === 4 && shared.every((f) => /\.png\|image\/png\|\d{5,}$/.test(f)), shared.map((f) => f.split('|')[0]).join(', '));
  check('each file also has its own share button', (await phonePage.getByRole('button', { name: 'Share', exact: true }).count()) === 10);
  await phone.close();

  check('wedding 100+ days away sees print and production offers', html.includes('See this design on real card stock') && html.includes('Check our team'));
  const href = await page.getByRole('link', { name: 'Download', exact: true }).first().getAttribute('href');
  const file = Buffer.from(await (await fetch(href)).arrayBuffer());
  check('downloaded image is a 1080x1920 PNG', file.readUInt32BE(16) === 1080 && file.readUInt32BE(20) === 1920, file.readUInt32BE(16) + 'x' + file.readUInt32BE(20));
  const pdfHref = await page.locator('li', { hasText: 'All functions · PDF' }).first().getByRole('link').getAttribute('href');
  const pdf = Buffer.from(await (await fetch(pdfHref)).arrayBuffer()).toString('latin1');
  check('PDF has 4 pages and the 2 map links', (pdf.match(/\/Type\s*\/Page[^s]/g) || []).length === 4 && pdf.includes('maps.app.goo.gl/haldi') && pdf.includes('maps.app.goo.gl/wedding'), (pdf.match(/\/Type\s*\/Page[^s]/g) || []).length + ' pages');

  // ---- 5. upsell lead + rate limit -------------------------------------------
  res = await post('/api/leads', { orderId, token, kind: 'PRODUCTION', details: { 'What are you looking for?': 'Wedding film', Budget: '₹1.5 – ₹5 lakh' } });
  const lead = await one("select * from leads where order_id = $1 and kind = 'PRODUCTION'", [orderId]);
  check('production lead saved with a score', res.status === 200 && lead && lead.score >= 50, lead && lead.score);
  res = await post('/api/leads', { orderId, token: 'nope', kind: 'PRODUCTION', details: {} });
  check('lead with a wrong token is refused', res.status === 404, res.status);
  let last = 0;
  for (let i = 0; i < 12; i++) last = (await post('/api/leads', { orderId, token, kind: 'ADDON', details: { n: String(i) } })).status;
  const leadCount = Number((await one('select count(*) from leads where order_id = $1', [orderId])).count);
  check('lead flood is cut off by the rate limit', last === 429 && leadCount <= 10, 'last=' + last + ' saved=' + leadCount);

  // ---- 6. print sample kit, confirmed on return (no webhook) -----------------
  res = await post('/api/orders/sample-kit', { orderId, token, address: { line1: '12 Lodhi Road', city: 'New Delhi', state: 'Delhi', pincode: '110003' } });
  const kit = await res.json();
  check('sample kit order opens a payment session', res.status === 200 && Boolean(kit.paymentSessionId), JSON.stringify(kit).slice(0, 100));
  const kitRow = await one("select * from orders where product = 'PRINT_SAMPLE_KIT' and project_id = $1", [row.project_id]);
  await fetch(STACK + '/pg/_pay/' + kitRow.cashfree_order_id);
  await page.goto(APP + '/order/' + kitRow.id + '?k=' + kitRow.access_token, { waitUntil: 'networkidle' });
  const kitAfter = await one('select * from orders where id = $1', [kitRow.id]);
  const kitLead = await one("select * from leads where order_id = $1 and kind = 'PRINT_SAMPLE'", [kitRow.id]);
  check('returning from payment confirms the kit without a webhook', kitAfter.status === 'PAID' && (await page.content()).includes('Your sample kit is confirmed'), kitAfter.status);
  check('paid kit creates a print lead with the address', Boolean(kitLead) && kitLead.details.address.pincode === '110003' && kitAfter.fulfilment === 'MANUAL');
  check('kit page links back to the invitations', (await page.getByRole('link', { name: 'Back to my invitations' }).count()) === 1);

  // ---- 6b. invoices -------------------------------------------------------------
  const inv = await one('select * from invoices where order_id = $1', [orderId]);
  const kitInv = await one('select * from invoices where order_id = $1', [kitRow.id]);
  check('a tax invoice is issued at payment, numbered in sequence', inv && inv.kind === 'TAX_INVOICE' && inv.number === 'TST/26-27/00001' && kitInv && kitInv.number === 'TST/26-27/00002', inv && inv.number + ' / ' + (kitInv && kitInv.number));
  const t = inv.data.totals;
  check('digital order: CGST and SGST in the seller\'s state, adding up to what was paid', inv.data.intraState && t.cgstPaise > 0 && t.sgstPaise > 0 && t.igstPaise === 0 && t.taxablePaise + t.cgstPaise + t.sgstPaise === 139700 && inv.data.lines.length === 3, JSON.stringify(t));
  check('kit sent to Delhi from Maharashtra: IGST, with the delivery address', !kitInv.data.intraState && kitInv.data.totals.igstPaise === 15239 && kitInv.data.placeOfSupply.code === '07' && kitInv.data.buyer.address.includes('110003'));
  const pdfRes = await page.request.get(APP + '/order/' + orderId + '/invoice');
  const pdfBytes = Buffer.from(await pdfRes.body());
  check('the customer downloads the invoice as a PDF', pdfRes.status() === 200 && pdfBytes.slice(0, 4).toString() === '%PDF' && (pdfRes.headers()['content-disposition'] || '').includes('invoice-TST-26-27-00001.pdf'), pdfRes.status() + ' ' + pdfRes.headers()['content-disposition']);
  const strangerInvoice = await fetch(APP + '/order/' + orderId + '/invoice');
  check('nobody else can download it', strangerInvoice.status === 404, strangerInvoice.status);
  check('the order page links to the invoice', (await (await page.goto(orderUrl, { waitUntil: 'networkidle' }), page.getByRole('link', { name: 'Download your invoice (PDF)' }).count())) === 1);
  const csvRes = await page.request.get(APP + '/admin/invoices.csv');
  const csv = await csvRes.text();
  check('the accountant\'s register lists both invoices with their tax', csvRes.status() === 200 && csv.split('\r\n').length === 4 && csv.includes('"TST/26-27/00001"') && csv.includes('"Delhi (07)"') && csv.includes('"1397.00"'), csv.split('\r\n')[1]);
  check('the register is behind the admin password', (await fetch(APP + '/admin/invoices.csv')).status === 401);

  // ---- 7. admin: video queue --------------------------------------------------
  res = await fetch(APP + '/admin');
  check('admin is closed without a password', res.status === 401, res.status);
  await page.goto(APP + '/admin', { waitUntil: 'networkidle' });
  let admin = await page.content();
  check('admin lists the order in the video queue, marked express', admin.includes('Videos to make') && admin.includes('EXPRESS') && admin.includes('Riya Kapoor'));
  const adminText = await page.locator('body').innerText();
  check('admin shows the leads and revenue', adminText.includes('PRODUCTION') && adminText.includes('PRINT SAMPLE') && adminText.includes('₹2,396'));
  await page.getByLabel('Video link').first().fill('https://files.example.com/meera-kabir.mp4');
  await page.getByRole('button', { name: 'Deliver' }).first().click();
  await page.waitForLoadState('networkidle');
  await sleep(500);
  row = await one('select * from orders where id = $1', [orderId]);
  check('attaching a video link delivers the order', row.fulfilment === 'DELIVERED' && row.deliverables.some((d) => d.kind === 'VIDEO' && d.url.includes('meera-kabir.mp4')), row.fulfilment);
  const videoMails = (await (await fetch(STACK + '/_state')).json()).emails.filter((m) => m.to[0] === 'riya@example.com' && m.subject.includes('video invitation'));
  check('the customer is emailed when their video is ready', videoMails.length === 1 && videoMails[0].text.includes('/order/' + orderId + '?k=' + token));

  // ---- 7b. won lead and the scorecard ------------------------------------------------
  await page.goto(APP + '/admin', { waitUntil: 'networkidle' });
  const leadRow = page.locator('tr', { hasText: 'Wedding film' });
  await leadRow.getByLabel('Lead status').selectOption('WON');
  await leadRow.getByLabel('Amount sold for, in rupees (when won)').fill('75,000');
  await leadRow.getByLabel('Notes').fill('Booked 2-day film package');
  await leadRow.getByRole('button', { name: 'Save' }).click();
  await page.waitForLoadState('networkidle');
  await sleep(500);
  const wonLead = await one("select * from leads where order_id = $1 and kind = 'PRODUCTION'", [orderId]);
  check('marking a lead won records what it sold for', wonLead.status === 'WON' && wonLead.won_value_paise === 7500000 && wonLead.notes === 'Booked 2-day film package', wonLead.status + ' ' + wonLead.won_value_paise);
  await page.goto(APP + '/admin/scorecard?days=all', { waitUntil: 'networkidle' });
  const score = await page.locator('body').innerText();
  // One buyer: invite 1,397 + sample kit 999 + won upsell 75,000.
  check('scorecard adds invites, kits and won upsells into revenue per buyer', score.includes('₹77,396') && score.includes('REVENUE PER BUYER'), (score.match(/REVENUE PER BUYER\s+\S+/) || [''])[0].replace(/\s+/g, ' '));
  const campaignRow = await page.locator('tr', { hasText: 'hindu_test' }).first().innerText();
  check('scorecard credits the campaign with its buyer, kit and upsell', /hindu_test\s+1\s+₹1,397\s+1\s+\d+\s+₹75,000\s+₹77,396/.test(campaignRow), campaignRow.replace(/\s+/g, ' '));
  check('scorecard lists the design that sold', score.includes('Royal Maroon'));

  // ---- 8. admin: correction -----------------------------------------------------
  await page.goto(APP + '/admin/orders/' + orderId, { waitUntil: 'networkidle' });
  const fixText = await page.locator('body').innerText();
  check('correction page shows the allowance and the video warning', fixText.includes('Corrections used: 0 of 2') && fixText.includes('delivered video'));
  await page.locator('#c-brideName').fill('Meera Devi');
  await page.getByLabel('Venue').nth(2).fill('Taj Palace');
  await page.getByRole('button', { name: 'Save correction and re-render' }).click();
  await page.getByText('Saved. New files are being prepared').waitFor({ timeout: 15000 });
  const afterFix = await waitFor(orderId, ['VIDEO_PENDING', 'DELIVERED', 'FAILED'], 90);
  row = await one('select * from orders where id = $1', [orderId]);
  const fixed = await one('select * from projects where id = $1', [row.project_id]);
  check('correction saved to the wedding details', fixed.data.brideName === 'Meera Devi' && fixed.data.events[2].venue === 'Taj Palace', fixed.data.brideName);
  check('files re-rendered, old video withdrawn, back in the video queue', afterFix === 'VIDEO_PENDING' && row.deliverables.length === 10 && !row.deliverables.some((d) => d.kind === 'VIDEO') && row.meta.corrections === 1, afterFix + ' files=' + row.deliverables.length);
  await page.goto(APP + '/admin/orders/' + orderId, { waitUntil: 'networkidle' });
  await page.locator('#c-brideName').fill('');
  await page.getByRole('button', { name: 'Save correction and re-render' }).click();
  const alert = page.locator('div.text-red-700[role="alert"]');
  await alert.waitFor({ timeout: 15000 });
  check('invalid correction is refused with a reason', (await alert.innerText()).includes("bride's name"), await alert.innerText());
  const unchanged = await one('select meta from orders where id = $1', [orderId]);
  check('refused correction is not counted', unchanged.meta.corrections === 1, unchanged.meta.corrections);

  // ---- 8b. accounts: login by email code, history, own edits, versions ----------------
  const mail = async (to, subjectPart) => {
    const { emails } = await (await fetch(STACK + '/_state')).json();
    return emails.filter((m) => m.to[0] === to && m.subject.includes(subjectPart)).pop();
  };
  const readyMail = await mail('riya@example.com', 'are ready');
  check('customer is emailed their private link after paying', Boolean(readyMail) && readyMail.text.includes(orderUrl) && readyMail.text.includes('/account') && readyMail.text.includes('60 days'));

  const mine = await browser.newContext();
  const acct = await mine.newPage();
  acct.on('pageerror', (e) => pageErrors.push('account ' + acct.url().replace(APP, '') + ' :: ' + e.message.slice(0, 300)));
  await acct.goto(APP + '/account', { waitUntil: 'networkidle' });
  check('"My invitations" asks a visitor to log in', acct.url().startsWith(APP + '/login'), acct.url().replace(APP, ''));
  await acct.getByLabel('Email you used at checkout').fill('Riya@Example.com');
  await acct.getByRole('button', { name: 'Email me a login code' }).click();
  await acct.getByLabel('Login code').waitFor({ timeout: 15000 });
  const codeMail = await mail('riya@example.com', 'login code');
  const code = (codeMail.text.match(/\b(\d{6})\b/) || [])[1];
  const stored = await one("select code_hash from login_codes where email = 'riya@example.com' order by created_at desc limit 1");
  check('login code is emailed, and only a hash of it is stored', /^\d{6}$/.test(code) && stored.code_hash.length === 64 && !stored.code_hash.includes(code));
  await acct.getByLabel('Login code').fill(code === '000000' ? '111111' : '000000');
  await acct.getByRole('button', { name: 'Log in' }).click();
  await acct.locator('p[role="alert"]').waitFor({ timeout: 15000 });
  check('a wrong code is refused', (await acct.locator('p[role="alert"]').innerText()).includes('not right'));
  await acct.getByLabel('Login code').fill(code);
  await acct.getByRole('button', { name: 'Log in' }).click();
  await acct.getByRole('heading', { name: 'My invitations' }).waitFor({ timeout: 15000 });
  const history = await acct.locator('main').innerText();
  check('after login the account lists the invitation and the sample kit', history.includes('Meera Devi & Kabir') && history.includes('Complete Wedding Bundle') && history.includes('version 2') && history.includes('Printed Card Sample Kit') && history.includes('available until'), history.replace(/\s+/g, ' ').slice(0, 120));
  res = await post('/api/auth/verify', { email: 'riya@example.com', code });
  check('a login code works only once', res.status === 401, res.status);

  await acct.getByRole('link', { name: 'Open and download' }).first().click();
  await acct.getByText('Congratulations').waitFor({ timeout: 15000 });
  check('a logged-in customer opens their order without the private link', acct.url() === APP + '/order/' + orderId && (await acct.getByRole('link', { name: 'Download', exact: true }).count()) === 10);
  check('the order page offers a self-edit with the corrections left', (await acct.locator('main').innerText()).includes('You have 1 free correction left'));

  await acct.getByRole('link', { name: 'Edit details' }).click();
  await acct.getByRole('heading', { name: 'Edit your invitation' }).waitFor({ timeout: 15000 });
  check('customers can correct details but not switch design', (await acct.locator('#c-template').count()) === 0 && (await acct.locator('#c-brideName').inputValue()) === 'Meera Devi');
  await acct.getByLabel('Venue').nth(0).fill('Kapoor Farmhouse');
  await acct.getByRole('button', { name: 'Save and remake my invitations' }).click();
  await acct.waitForURL(APP + '/order/' + orderId, { timeout: 20000 });
  const afterEdit = await waitFor(orderId, ['VIDEO_PENDING', 'DELIVERED', 'FAILED'], 90);
  row = await one('select * from orders where id = $1', [orderId]);
  const editedProject = await one('select data from projects where id = $1', [row.project_id]);
  const versionRows = (await pool.query('select version, replaced_by, jsonb_array_length(deliverables) as files, data from order_versions where order_id = $1 order by version', [orderId])).rows;
  check('the customer\'s edit is saved and re-rendered as version 3', afterEdit === 'VIDEO_PENDING' && row.version === 3 && row.meta.corrections === 2 && editedProject.data.events[0].venue === 'Kapoor Farmhouse' && row.deliverables.length === 10, afterEdit + ' v' + row.version);
  check('each replaced version is kept with its own files', versionRows.length === 2 && versionRows[0].replaced_by === 'team' && versionRows[1].replaced_by === 'customer' && versionRows[1].files === 10 && versionRows[0].data.brideName === 'Meera' && versionRows[1].data.events[0].venue === 'Kapoor Residence', JSON.stringify(versionRows.map((v) => [v.version, v.replaced_by, v.files])));
  check('new files live in their own version folder', row.deliverables.every((d) => d.path.startsWith(orderId + '/v3/')));
  await acct.goto(APP + '/order/' + orderId, { waitUntil: 'networkidle' });
  await acct.getByText('Earlier versions (2)').click();
  const oldLink = await acct.locator('details', { hasText: 'Earlier versions' }).getByRole('link').first().getAttribute('href');
  const oldFile = Buffer.from(await (await fetch(oldLink)).arrayBuffer());
  check('an earlier version can still be downloaded', oldFile.readUInt32BE(16) === 1080 && oldLink.includes('/v2/'), oldLink.split('/object/sign/')[1]);
  check('with no corrections left, the customer is pointed to the team', (await acct.locator('main').innerText()).includes('used the free corrections'));
  await acct.goto(APP + '/order/' + orderId + '/edit', { waitUntil: 'networkidle' });
  check('the edit page refuses once the allowance is used', (await acct.locator('main').innerText()).includes('used all 2 free corrections') && (await acct.getByRole('button', { name: 'Save and remake my invitations' }).count()) === 0);

  // Someone else's account cannot open this order.
  const other = await browser.newContext();
  const otherPage = await other.newPage();
  await otherPage.goto(APP + '/login', { waitUntil: 'networkidle' });
  await otherPage.getByLabel('Email you used at checkout').fill('stranger@example.com');
  await otherPage.getByRole('button', { name: 'Email me a login code' }).click();
  await otherPage.getByLabel('Login code').waitFor({ timeout: 15000 });
  await otherPage.getByLabel('Login code').fill(((await mail('stranger@example.com', 'login code')).text.match(/\b(\d{6})\b/) || [])[1]);
  await otherPage.getByRole('button', { name: 'Log in' }).click();
  await otherPage.getByRole('heading', { name: 'My invitations' }).waitFor({ timeout: 15000 });
  const emptyHistory = await otherPage.locator('main').innerText();
  await otherPage.goto(APP + '/order/' + orderId, { waitUntil: 'networkidle' });
  check('a different account sees an empty history and cannot open this order', emptyHistory.includes('Nothing here yet') && (await otherPage.locator('body').innerText()).includes('We could not find that page'));
  await other.close();

  // ---- 8c. after 60 days ---------------------------------------------------------------
  // A second, recent order that must survive the clean-up untouched.
  res = await post('/api/orders', orderBody({ templateSlug: 'minimal-cream', wedding: { ...wedding, events: [wedding.events[2]] }, tier: 'STARTER', bumps: [], contact: { name: 'Keep Me', phone: '9811100001', email: 'keep@example.com' } }));
  const keep = await res.json();
  const keepRow = await one('select * from orders where id = $1', [keep.orderId]);
  await webhook(keepRow.cashfree_order_id, 499, 'pay_keep');
  await waitFor(keep.orderId, ['DELIVERED', 'FAILED'], 90);

  await pool.query("update orders set expires_at = now() - interval '1 day' where id = $1", [orderId]);
  await acct.goto(APP + '/order/' + orderId, { waitUntil: 'networkidle' });
  const expiredText = await acct.locator('main').innerText();
  check('an order past 60 days shows no files and cannot be edited', expiredText.includes('files have been removed') && (await acct.getByRole('link', { name: 'Download', exact: true }).count()) === 0 && !expiredText.includes('Edit details') && !expiredText.includes('Earlier versions'));
  await acct.goto(APP + '/account', { waitUntil: 'networkidle' });
  check('it also leaves the account history', !(await acct.locator('main').innerText()).includes('Complete Wedding Bundle'));
  res = await fetch(APP + '/api/internal/cleanup');
  check('the clean-up job cannot be run by outsiders', res.status === 401, res.status);
  res = await fetch(APP + '/api/internal/cleanup', { headers: { authorization: 'Bearer ' + process.env.CRON_SECRET } });
  const cleaned = await res.json();
  const { removed } = await (await fetch(STACK + '/_state')).json();
  row = await one('select * from orders where id = $1', [orderId]);
  const leftVersions = await one('select coalesce(sum(jsonb_array_length(deliverables)), 0)::int as files from order_versions where order_id = $1', [orderId]);
  // 10 files for each of the three versions (the hand-attached video was a link, not a stored file).
  check('the clean-up job removes that order\'s files, including earlier versions', res.status === 200 && cleaned.orders === 1 && cleaned.files === 30 && removed.filter((f) => f.includes(orderId)).length === 30 && row.files_deleted_at !== null && row.deliverables.length === 0 && leftVersions.files === 0, JSON.stringify(cleaned));
  const kept = await one('select fulfilment, files_deleted_at, deliverables from orders where id = $1', [keep.orderId]);
  const keptFile = await fetch(STACK + '/storage/v1/object/sign/deliverables/' + kept.deliverables[0].path);
  check('an order inside its 60 days is left alone', kept.fulfilment === 'DELIVERED' && kept.files_deleted_at === null && kept.deliverables.length === 2 && keptFile.status === 200 && removed.every((f) => f.includes(orderId)));
  res = await fetch(APP + '/api/internal/cleanup', { headers: { authorization: 'Bearer ' + process.env.CRON_SECRET } });
  check('running the clean-up again does nothing more', (await res.json()).orders === 0);

  await acct.getByRole('button', { name: 'Log out' }).click();
  await acct.waitForURL(APP + '/', { timeout: 15000 });
  await acct.goto(APP + '/account', { waitUntil: 'networkidle' });
  check('after logging out, the history is closed again', acct.url().startsWith(APP + '/login'));
  await mine.close();

  // ---- 9. photo design + abandoned checkout ----------------------------------------
  const pixel = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  res = await post('/api/orders', orderBody({ templateSlug: 'photo-arch-ivory', tier: 'PREMIUM', bumps: [], photoDataUrl: pixel, contact: { name: 'Arjun Mehta', phone: '9123456780', email: 'arjun@example.com' }, whatsappConsent: false }));
  const photoOrder = await res.json();
  const photoProject = await one('select p.* from projects p join orders o on o.project_id = p.id where o.id = $1', [photoOrder.orderId]);
  check('couple photo is stored and linked', res.status === 200 && /\/object\/public\/uploads\/.+\.png$/.test(photoProject.data.photoUrl || ''), photoProject.data.photoUrl);
  res = await post('/api/orders', orderBody({ photoDataUrl: 'data:text/html;base64,PHNjcmlwdD4=', templateSlug: 'photo-arch-ivory', contact: { name: 'Nisha Rao', phone: '9123456781', email: 'nisha@example.com' } }));
  const badPhoto = await one('select p.data from projects p join orders o on o.project_id = p.id where o.id = $1', [(await res.json()).orderId]);
  check('a non-image upload is ignored', badPhoto.data.photoUrl === undefined);
  await page.goto(APP + '/admin', { waitUntil: 'networkidle' });
  const arjunRow = await page.locator('tr', { hasText: 'Arjun Mehta' }).innerText();
  const nishaRow = await page.locator('tr', { hasText: 'Nisha Rao' }).innerText();
  check('abandoned checkout without consent shows no WhatsApp link; with consent it does', arjunRow.includes('No WhatsApp consent') && nishaRow.includes('WhatsApp +91 9123456781'), arjunRow.replace(/\s+/g, ' ').slice(0, 90));

  // ---- 9b. customer returns before the webhook arrives ---------------------------
  const single = { ...wedding, events: [wedding.events[2]] };
  res = await post('/api/orders', orderBody({ templateSlug: 'floral-blush', wedding: single, tier: 'STARTER', bumps: [], contact: { name: 'Dev Shah', phone: '9811122233', email: 'dev@example.com' } }));
  const early = await res.json();
  const earlyRow = await one('select * from orders where id = $1', [early.orderId]);
  await fetch(STACK + '/pg/_pay/' + earlyRow.cashfree_order_id);
  await page.goto(APP + '/order/' + early.orderId + '?k=' + early.token, { waitUntil: 'domcontentloaded' });
  // The placeholder is sent first in the page stream; by the time we look, the real content may
  // already have replaced it, so check the stream itself.
  const streamed = await (await fetch(APP + '/order/' + early.orderId, { headers: { cookie: 'dsc_order_' + early.orderId + '=' + early.token } })).text();
  check('a loading message is sent first while the order is looked up', streamed.includes('Opening your order') && streamed.includes('Congratulations'));
  await page.getByText('Congratulations').waitFor({ timeout: 20000 });
  const firstView = await page.locator('main').innerText();
  check('customer returning before the webhook sees a paid order straight away', firstView.includes('Congratulations') && firstView.includes('Preparing your high-quality files'), firstView.replace(/\s+/g, ' ').slice(0, 80));
  const lateHook = await webhook(earlyRow.cashfree_order_id, 499, 'pay_late');
  const earlyState = await waitFor(early.orderId, ['DELIVERED', 'FAILED'], 90);
  await page.getByRole('link', { name: 'Download', exact: true }).first().waitFor({ timeout: 20000 });
  const earlyAfter = await one('select * from orders where id = $1', [early.orderId]);
  check('single-function order without video is delivered and the page updates by itself', earlyState === 'DELIVERED' && (await page.getByRole('link', { name: 'Download', exact: true }).count()) === 2 && earlyAfter.deliverables.length === 2, earlyState);
  check('late webhook after the return visit changes nothing', lateHook.status === 200 && earlyAfter.fulfil_attempts === 1 && earlyAfter.cf_payment_id === null, 'attempts=' + earlyAfter.fulfil_attempts);

  // ---- 10. order flood ------------------------------------------------------------
  let flood = 0;
  for (let i = 0; i < 9; i++) flood = (await post('/api/orders', orderBody({ contact: { name: 'Flood', phone: '9000000001', email: 'flood@example.com' } }))).status;
  check('ninth order from one phone in an hour is refused', flood === 429, flood);

  // ---- 11. follow-up emails ---------------------------------------------------------
  const cron = () => fetch(APP + '/api/internal/cleanup', { headers: { authorization: 'Bearer ' + process.env.CRON_SECRET } }).then((r) => r.json());
  const mailsTo = async (to, subjectPart) => (await (await fetch(STACK + '/_state')).json()).emails.filter((m) => m.to[0] === to && m.subject.includes(subjectPart));

  // Files due to be removed within a week: one warning, with the date and the link.
  await pool.query("update orders set expires_at = now() + interval '3 days' where id = $1", [keep.orderId]);
  let ran = await cron();
  const warn = await mailsTo('keep@example.com', 'Download your invitations');
  check('a week before files are removed, the customer is warned once', ran.expiryNotices === 1 && warn.length === 1 && warn[0].text.includes('/order/' + keep.orderId + '?k=' + keep.token) && warn[0].text.includes('will be removed on'), JSON.stringify(ran));
  check('orders with weeks left get no warning', (await mailsTo('dev@example.com', 'Download your invitations')).length === 0);

  // Unfinished checkouts from over an hour ago: one reminder per person, none for buyers.
  check('nobody is reminded within the first hour', ran.checkoutReminders === 0 && (await mailsTo('arjun@example.com', 'are saved')).length === 0);
  await pool.query("update orders set created_at = created_at - interval '2 hours' where status = 'CREATED'");
  // Dev paid on a second attempt after abandoning one: add that abandoned attempt.
  await pool.query("insert into orders (project_id, access_token, product, amount_paise, cashfree_order_id, created_at) select project_id, 'abandonedattempt0000000000000000000000000000000000', product, amount_paise, 'dsc_abandoned_dev', paid_at - interval '3 hours' from orders where id = $1", [early.orderId]);
  ran = await cron();
  const arjunMail = await mailsTo('arjun@example.com', 'are saved');
  const floodMail = await mailsTo('flood@example.com', 'are saved');
  check('someone who left at payment gets one reminder with their link', arjunMail.length === 1 && arjunMail[0].text.includes('/order/' + photoOrder.orderId + '?k=') && arjunMail[0].text.includes('₹1,499') && arjunMail[0].text.includes('only reminder'), JSON.stringify(ran));
  check('eight attempts by one person still mean one reminder', floodMail.length === 1);
  check('a customer who went on to pay is not reminded', (await mailsTo('dev@example.com', 'are saved')).length === 0 && (await mailsTo('riya@example.com', 'are saved')).length === 0);
  ran = await cron();
  check('reminders are never sent twice', ran.checkoutReminders === 0 && ran.expiryNotices === 0 && (await mailsTo('arjun@example.com', 'are saved')).length === 1 && (await mailsTo('keep@example.com', 'Download your invitations')).length === 1, JSON.stringify(ran));

  // ---- 12. admin search --------------------------------------------------------------
  await page.goto(APP + '/admin?q=' + encodeURIComponent('+91 91234 56780'), { waitUntil: 'networkidle' });
  let results = await page.locator('section', { hasText: 'Orders matching' }).innerText();
  check('the team can find a customer by mobile number', results.includes('Arjun Mehta') && results.includes('arjun@example.com') && results.includes('NOT PAID') && !results.includes('Riya Kapoor'));
  await page.goto(APP + '/admin?q=riya@example.com', { waitUntil: 'networkidle' });
  results = await page.locator('section', { hasText: 'Orders matching' }).innerText();
  check('or by email, including orders whose files have been removed', results.includes('Riya Kapoor') && results.includes('files removed after 60 days') && results.includes('PRINT_SAMPLE_KIT') && results.includes('version 3'));
  await page.goto(APP + '/admin?q=' + encodeURIComponent('zzz") or (id.neq.x'), { waitUntil: 'networkidle' });
  check('a search with odd characters is handled safely', (await page.locator('section', { hasText: 'Orders matching' }).innerText()).includes('No customer matches'));

  check('no browser errors on any page', pageErrors.length === 0, JSON.stringify(pageErrors));
  console.log(failures === 0 ? '\nALL CHECKS PASSED' : '\n' + failures + ' CHECK(S) FAILED');
  await browser.close();
  await pool.end();
  process.exit(failures ? 1 : 0);
})().catch(async (e) => {
  console.error('E2E crashed:', e);
  if (rscLog.length) console.error('last page refreshes:\n  ' + rscLog.join('\n  '));
  // Say where every open page was stuck, so a timeout can be told apart from a slow server.
  try {
    for (const [c, context] of (openBrowser ? openBrowser.contexts() : []).entries()) {
      for (const [n, p] of context.pages().entries()) {
        const text = (await p.locator('body').innerText({ timeout: 2000 }).catch(() => '')).replace(/\s+/g, ' ').slice(0, 400);
        console.error(`open page ${c}.${n}: ${p.url()}\n  ${text}`);
        if (process.env.E2E_DUMP_DIR) await p.screenshot({ path: `${process.env.E2E_DUMP_DIR}/crash-${c}-${n}.png` }).catch(() => {});
      }
    }
  } catch { /* the report above is what matters */ }
  process.exit(2);
});
