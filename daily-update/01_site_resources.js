// Dec 7 2026: site resources as of today + SWPPP inspection reporting (curated; Owner-facing, neutral).
'use strict';
const fs = require('fs'), crypto = require('crypto');
const D = 'data.js', H = 'index.html';
let s = fs.readFileSync(D, 'utf8');
if (s.includes('"siteResources"')) { console.log('siteResources already present'); process.exit(1); }
const block = {
  asOf: 'December 7, 2026',
  headline: 'Site resources as of December 7, 2026',
  tiles: [
    { label: 'Project personnel on site', value: '8', note: 'Assigned to the project full time, on site daily from 8:00 AM to 4:00 PM.' },
    { label: 'Stormwater inspections', value: 'Weekly', note: 'Independent environmental consultant; latest inspection December 1, 2026.' }
  ],
  activities: [
    'Collection of low-voltage cable reels and removal of surplus cable',
    'Spare-parts inventory for handover',
    'Palletizing of non-installed modules for removal and recycling',
    'Erosion and sediment control (BMP) maintenance',
    'Street sweeping at the site access points',
    'General site cleanup'
  ],
  equipment: [
    '2 generators',
    '2 utility vehicles',
    '1 telehandler with sweeper attachment',
    'Site office, safety trailer and Owner site office',
    '2 material trailers',
    '3 restroom units'
  ],
  swppp: {
    basis: 'Soil erosion and sedimentation inspections of the PV plant and substation are carried out weekly by an independent environmental consultant. Each report is filed in the project document system and is available to the Owner on request.',
    dates: 'Inspections since October: Oct 1, 6, 13, 22 and 29; Nov 5, 12, 19 and 24; Dec 1.',
    latest: [
      'Sediment track-out at the 50th Ave access points: street sweeping continues.',
      'Silt fence down in Areas A and C: both areas are stabilized; the fence is to be removed.',
      'Minor gully erosion in Area B near the access road: to be regraded with erosion controls.',
      'Substation driveway: stabilization to be completed.',
      'Area F silt fence reported well maintained.'
    ],
    closeout: 'Final stabilization, and with it the Notice of Termination, follows vegetation establishment in spring; weekly inspections and BMP maintenance continue until then.'
  }
};
const end = s.lastIndexOf('\n};');
if (end < 0) throw new Error('no closing brace');
s = s.slice(0, end) + ',\n  "siteResources": ' + JSON.stringify(block, null, 2).replace(/\n/g, '\n  ') + s.slice(end);

