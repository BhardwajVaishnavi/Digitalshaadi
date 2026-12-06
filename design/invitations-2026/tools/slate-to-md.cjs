// Write art-direction/SLATE.md (the readable brief) from art-direction/slate.json, so the two never drift apart.
//   node design/invitations-2026/tools/slate-to-md.cjs [slate.json] [SLATE.md]
// slate.json may carry, beside "designs", an optional "warning_answers": [{ "warning": "...", "answer": "..." }] for
// checker warnings that are deliberate; they are printed in their own section.
const fs = require('fs');
const path = require('path');

const IV = path.resolve(__dirname, '..');
const [inArg, outArg] = process.argv.slice(2);
const IN = path.resolve(inArg || path.join(IV, 'art-direction', 'slate.json'));
const OUT = path.resolve(outArg || path.join(path.dirname(IN), 'SLATE.md'));
const slate = JSON.parse(fs.readFileSync(IN, 'utf8'));
const D = slate.designs || [];

const esc = (s) => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\n+/g, ' ');
const val = (v) => (v == null || v === '' ? '—' : v);
const L = [];
L.push('# The slate: briefs for S02–D20', '');
L.push(`Generated from \`slate.json\` by \`tools/slate-to-md.cjs\`; edit the JSON, then run the script again. The format and the rules are in \`SLATE-SPEC.md\`; S01 (Rajwada Dusk) is the pilot.`, '');
L.push('| id | title | tradition | community | style | type | score | art |', '|---|---|---|---|---|---|---|---|');
for (const d of D) {
  const f = d.fonts || {};
  L.push(`| ${d.id} | [${esc(d.title)}](#${d.id.toLowerCase()}-${String(d.slug || '').toLowerCase()}) | ${esc(d.tradition)} | ${esc(d.community)} | ${esc(d.site_style)} | ${esc([f.display, f.text, f.indic].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).join(' / '))} | ${esc((d.film || {}).preset)} | ${esc((d.art_source || {}).kind)} |`);
}
L.push('');

for (const d of D) {
  const p = d.palette || {}, f = d.fonts || {}, a = d.art_source || {}, fm = d.film || {}, pp = d.people || {};
  L.push(`## ${d.id} ${d.slug}`, '');
  L.push(`**${d.title}** · ${d.kind} · folder \`designs/${d.folder}/\` · ${d.tradition} · ${d.community} (${val(d.region)}) · site style ${d.site_style}` +
    (d.from_proposals && d.from_proposals.length ? ` · from ${d.from_proposals.join(', ')}` : ''), '');
  L.push(`**Concept.** ${val(d.concept)}`, '');
  L.push(`**Signature device.** ${val(d.signature_device)}`, '');
  L.push(`**Craft system.** ${val(d.craft_system)}`, '');
  L.push('**Palette.** ' + ['paper', 'ink', 'accent'].map((k) => `${k} \`${val(p[k])}\``).join(', ') +
    ((p.others || []).length ? `; others ${(p.others || []).map((h) => `\`${h}\``).join(', ')}` : '') + '.' + (p.notes ? ` ${p.notes}` : ''), '');
  const pf = Object.entries(p.per_function || {});
  if (pf.length) {
    L.push('| function | ground | ink | accent |', '|---|---|---|---|');
    for (const [fn, q] of pf) L.push(`| ${fn} | \`${val((q || {}).ground)}\` | \`${val((q || {}).ink)}\` | \`${val((q || {}).accent)}\` |`);
    L.push('');
  }
  L.push(`**Type.** display ${val(f.display)}; text ${val(f.text)}; Indian script ${val(f.indic)}; small caps ${val(f.sc)}; script face ${val(f.script)}.` + (f.notes ? ` ${f.notes}` : ''), '');
  L.push(`**Art.** ${val(a.kind)}.` + (a.notes ? ` ${a.notes}` : ''));
  for (const m of a.museum || []) L.push(`- \`${m.catalog_id}\`: ${val(m.use)}`);
  L.push('');
  L.push(`**Film.** ${val(fm.treatment)} Score \`${val(fm.preset)}\` in ${val(fm.tonic)} (seed ${val(fm.seed)}); transition ${val(fm.transition)}${fm.arch ? ` (${fm.arch} arch)` : ''}; particles ${Object.entries(fm.particles || {}).map(([k, v]) => `${k} ${v}`).join(', ') || '—'}.`, '');
  const who = (x) => (x ? x.full || [x.first, x.last].filter(Boolean).join(' ') : '—');
  L.push(`**People.** ${who(pp.bride)} and ${who(pp.groom)}. Bride's parents: ${val(pp.bride_parents)}. Groom's parents: ${val(pp.groom_parents)}.` +
    (pp.blessings ? ` Blessings: ${pp.blessings}.` : '') + ` Hashtag ${val(d.hashtag)}.`, '');
  const ev = new Map((d.events || []).map((e) => [e.card, e]));
  L.push('| card | headline | mood | date | time | venue | address | notes |', '|---|---|---|---|---|---|---|---|');
  for (const c of d.cards || []) {
    const name = String(c.file || '').replace(/\.html$/, '');
    const e = ev.get(name) || {};
    L.push(`| ${esc(name)} (${esc(c.function)}) | ${esc(c.headline)} | ${esc(c.mood)} | ${esc(e.date_line)} | ${esc(e.time_line)} | ${esc(e.venue)} | ${esc(e.address)} | ${esc(e.notes)} |`);
  }
  L.push('');
  if ((d.script_lines || []).length) {
    L.push('| card | role | script (lang) | text | transliteration | meaning | source |', '|---|---|---|---|---|---|---|');
    for (const l of d.script_lines) L.push(`| ${esc(l.card)} | ${esc(l.role)} | ${esc(l.script)} (${esc(l.lang)}) | ${esc(l.text)} | ${esc(l.transliteration)} | ${esc(l.meaning)} | ${esc(l.source)} |`);
    L.push('');
  } else L.push('*No non-Latin lines.*', '');
  if ((d.references || []).length) { L.push('**References (principles only).**'); for (const r of d.references) L.push(`- ${r}`); L.push(''); }
  L.push(`**Why it will not look AI-made.** ${val(d.why_not_ai)}`, '');
  L.push(`**Risks.** ${val(d.risks)}`, '');
  if (d.reception_before_wedding) L.push('*The reception comes before the wedding, as is the custom here.*', '');
}

const ans = slate.warning_answers || [];
if (ans.length) {
  L.push('## Answers to checker warnings', '');
  for (const w of ans) L.push(`- **${esc(w.warning)}** ${esc(w.answer)}`);
  L.push('');
}
fs.writeFileSync(OUT, L.join('\n'));
console.log(JSON.stringify({ wrote: OUT, designs: D.length, warning_answers: ans.length }));
