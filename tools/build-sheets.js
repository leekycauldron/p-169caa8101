// Generates docs/data/sheets.js: excerpts of the team's actual workbook for the member pages.
// Source: reference/raw/xlsx_<Sheet>.tsv (cell <tab> cached value <tab> formula), which is not in git.
// Usage: node tools/build-sheets.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const model = require('../docs/assets/model.js');

function colN(c) { let n = 0; for (const ch of c) n = n * 26 + ch.charCodeAt(0) - 64; return n; }
function load(file) {
  const cells = {};
  for (const line of fs.readFileSync(path.join(root, 'reference', 'raw', 'xlsx_' + file + '.tsv'), 'utf8').split(/\r?\n/)) {
    const p = line.split('\t');
    if (/^[A-Z]+\d+$/.test(p[0])) cells[p[0]] = p[1] === undefined ? '' : p[1];
  }
  return cells;
}
const F = {
  raw: v => String(v),
  num: v => (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  num3: v => v.toFixed(3),
  dec2: v => v.toFixed(2),
  pct: v => (v < 0 ? '−' : '') + (Math.abs(v) * 100).toFixed(1) + '%',
  pct2: v => (v * 100).toFixed(2) + '%',
  x: v => v.toFixed(2) + '×',
  usd: v => (v < 0 ? '−$' : '$') + Math.abs(v).toFixed(2),
  int: v => String(Math.round(v))
};

// rows: row numbers to show. cols: column letters. fmt: default; rowFmt / colFmt override (row wins).
// head: rows shown as header (raw). labels: replace the text in the first column. hl: cells to highlight.
// fill: values for cells Excel computes with a data table (no cached formula result in the dump).
const SPEC = {
  lydia: [
    { title: 'Five years of results', sheet: 'Historical Income Statement', file: 'Historical_Income_Statement', cols: ['C', 'D', 'E', 'F', 'G', 'H'], rows: [5, 8, 9, 10, 11, 12, 13, 20],
      top: ['$ millions', '2021', '2022', '2023', '2024', '2025'], fmt: 'num', hl: ['H10', 'G13', 'H13'],
      caption: 'Five years typed in from the annual reports. Marketing is the biggest cost every year, and operating income only turns positive in 2024.' },
    { title: 'Each cost as a share of sales', sheet: 'Assumptions & Inputs', file: 'Assumptions_Inputs', cols: ['C', 'D', 'E', 'F', 'G', 'H'], rows: [22, 25, 26, 27, 28, 31], head: [22], fmt: 'pct', hl: ['H25', 'H26'],
      labels: { 22: 'Each cost as a % of revenue', 25: 'Cost of revenue', 26: 'Marketing (template row "SG&A")', 27: 'Technology & development (row "R&D")', 28: 'Operations, support, G&A (row "Other OpEx")', 31: 'CAPEX' },
      caption: 'The same history as percentages of revenue. The 2025 column is what the forecast is built on.' }
  ],
  gareth: [
    { title: 'The revenue forecast', sheet: 'Revenue Assumptions', file: 'Revenue_Assumptions', cols: ['C', 'G', 'H', 'I', 'J', 'K', 'L', 'M'], rows: [15, 17, 18, 19, 20, 21, 22], head: [15], fmt: 'num', rowFmt: { 18: 'pct', 20: 'pct', 22: 'pct' },
      hl: ['I21', 'J18', 'K18', 'L18', 'M18', 'J20', 'K20', 'L20', 'M20'],
      labels: { 15: '$ millions, base case' },
      caption: 'The highlighted growth rates are the only numbers typed in for 2027–2030, and 2026 total revenue is company guidance. Everything else is calculated from them.' }
  ],
  alexander: [
    { title: 'The cost assumptions', sheet: 'Assumptions & Inputs', file: 'Assumptions_Inputs', cols: ['C', 'H', 'I', 'J', 'K', 'L', 'M'], rows: [22, 25, 26, 27, 28, 29, 31, 35], head: [22], fmt: 'pct', rowFmt: { 35: 'x' }, hl: ['K26', 'L26', 'M26'],
      labels: { 22: 'Base case, % of revenue', 25: 'Cost of revenue', 26: 'Marketing (template row "SG&A")', 27: 'Technology & development (row "R&D")', 28: 'Operations, support, G&A (row "Other OpEx")', 29: 'Tax rate', 31: 'CAPEX', 35: 'Debt ÷ EBITDA' },
      caption: '2026 uses this year\'s actual percentages, 2028 onward goes back to 2025\'s, and 2027 is halfway. Marketing (highlighted) returns to 39.2% and stays.' },
    { title: 'From revenue to shareholder cash', sheet: 'DCF - FCFE', file: 'DCF_FCFE', cols: ['C', 'J', 'K', 'L', 'M', 'N'], rows: [18, 19, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32], head: [18], fmt: 'num', hl: ['J32', 'K32', 'L32', 'M32', 'N32'],
      labels: { 18: '$ millions, base case', 29: 'Unlevered Free Cash Flow', 30: '(-) After-Tax Interest', 32: 'Free Cash Flow to Equity (FCFE)' },
      caption: 'Read it top to bottom: revenue becomes profit, profit becomes cash, and after lenders are paid the highlighted row is what is left for shareholders.' }
  ],
  alis: [
    { title: 'The cost of equity', sheet: 'WACC & Cost of Equity Build Up', file: 'WACC_Cost_of_Equity_Build_Up', cols: ['C', 'K'], rows: [5, 6, 7, 8, 10], fmt: 'pct2', rowFmt: { 6: 'dec2' }, hl: ['K10'],
      labels: { 7: 'Beta × market risk premium', 8: 'Add: risk-free rate' },
      caption: 'CAPM in five rows: 2.50 × 4.41% = 11.03%, plus 5.10% = 16.13%.' },
    { title: 'Two terminal values', sheet: 'DCF - FCFE', file: 'DCF_FCFE', cols: ['C', 'D'], rows: [39, 40, 41, 42, 44, 47, 48, 50, 52, 55, 56, 57], fmt: 'num', rowFmt: { 39: 'pct', 41: 'pct2', 47: 'x' }, hl: ['D44', 'D52', 'D57'],
      labels: { 39: 'Terminal growth rate', 40: 'Terminal-year FCFE', 41: 'Discount rate', 42: 'Terminal value (Gordon growth)', 44: 'PV of terminal value (Gordon growth)', 47: 'Exit multiple', 48: 'Terminal-year EBITDA', 50: 'Terminal value (exit multiple)', 52: 'PV of terminal value (exit multiple)', 55: 'Gordon growth', 56: 'Exit multiple', 57: 'Average of the two' },
      caption: 'Two estimates of everything after 2030. They disagree by more than three times (1,259 vs 4,146), and we use the average.' },
    { title: 'From cash to a share price', sheet: 'DCF - FCFE', file: 'DCF_FCFE', cols: ['C', 'D'], rows: [62, 63, 64, 65, 66, 67, 68, 69], fmt: 'num', rowFmt: { 66: 'num3', 67: 'usd', 68: 'usd', 69: 'pct' }, hl: ['D67'],
      labels: { 62: 'PV of FCFE 2026–2030', 63: 'PV of terminal value', 64: '(+) Cash and investments', 65: 'Implied equity value', 66: 'Shares outstanding (millions)', 67: 'Implied share price', 68: 'Current share price', 69: 'Implied upside' },
      caption: 'The last eight rows of the model: add it up, divide by the shares, and compare with the market price.' }
  ],
  bryson: [
    { title: 'The comparison table', sheet: 'Comps', file: 'Comps', cols: ['D', 'F', 'G', 'H', 'I', 'K', 'L', 'M'], rows: [7, 8, 9, 10, 11, 12, 13, 17], head: [7], fmt: 'num', colFmt: { K: 'x', L: 'x', M: 'x' }, hl: ['L13', 'L17'],
      labels: { 13: 'Hims & Hers (HIMS)', 17: 'Peer median' },
      caption: '$ millions. Each multiple is one column divided by another: EV/EBITDA for HIMS is 5,502.7 ÷ 253.3 = 21.72×, against a peer median of 12.62×.' },
    { title: 'The sensitivity table', sheet: 'DCF - FCFE', file: 'DCF_FCFE', cols: ['D', 'E', 'F', 'G', 'H', 'I'], rows: [85, 86, 87, 88, 89, 90], head: [85], fmt: 'usd', colFmt: { D: 'x' }, rowFmt: { 85: 'pct2' }, hl: ['G88'],
      set: { D85: 'Exit multiple ↓ / cost of equity →' }, fill: { E86: () => model.price({ coe: 0.15125, exitMult: 14.091402 }) },
      caption: 'A sensitivity table: each cell is the share price for one exit multiple (down the side) and one cost of equity (across the top). The highlighted middle is our $11.72. No cell reaches $17.55.' }
  ]
};

function clean(v) {
  if (v === undefined) return '';
  const m = v.match(/^(['"])([\s\S]*)\1$/);
  return (m ? m[2] : v).trim();
}
const out = {};
for (const who of Object.keys(SPEC)) {
  out[who] = SPEC[who].map(s => {
    const cells = load(s.file), head = s.head || [], hl = new Set(s.hl || []);
    const rows = s.rows.map(r => ({
      n: r, head: head.includes(r),
      cells: s.cols.map((c, i) => {
        const ref = c + r;
        let v = s.set && s.set[ref] !== undefined ? s.set[ref] : s.fill && s.fill[ref] ? String(s.fill[ref]()) : clean(cells[ref]);
        if (i === 0 && s.labels && s.labels[r]) v = s.labels[r];
        let t = v;
        if (v !== '' && !isNaN(Number(v))) {
          const f = head.includes(r) && !(s.rowFmt && s.rowFmt[r]) ? 'raw' : (s.rowFmt && s.rowFmt[r]) || (s.colFmt && s.colFmt[c]) || s.fmt;
          t = F[f](Number(v));
        } else if (/^</.test(v)) throw new Error('no cached value for ' + s.sheet + '!' + ref + ': add a fill');
        return hl.has(ref) ? { t, hl: 1 } : { t };
      })
    }));
    return { title: s.title, sheet: s.sheet, cols: s.cols, top: s.top || null, rows, caption: s.caption };
  });
}
const dest = path.join(root, 'docs', 'data', 'sheets.js');
fs.writeFileSync(dest, '// GENERATED by tools/build-sheets.js from the workbook dump. Do not edit by hand.\nwindow.SHEETS = ' + JSON.stringify(out) + ';\n');
console.log('Wrote ' + Object.values(out).reduce((a, x) => a + x.length, 0) + ' excerpts to docs/data/sheets.js');
