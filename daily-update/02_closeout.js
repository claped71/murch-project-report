// Dec 7 2026 (Jose): PIS accepted -> the Owner report shows construction complete on every circuit.
// Installs tools/closeout.js into sync.js so the twice-daily sync keeps it, and refreshes the stale curated prose.
'use strict';
const fs = require('fs'), crypto = require('crypto'), vm = require('vm');
const D = 'data.js', H = 'index.html', S = 'tools/sync.js';
// 1) hook the close-out into sync.js, just before the dataset is written
let sy = fs.readFileSync(S, 'utf8');
const hookAnchor = "const payload = header + 'window.MURCH_REPORT = ' + stringify(C) + ';\\n';";
if (sy.split(hookAnchor).length !== 2) throw new Error('sync anchor');
if (!sy.includes("require('./closeout')")) {
  sy = sy.replace(hookAnchor, "/* ---------- 9. close-out (PIS accepted): construction shown complete — tools/closeout.js ---------- */\nfor (const m of require('./closeout')(C)) changed.push(m);\n" + hookAnchor);
  fs.writeFileSync(S, sy);
}
// 2) curated data
let s = fs.readFileSync(D, 'utf8');
const ctx = { window: {} }; vm.runInNewContext(s, ctx);
const R = ctx.window.MURCH_REPORT;
R.closeout = {
  complete: true,
  asOf: 'December 7, 2026',
  circuitBasis: 'Construction complete on all four circuits. Mechanical completion has been achieved for every circuit and placed-in-service was accepted by the Owner on 3 December 2026. Harness in assemblies; cable in feet; disconnect boxes and medium-voltage junction boxes in units; terminations in count.',
  gateForecast: 'Complete — placed-in-service accepted Dec 3, 2026',
  electricalInProgress: 'All fronts complete — LV and DC, MV collection, 23 inverter stations and the substation',
  electricalDetail: 'LV and DC cable, MV collection, inverter stations and the substation are complete on all four circuits. Mechanical completion has been achieved for every circuit, all inverters were energized by 24 November and placed-in-service was accepted on 3 December 2026.'
};
require(require('path').resolve('tools/closeout.js'))(R);
// headline statement: overall line
R.headline.statement = R.headline.statement.replace('Issued 7 December. Overall progress 99.7 per cent.', 'Issued 7 December. Construction is complete on all four circuits; overall progress 100 per cent.');
// quality headline: MC sentence
const qOld = 'Mechanical completion has been achieved for circuits 11A and 11B, and the application for circuit 12A was submitted on 3 November.';
if (!R.quality.headline.includes(qOld)) throw new Error('quality sentence');
R.quality.headline = R.quality.headline.replace(qOld, 'Mechanical completion has been achieved for all four circuits and placed-in-service was accepted on 3 December 2026.');
// material: stale module and inverter notes
const mat = n => { const m = R.material.find(x => x.item === n); if (!m) throw new Error('material ' + n); return m; };
mat('PV modules').note = 'Delivery complete; installation complete at 171,470 of 171,470.';
mat('Inverters').note = 'All 23 inverter stations are delivered, set and terminated; all were energized by 24 November and communicate with the plant control system.';
// testing: commissioning portal cut of 23 November
const tp = t => { const r = R.testing.pv.find(x => x.test === t); if (!r) throw new Error('test ' + t); return r; };
Object.assign(tp('Polarity and continuity (Vdc)'), { done: '406', status: 'In progress - 97 per cent' });
R.testing.note = 'By circuit, polarity and continuity records stand at 92 of 92 on circuit 11A, 110 of 110 on 11B, 109 of 110 on 12A and 95 of 107 on 12B; current-voltage sampling at 149 of 152, 110 of 110, 57 of 110 and 0 of 107, subject to the minimum irradiance the specification requires. Figures are taken from the commissioning portal at its cut of 23 November and are documentary coverage, not electrical acceptance.';
// focus: keep the three live items, rewritten; drop the construction-era items
const keep = ['Updated project schedule — fulfilment tracking', 'PV field testing — record coverage', 'Punch list — closure progress'];
R.focus = R.focus.filter(f => keep.includes(f.title));
Object.assign(R.focus[0], { title: 'Close-out — milestones and commercial operation',
  note: 'Mechanical completion has been achieved for the substation and for all four circuits, and placed-in-service was accepted by the Owner on 3 December 2026. Commercial operation follows the capacity and availability tests and the as-built documentation; the last schedule update carries the last circuit on 5 December and substantial completion on 9 December.',
  detail: 'All inverters were energized by 24 November and are communicating with the plant control system. The substation as-built documentation was submitted for Owner review on 3 December.' });
Object.assign(R.focus[1], {
  note: 'At the commissioning portal cut of 23 November, polarity and continuity records stand at 406 of 419 combiner boxes: 92 of 92 on circuit 11A, 110 of 110 on 11B, 109 of 110 on 12A and 95 of 107 on 12B. Grounding resistance is recorded at 20 of 23 inverters and grounding continuity at 18 of 23. Very low frequency and fibre-optic testing are each recorded on 4 of 4 circuits, and the inverter precommissioning inspection on 20 of 23 inverters. Current-voltage curve sampling stands at 316 of 479 string samples.',
  detail: 'The figures are documentary coverage on a supervised register, not electrical acceptance, and a missing record does not establish that a test was not performed. Current-voltage sampling proceeds as irradiance meets the minimum the specification requires.' });
// owner actions overtaken by completion
const oa = ref => R.ownerActions.items.find(x => x.ref === ref);
for (const [ref, why] of [['OA-09', 'Module installation is complete at 171,470 of 171,470.'], ['OA-01', 'Construction is complete in Area G.'], ['OA-04', 'The substation is complete and energized.'], ['OA-05', 'Placed-in-service accepted 3 December 2026.']]) {
  const o = oa(ref); if (!o) throw new Error(ref); o.status = 'Closed'; o.days = null; o.detail = why;
}
R.ownerActions.asOf = 'Dec 7, 2026';
const head = s.slice(0, s.indexOf('window.MURCH_REPORT'));
s = head + 'window.MURCH_REPORT = ' + JSON.stringify(R, null, 2) + ';\n';
fs.writeFileSync(D, s);
let h = fs.readFileSync(H, 'utf8');
const sha10 = crypto.createHash('sha256').update(fs.readFileSync(D)).digest('hex').slice(0, 10);
h = h.replace(/data\.js\?v=[0-9a-z]+/, 'data.js?v=' + sha10);
fs.writeFileSync(H, h);
console.log('ok v=' + sha10);
