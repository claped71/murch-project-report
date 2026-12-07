// Dec 7 2026: sync.js mapped every internal milestone status other than high/watch to "At risk",
// so achieved milestones (MC, PIS) reverted. Map "complete" -> "Complete" and restore the two statuses.
'use strict';
const fs = require('fs'), crypto = require('crypto'), vm = require('vm');
const S = 'tools/sync.js', D = 'data.js', H = 'index.html';
let sy = fs.readFileSync(S, 'utf8');
const a = "  m.status = lvl === 'high' ? 'On target' : (lvl === 'watch' ? 'Watch' : 'At risk');";
if (sy.split(a).length !== 2) throw new Error('sync anchor');
sy = sy.replace(a, "  m.status = lvl === 'complete' ? 'Complete' : (lvl === 'high' ? 'On target' : (lvl === 'watch' ? 'Watch' : 'At risk'));");
fs.writeFileSync(S, sy);
let s = fs.readFileSync(D, 'utf8');
const ctx = { window: {} }; vm.runInNewContext(s, ctx);
const R = ctx.window.MURCH_REPORT;
for (const n of ['Mechanical Completion', 'Provisional Interconnection']) {
  const m = R.milestones.find(x => x.name === n); if (!m) throw new Error(n); m.status = 'Complete';
}
const head = s.slice(0, s.indexOf('window.MURCH_REPORT'));
s = head + 'window.MURCH_REPORT = ' + JSON.stringify(R, null, 2) + ';\n';
fs.writeFileSync(D, s);
let h = fs.readFileSync(H, 'utf8');
const sha10 = crypto.createHash('sha256').update(fs.readFileSync(D)).digest('hex').slice(0, 10);
h = h.replace(/data\.js\?v=[0-9a-z]+/, 'data.js?v=' + sha10);
fs.writeFileSync(H, h);
console.log('ok v=' + sha10);
