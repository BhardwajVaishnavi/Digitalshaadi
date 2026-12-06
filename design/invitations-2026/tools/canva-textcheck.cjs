// Check that a Canva import kept every line of a card as text.
//   node design/invitations-2026/tools/canva-textcheck.cjs <designs/NN-slug/out/<fn>.qa.json> '<design_content from read-design>'
//   node design/invitations-2026/tools/canva-textcheck.cjs <fn.qa.json> @<file holding the design_content>   (safer for long
//   text or text with quotes: write the design_content to a file first)
// Prints {ok, missing:[...], spacing:[...]} . Canva's design_content joins the lines of one text box without
// a space ("…morning ofturmeric…"), so presence is checked ignoring whitespace and case. A line that is
// present but not with its own spacing was read letter by letter ("U d a i p u r": tracking too wide for
// Canva's text recognition), which leaves stray spaces in the editable text: that fails too.
const fs = require('fs');
const [qaFile, arg] = process.argv.slice(2);
if (!qaFile || arg == null) { console.error("usage: canva-textcheck.cjs <fn.qa.json> '<design_content>' | @<file>"); process.exit(1); }
const content = arg.startsWith('@') ? fs.readFileSync(arg.slice(1), 'utf8') : arg;
const qa = JSON.parse(fs.readFileSync(qaFile, 'utf8'));
const norm = (s) => s.normalize('NFC').replace(/[\s​-‍]+/g, '').toLowerCase();
const spaced = (s) => s.normalize('NFC').replace(/[​-‍]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const hay = norm(content), hayS = spaced(content);
const missing = [], spacing = [];
for (const t of qa.text) {
  if (t.role === 'divider' || !t.text) continue;
  // a multi-line element: every line must be there
  for (const line of t.text.split(/\n+/)) {
    if (!norm(line)) continue;
    if (!hay.includes(norm(line))) missing.push(`${t.role}: ${line}`);
    else if (!hayS.includes(spaced(line))) spacing.push(`${t.role}: ${line}`);
  }
}
const ok = missing.length === 0 && spacing.length === 0;
console.log(JSON.stringify({ ok, missing, spacing }));
process.exit(ok ? 0 : 2);
