// JavaScript port of reference/model_replica.py (the team's FCFE model). Keep the two files in step:
// if the workbook changes, update the constants in both and re-run `node tools/test-model.js`.
(function (root) {
  'use strict';
  var YEARS = [2026, 2027, 2028, 2029, 2030];
  var REV_2025 = 2347.637;
  var DA_HIST = [0.014988, 0.014184, 0.010912, 0.011573, 0.023216];
  var CAPEX_HIST = [0.018416, 0.013754, 0.030381, 0.035726, 0.103334];
  var NWC_HIST = [-0.045576, -0.017675, -0.040944, -0.083913, -0.067647];
  var NWC_2025 = -158.81;
  var DEBT_2025 = 1219.388;
  var D_EBITDA_2025 = 7.615701;
  var R25 = { cogs: 0.26165, sga: 0.391584, rd: 0.063596, other: 0.238183 };
  var R26 = { cogs: 0.384112, sga: 0.324875, rd: 0.076042, other: 0.322294 };
  var INT_HIST_AVG = 0.000643;
  var REV_GROWTH = {
    base: [0.337515, 0.227335, 0.186815, 0.141507, 0.106957],
    bull: [0.340071, 0.317490, 0.252281, 0.200914, 0.145308],
    bear: [0.333256, 0.095051, 0.081290, 0.069355, 0.057218]
  };
  // case adjustments: cogs, sga, rd, other, da, capex, nwc, interest add-on
  var ADJ = {
    base: [0, 0, 0, 0, 0, 0, 0, 0.03],
    bull: [-0.02, -0.01, -0.01, -0.005, -0.002, -0.002, 0.002, 0.0],
    bear: [0.01, 0.005, 0.005, 0.0025, 0.002, 0.002, -0.002, 0.07]
  };
  var CASH = 712.221, SHARES = 234.398, PRICE = 17.55;
  var DEFAULTS = {
    case: 'base', rf: 0.051, beta: 2.5, mrp: 0.0441, coe: null, g: 0.025, exitMult: 16.091402, growthMult: 1.0,
    targetDEbitda: 1.0, tax: 0.21, effGain: 0.01, tvWeightGordon: 0.5, addCash: true, sgaOverride: null
  };

  function rolling(hist) {
    var h = hist.slice(), out = [];
    for (var i = 0; i < 5; i++) {
      var s = 0;
      for (var j = h.length - 5; j < h.length; j++) s += h[j];
      out.push(s / 5); h.push(s / 5);
    }
    return out;
  }

  // Returns the full detail object; .price is the implied share price.
  function run(opts) {
    var o = {}, k;
    for (k in DEFAULTS) o[k] = DEFAULTS[k];
    for (k in (opts || {})) if (opts[k] !== undefined) o[k] = opts[k];
    var coe = o.coe === null ? o.rf + o.beta * o.mrp : o.coe;
    var a = ADJ[o.case];
    var daR = rolling(DA_HIST).map(function (x) { return x + a[4]; });
    var cxR = rolling(CAPEX_HIST).map(function (x) { return x + a[5]; });
    var nwcR = rolling(NWC_HIST).map(function (x) { return x + a[6]; });
    var intR = INT_HIST_AVG + a[7];
    var rev = REV_2025, nwcPrev = NWC_2025, debtPrev = DEBT_2025, pv = 0, rows = [];
    for (var i = 0; i < 5; i++) {
      var y = YEARS[i];
      rev *= 1 + REV_GROWTH[o.case][i] * o.growthMult;
      var r;
      if (i === 0) r = { cogs: R26.cogs, sga: R26.sga, rd: R26.rd, other: R26.other };
      else if (i === 1) r = { cogs: (R25.cogs + R26.cogs) / 2, sga: (R25.sga + R26.sga) / 2, rd: (R25.rd + R26.rd) / 2, other: (R25.other + R26.other) / 2 };
      else r = { cogs: R25.cogs, sga: R25.sga, rd: R25.rd, other: R25.other - o.effGain * (y - 2027) };
      if (o.sgaOverride !== null && i >= 2) r.sga = o.sgaOverride;
      r.cogs += a[0]; r.sga += a[1]; r.rd += a[2]; r.other += a[3];
      var ebit = rev * (1 - r.cogs - r.sga - r.rd - r.other);
      var da = rev * daR[i];
      var ebitda = ebit + da;
      var taxes = ebit * o.tax;
      var nopat = ebit - taxes;
      var nwc = rev * nwcR[i];
      var dNwc = nwc - nwcPrev;
      var capex = rev * cxR[i];
      var ufcf = nopat + da - dNwc - capex;
      var mult = D_EBITDA_2025 + (i + 1) * (o.targetDEbitda - D_EBITDA_2025) / 5;
      var debt = ebitda > 0 ? ebitda * mult : debtPrev;
      var netBorrow = debt - debtPrev;
      var intAt = debt * intR * (1 - o.tax);
      var fcfe = ufcf - intAt + netBorrow;
      var dfcfe = fcfe / Math.pow(1 + coe, i + 1);
      pv += dfcfe;
      rows.push({ year: y, rev: rev, ebitda: ebitda, ebit: ebit, nopat: nopat, dNwc: dNwc, capex: capex, da: da,
        ufcf: ufcf, intAt: intAt, netBorrow: netBorrow, fcfe: fcfe, dfcfe: dfcfe, debt: debt, sga: r.sga });
      nwcPrev = nwc; debtPrev = debt;
    }
    var last = rows[4];
    // terminal FCFE: NOPAT - change in NWC - after-tax interest + g x target D/EBITDA x EBITDA (no D&A, no capex)
    var tfcfe = (last.nopat - last.dNwc - last.intAt + o.g * o.targetDEbitda * last.ebitda) * (1 + o.g);
    var tvG = tfcfe / (coe - o.g);
    var tvM = o.exitMult * last.ebitda * (1 + o.g);
    var df = Math.pow(1 + coe, 5);
    var pvG = tvG / df, pvM = tvM / df;
    var pvTv = o.tvWeightGordon * pvG + (1 - o.tvWeightGordon) * pvM;
    var equity = pv + pvTv + (o.addCash ? CASH : 0);
    return { price: equity / SHARES, coe: coe, equity: equity, pvFcfe: pv, pvTv: pvTv, pvGordon: pvG, pvExit: pvM,
      tvGordon: tvG, tvExit: tvM, terminalFcfe: tfcfe, rows: rows };
  }
  function price(opts) { return run(opts).price; }

  // Published prices from the workbook; the model must reproduce each to the cent.
  var CHECKS = [
    ['Base case', {}, 11.72],
    ['Bull case', { case: 'bull' }, 25.91],
    ['Bear case', { case: 'bear' }, 4.14],
    ['Growth 30% lower', { growthMult: 0.7 }, 8.63],
    ['Cost of equity 30% higher', { coe: 0.16125 * 1.3 }, 9.27],
    ['Both stresses', { growthMult: 0.7, coe: 0.16125 * 1.3 }, 6.86]
  ];
  function selfTest() {
    return CHECKS.map(function (c) {
      var got = price(c[1]);
      return { name: c[0], expected: c[2], got: got, pass: got.toFixed(2) === c[2].toFixed(2) };
    });
  }

  var api = { run: run, price: price, selfTest: selfTest, DEFAULTS: DEFAULTS, MARKET_PRICE: PRICE, SHARES: SHARES, CASH: CASH };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Model = api;
})(typeof window !== 'undefined' ? window : this);
