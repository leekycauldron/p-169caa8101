// Checks docs/assets/model.js against the six prices published in the workbook.
// Usage: node tools/test-model.js
const m = require('../docs/assets/model.js');
const results = m.selfTest();
for (const r of results) console.log((r.pass ? 'PASS' : 'FAIL') + '  ' + r.name + ': $' + r.got.toFixed(2) + ' (expected $' + r.expected.toFixed(2) + ')');
process.exit(results.every(r => r.pass) ? 0 : 1);
