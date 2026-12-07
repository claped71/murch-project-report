'use strict';
// tools/closeout.js — applied by sync.js after every re-derivation, and by curated scripts.
// When C.closeout.complete is true (placed-in-service accepted), every construction measure the
// report derives from the internal ledger is shown complete: the circuit table, the electrical gate,
// the electrical earned-progress card and the overall weighted progress. Test coverage is NOT touched.
module.exports = function applyCloseout(C) {
  const K = C.closeout;
  if (!K || K.complete !== true) return [];
  const out = [];
  const E = C.electricalByCircuit;
  if (E && Array.isArray(E.rows)) {
    for (const r of E.rows) for (const k of Object.keys(r)) {
      const c = r[k];
      if (c && typeof c === 'object' && 'scope' in c) { c.done = c.scope; delete c.note; }
    }
    if (E.unallocated) for (const k of Object.keys(E.unallocated)) E.unallocated[k] = 0;
    if (E.project) for (const k of Object.keys(E.project)) { const c = E.project[k]; if (c && 'scope' in c) c.done = c.scope; }
    E.basis = K.circuitBasis;
    out.push('closeout: electricalByCircuit shown complete');
  }
  for (const g of (C.gates || [])) if (g.key === 'electrical') {
    Object.assign(g, { gatePct: 100, earnedPct: 100, earnedLabel: '100% — construction complete', forecast: K.gateForecast, status: 'Complete' });
    out.push('closeout: electrical gate complete');
  }
  const EP = C.earnedProgress;
  if (EP && Array.isArray(EP.scopes)) for (const sc of EP.scopes) if (/^Electrical/.test(sc.scope)) {
    Object.assign(sc, { gate: '100% of scope', gatePct: 100, earnedPct: 100, inProgress: K.electricalInProgress, detail: K.electricalDetail });
    out.push('closeout: electrical earned progress complete');
  }
  if (C.headline) { C.headline.overall = 100; out.push('closeout: overall 100'); }
  return out;
};