// ---- curated milestone status/notes, headline and look-ahead (neutral, numbers only)
{
  const vm = require('vm'); const ctx = { window: {} }; vm.runInNewContext(s, ctx);
  const R = ctx.window.MURCH_REPORT;
  const ms = n => { const m = R.milestones.find(x => x.name === n); if (!m) throw new Error('milestone ' + n); return m; };
  Object.assign(ms('Mechanical Completion'), { status: 'Complete', note: 'Mechanical completion has been achieved for the substation, on 20 October, and for all four collection circuits.' });
  Object.assign(ms('Provisional Interconnection'), { status: 'Complete', note: 'Placed-in-service accepted by the Owner; the acceptance certificate is dated 3 December 2026. All inverters were energized by 24 November.', circuits: 'All four circuits' });
  Object.assign(ms('Commercial Operation Date'), { note: 'Follows the capacity and availability tests and the as-built documentation. The last schedule update carries the last circuit on 5 December.' });
  Object.assign(ms('Substantial Completion'), { note: 'The last schedule update carries substantial completion of the last circuit on 9 December.' });
  R.headline.statement = [
    'Issued 7 December. Overall progress 99.7 per cent.',
    'Mechanical completion has been achieved for the substation and for all four collection circuits. Placed-in-service has been accepted by the Owner, with the acceptance certificate dated 3 December. All inverters were energized by 24 November and are communicating with the plant control system.',
    'At the commissioning portal cut of 23 November, polarity and continuity stand at 406 of 419 combiner boxes, current-voltage curve sampling at 316 of 479 string samples, grounding resistance at 20 of 23 inverters, and fibre-optic and cable insulation testing at 4 of 4 circuits. These are measures of documentary coverage, not of acceptance.',
    'Eight project personnel are on site daily from 8:00 AM to 4:00 PM on close-out activities, supported by the equipment listed under Site resources. Stormwater inspections by an independent environmental consultant continue weekly; the latest was carried out on 1 December and its follow-up actions are in progress.',
    'The punch-list register, updated 18 November, carries 145 items: EPC responses record 62 as completed and 22 submitted for closure or under review.',
    'Recorded man-hours stand at 250,323 at 31 October, with zero recordable cases; the recordable and DART rates are both 0.00.'
  ].join('\n\n');
  R.lookahead = [
    { period: 'Dec 7 - Dec 11', items: [
      'Issue of the capacity and availability test procedure to the Owner.',
      'Tracker control commissioning across the plant.',
      'Follow-up actions from the 1 December stormwater inspection: street sweeping, silt-fence removal in stabilized areas, regrading in Area B and stabilization of the substation driveway.',
      'Owner review of the substation as-built documentation, submitted 3 December.',
      'Issue of punch-list closure evidence for Owner verification.' ] },
    { period: 'Dec 14 - Dec 18', items: [
      'Weekly stormwater inspection and BMP maintenance.',
      'PV plant as-built documentation.',
      'Continued close-out: cable-reel collection, spare-parts inventory and site cleanup.' ] }
  ];
  const head = s.slice(0, s.indexOf('window.MURCH_REPORT'));
  s = head + 'window.MURCH_REPORT = ' + JSON.stringify(R, null, 2) + ';\n';
}
fs.writeFileSync(D, s);
let h = fs.readFileSync(H, 'utf8');
const anchor = '  <section id="material">';
if (h.split(anchor).length !== 2) throw new Error('anchor');
const sec = `  <section id="site-resources">
    <div class="sechead">
      <div class="kicker">Site resources</div>
      <h2 id="srHead">Site resources and stormwater compliance</h2>
    </div>
    <div class="card" style="margin-bottom:14px">
      <div class="tiles" id="srTiles"></div>
    </div>
    <div class="grid g2">
      <div class="card"><h3>Current activities</h3><ul id="srAct" style="margin:6px 0 0 18px;padding:0"></ul></div>
      <div class="card"><h3>Equipment on site</h3><ul id="srEq" style="margin:6px 0 0 18px;padding:0"></ul></div>
    </div>
    <div class="card" style="margin-top:14px">
      <h3>Stormwater (SWPPP) inspections and reporting</h3>
      <p id="srSwBasis"></p>
      <p id="srSwDates"></p>
      <h3 style="margin-top:10px">Latest inspection, December 1, 2026 &mdash; follow-up actions</h3>
      <ul id="srSwLatest" style="margin:6px 0 0 18px;padding:0"></ul>
      <p id="srSwClose" style="margin-top:8px"></p>
    </div>
  </section>

`;
h = h.replace(anchor, sec + anchor);
const navA = '<a href="#workforce">Workforce</a>';
if (h.split(navA).length !== 2) throw new Error('nav');
h = h.replace(navA, navA + '\n  <a href="#site-resources">Site resources</a>');
const jsA = '  /* ---------- workforce ---------- */';
if (h.split(jsA).length !== 2) throw new Error('js anchor');
const js = `  /* ---------- site resources ---------- */
  (function(){
    var R = D.siteResources; if(!R) return;
    var li = function(id, arr){ var el = document.getElementById(id); if(el) el.innerHTML = (arr||[]).map(function(t){ return '<li>'+esc(t)+'</li>'; }).join(''); };
    document.getElementById('srHead').textContent = R.headline;
    tiles('srTiles', R.tiles);
    li('srAct', R.activities); li('srEq', R.equipment);
    if (R.swppp) {
      document.getElementById('srSwBasis').textContent = R.swppp.basis;
      document.getElementById('srSwDates').textContent = R.swppp.dates;
      li('srSwLatest', R.swppp.latest);
      document.getElementById('srSwClose').textContent = R.swppp.closeout;
    }
  })();

`;
h = h.replace(jsA, js + jsA);
const sha10 = crypto.createHash('sha256').update(fs.readFileSync(D)).digest('hex').slice(0, 10);
h = h.replace(/data\.js\?v=[0-9a-z]+/, 'data.js?v=' + sha10);
fs.writeFileSync(H, h);
console.log('ok v=' + sha10);
