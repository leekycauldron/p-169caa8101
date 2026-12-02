// DECK: owner = whose model work the slide rests on; speaker = who presents it (agreed by the team).
window.DECK = [
  { n: 1, title: 'Recommendation', content: 'SELL, $11.72 vs $17.55, key statistics', owner: null, speaker: 'alexander' },
  { n: 2, title: 'Industry Overview', content: 'Tailwinds and headwinds', owner: null, speaker: 'gareth' },
  { n: 3, title: 'Company Information', content: 'Business model, time to $100M, revenue per subscriber', owner: ['lydia'], speaker: 'lydia' },
  { n: 4, title: 'Investment Thesis', content: '+49% revenue, gross margin 82% → 74%, marketing 39.2%, 2030E margin 9.2%', owner: ['lydia', 'alexander'], speaker: 'alexander' },
  { n: 5, title: 'Forecast', content: '$5.78B by 2030 vs $6.5B; growth and EBITDA margin by year', owner: ['gareth', 'alexander'], speaker: 'gareth' },
  { n: 6, title: 'Valuation', content: 'FCFE table, cost of equity, terminal value, equity value', owner: ['alexander', 'alis'], speaker: 'alis' },
  { n: 7, title: 'Comparable Valuation', content: '72.2% premium, football field', owner: ['bryson'], speaker: 'bryson' },
  { n: 8, title: 'Scenario & Sensitivity', content: 'Bear / base / bull, stress tests', owner: ['bryson'], speaker: 'bryson' },
  { n: 9, title: 'Risks', content: 'Upside and downside risks, what would change our mind', owner: null, speaker: 'lydia' },
  { n: 10, title: 'Conclusion', content: 'Restated recommendation', owner: null, speaker: 'bryson' }
];

// The whole analysis as five steps; shown at the top of every member page with that member's step highlighted.
window.PIPELINE = [
  { who: 'lydia', step: 'What happened', sub: '2021–2025 results' },
  { who: 'gareth', step: 'Future sales', sub: 'Revenue to 2030' },
  { who: 'alexander', step: 'Future cash', sub: 'What is left for shareholders' },
  { who: 'alis', step: 'Worth today', sub: '$11.72 a share' },
  { who: 'bryson', step: 'Double-check', sub: 'Peers and what-ifs' }
];

// One entry per member; member.html renders them all from the same template.
// plain / why: jargon-free. flow: [step, detail]. charts: configs for assets/charts.js (figures from reference/key-numbers.md).
window.MEMBERS = {
  lydia: {
    name: 'Lydia', part: 'Historical data', sections: ['history'], slides: [3, 9],
    plain: 'You collected five years of HIMS\'s actual results, 2021 to 2025. Every forecast starts from these numbers.',
    why: 'They show sales exploding but profit not following: margins are falling and HIMS is losing money again in 2026.',
    flow: [['Company filings', 'Five annual reports'], ['Income statement', 'Sales, costs, profit'], ['Balance sheet', 'Cash, debt, what it owns and owes'], ['Ratios', 'Each cost as a % of sales'], ['Feeds the forecast', '2025 ratios are the base']],
    charts: [
      { type: 'bars', title: 'Sales grew 8.6× in four years', sub: 'Revenue, $M', fmt: 'int', labels: ['2021', '2022', '2023', '2024', '2025'], series: [{ name: 'Revenue', values: [271.9, 526.9, 872.0, 1476.5, 2347.6] }] },
      { type: 'line', title: 'Gross margin peaked in 2023 and keeps falling', sub: 'Gross margin, % of revenue', fmt: 'pct', labels: ['2021', '2022', '2023', '2024', '2025', '9M 2026'], series: [{ name: 'Gross margin', values: [75.2, 77.6, 82.0, 79.5, 73.8, 61.6] }] },
      { type: 'bars', title: 'Profitable in 2024–25, losing money again in 2026', sub: 'Operating income, $M', fmt: 'int', labels: ['2021', '2022', '2023', '2024', '2025', '9M 2026'], series: [{ name: 'Operating income', values: [-115.0, -68.7, -29.5, 61.9, 105.6, -241.7] }] },
      { type: 'bars', title: 'Debt went from almost nothing to $1.2B in 2025', sub: 'Total debt, $M', fmt: 'int', labels: ['2021', '2022', '2023', '2024', '2025'], series: [{ name: 'Debt', values: [49.0, 6.6, 16.1, 9.5, 1219.4] }] }
    ],
    say: ['Revenue $272M → $2.35B, but growth is slowing: 94% → 59%.', 'Gross margin 82% (2023) → 73.8% (2025) → about 62% in 2026.', 'Marketing is still 39.2% of revenue.'],
    concepts: ['cashnotearnings', 'ratios', 'ltm'],
    numbers: [
      ['Revenue 2021 → 2025', '$271.9M → $2,347.6M'], ['Gross margin 2023 / 2025 / 9M 2026', '82.0% / 73.8% / 61.6%'],
      ['Marketing % of revenue 2025', '39.2%'], ['Operating income 2025', '$105.6M'], ['Operating income 9M 2026', '−$241.7M'],
      ['CAPEX 2025', '$242.6M (10.3% of revenue)'], ['Total debt 2024 → 2025', '$9.5M → $1,219.4M'], ['Net working capital 2025', '−$158.8M']
    ]
  },
  gareth: {
    name: 'Gareth', part: 'Revenue forecast', sections: ['revenue'], slides: [2, 5],
    plain: 'You forecast how much HIMS will sell each year to 2030, split into the US and the rest of the world.',
    why: 'We agree HIMS keeps growing, to $5.78B by 2030, close to management\'s own $6.5B target. So our SELL is not about sales. It is about profit.',
    flow: [['2026', 'Use the company\'s own guidance: $3.14B'], ['2027–2030', 'Pick a growth rate per year, lower each year'], ['US + rest of world', 'Forecast separately; international grows faster'], ['Three cases', 'Bear, base and bull growth'], ['2030 revenue', '$5.78B in the base case']],
    charts: [
      { type: 'bars', stacked: true, title: 'Sales reach $5.78B by 2030', sub: 'Revenue, $M', fmt: 'int', labels: ['2025', '2026E', '2027E', '2028E', '2029E', '2030E'], series: [{ name: 'US', values: [2213.6, 2464.4, 2908.0, 3344.2, 3745.5, 4082.6] }, { name: 'Rest of world', values: [134.0, 675.6, 945.8, 1229.6, 1475.5, 1696.9] }] },
      { type: 'line', title: 'Growth slows every year', sub: 'Revenue growth, % a year', fmt: 'pct0', labels: ['2027E', '2028E', '2029E', '2030E'], series: [{ name: 'US', values: [18, 15, 12, 9] }, { name: 'Rest of world', values: [40, 30, 20, 15] }] },
      { type: 'bars', title: 'Our base case is 11% below management\'s target', sub: '2030 revenue, $M', fmt: 'int', hi: [1], labels: ['Bear', 'Base', 'Bull', 'Management\ntarget'], series: [{ name: '2030 revenue', values: [4189.9, 5779.4, 7139.1, 6500] }] }
    ],
    say: ['2026 is the midpoint of company guidance: $3.14B.', 'US growth fades 18% → 9%; rest of world 40% → 15%.', '$5.78B in 2030 vs management\'s $6.5B.'],
    concepts: ['growthest', 'overforecast', 'gcap'],
    numbers: [
      ['2026E revenue (guidance midpoint)', '$3,140M'], ['Company guidance FY2026', '$3,130–3,150M'],
      ['US growth 2027 → 2030', '18 / 15 / 12 / 9%'], ['Rest-of-world growth 2027 → 2030', '40 / 30 / 20 / 15%'],
      ['2030E revenue', '$5,779.4M'], ['Management 2030 target', '$6.5B'],
      ['2030 revenue bear / bull', '$4,189.9M / $7,139.1M'], ['Price with growth 30% lower', '$8.63']
    ]
  },
  alexander: {
    name: 'Alexander', part: 'Operating model and FCFE forecast', sections: ['opmodel'], slides: [1, 4],
    plain: 'You turned the sales forecast into cash: take off costs, tax and investment, then debt payments, to get the cash left for shareholders each year.',
    why: 'We assume HIMS must keep spending 39% of sales on marketing. With that, profit margins stay thin and shareholders get almost no cash for five years.',
    flow: [['Revenue', 'From the sales forecast'], ['− Costs', 'Product, marketing, tech, other → EBIT'], ['− Tax at 21%', '→ NOPAT'], ['+ D&A − CAPEX − working capital', '→ unlevered FCF'], ['− Interest − debt repaid', '→ FCFE']],
    charts: [
      { type: 'line', title: 'Marketing dips in 2026, then returns to 39% and stays', sub: 'Marketing, % of revenue (dashed = forecast)', fmt: 'pct0', dashFrom: 4, labels: ['21', '22', '23', '24', '25', '26E', '27E', '28E', '29E', '30E'], series: [{ name: 'Marketing', values: [50.0, 51.7, 51.2, 46.0, 39.2, 32.5, 35.8, 39.2, 39.2, 39.2] }] },
      { type: 'bars', title: 'Profit margin only reaches 9% by 2030', sub: 'EBITDA margin, % of revenue', fmt: 'pct', labels: ['2026E', '2027E', '2028E', '2029E', '2030E'], series: [{ name: 'EBITDA margin', values: [-9.2, -1.6, 7.0, 8.1, 9.2] }] },
      { type: 'bars', title: 'The business makes cash from 2028, but debt repayment takes it', sub: '$M a year', fmt: 'int', labels: ['2026E', '2027E', '2028E', '2029E', '2030E'], series: [{ name: 'Cash the business makes (unlevered FCF)', values: [-344.0, -168.7, 104.4, 121.7, 110.4] }, { name: 'Cash left for shareholders (FCFE)', values: [-373.5, -198.2, 26.0, -89.5, -353.7] }] }
    ],
    say: ['Marketing returns to 39.2% of revenue and stays there.', 'EBITDA margin goes from −9.2% (2026) to 9.2% (2030).', 'FCFE is negative in four of five years: losses and CAPEX first, then debt repayment.'],
    concepts: ['fcff', 'fcfe', 'cashnotearnings', 'fcfechoice'],
    numbers: [
      ['Marketing % 2026 / 2027 / 2028+', '32.5% / 35.8% / 39.2%'], ['EBITDA margin 2026 → 2030', '−9.2% → 9.2%'],
      ['2030E EBITDA', '$530.8M'], ['Tax rate', '21%'],
      ['FCFE 2026 → 2030', '−373.5 / −198.2 / 26.0 / −89.5 / −353.7'], ['Unlevered FCF 2028 → 2030', '104.4 / 121.7 / 110.4'],
      ['Debt / EBITDA 2025 → 2030', '7.62× → 1.0×'], ['One point of marketing % is worth', '≈ $1.80 a share']
    ]
  },
  alis: {
    name: 'Alis', part: 'Cost of equity and DCF valuation', sections: ['coe', 'dcf'], slides: [6],
    plain: 'You turned the yearly shareholder cash into one share price: set the return investors need, discount the cash back to today, add the value beyond 2030 and the cash in the bank.',
    why: 'The answer is $11.72 a share against a $17.55 market price. The market price only works if HIMS is still valued as richly in 2030 as its peers are today.',
    flow: [['Required return', 'CAPM gives 16.1% a year'], ['Discount 2026–2030 cash', 'Worth −$669M today'], ['Terminal value', 'Everything after 2030: average of two methods, $2,703M'], ['+ Cash in the bank', '$712M'], ['÷ Shares', '$2,746M ÷ 234.4M = $11.72']],
    charts: [
      { type: 'eq', title: 'Investors need 16.1% a year to hold HIMS', sub: 'Cost of equity (CAPM)', parts: [{ v: '5.10%', l: 'Risk-free rate' }, '+', { v: '2.50', l: 'Beta' }, '×', { v: '4.41%', l: 'Market risk premium' }, '=', { v: '16.1%', l: 'Cost of equity', total: true }] },
      { type: 'waterfall', title: 'All of the value comes after 2030', sub: 'Equity value in today\'s money, $M', fmt: 'int', steps: [{ label: 'Cash\n2026–30', value: -668.7 }, { label: 'Terminal\nvalue', value: 2702.6 }, { label: 'Cash in\nthe bank', value: 712.2 }, { label: 'Equity\nvalue', total: true }] },
      { type: 'bars', title: 'The market price matches only the optimistic method', sub: 'Share price by terminal-value method', fmt: 'usd', hi: [1], ref: { value: 17.55, label: 'Market price $17.55' }, labels: ['Gordon growth\nonly', 'Our 50/50\naverage', 'Exit multiple\nonly'], series: [{ name: 'Price', values: [5.56, 11.72, 17.87] }] }
    ],
    say: ['Cost of equity 16.1% = 5.10% + 2.50 × 4.41%.', 'Terminal value = average of Gordon growth (2.5%) and a 16.09× exit multiple.', 'Equity $2,746M ÷ 234.4M shares = $11.72, 33.2% below $17.55.'],
    concepts: ['capm', 'beta', 'gordon', 'tvmethods', 'addcash'],
    numbers: [
      ['Cost of equity', '16.125%'], ['Terminal growth', '2.5%'], ['Exit multiple', '16.09×'],
      ['PV of FCFE 2026–2030', '−$668.7M'], ['PV of terminal value', '$2,702.6M'], ['Cash and investments added', '$712.2M'],
      ['Equity value', '$2,746.1M'], ['Cost of equity that gives $17.55', '10.1% (beta ≈ 1.14)']
    ]
  },
  bryson: {
    name: 'Bryson', part: 'Comparables and sensitivity', sections: ['comps', 'sens'], slides: [7, 8, 10],
    plain: 'You checked our price two ways: against what similar companies trade at, and by changing our assumptions to see whether the answer flips.',
    why: 'HIMS costs 72% more than its peers per dollar of profit, and no reasonable change to our assumptions gets back to $17.55. Only the best-case scenario does.',
    flow: [['Pick 5 similar companies', 'LifeMD, Teladoc, Hinge, Omada, GoodRx'], ['Compute multiples', 'Company value ÷ sales or profit'], ['Apply the peer median to HIMS', 'Gives an implied share price'], ['Change our assumptions', 'Growth, required return, terminal value'], ['Does the SELL survive?', 'Yes: every test stays below $17.55']],
    charts: [
      { type: 'hbars', title: 'HIMS costs 72% more than peers per dollar of profit', sub: 'Enterprise value ÷ EBITDA', fmt: 'x', ref: { value: 12.62, label: 'Peer median 12.6×' }, rows: [{ label: 'GoodRx', value: 5.45 }, { label: 'Teladoc', value: 5.91 }, { label: 'Omada', value: 19.33 }, { label: 'HIMS', value: 21.72, hi: true }, { label: 'Hinge Health', value: 38.41 }] },
      { type: 'bars', title: 'Every test stays below the market price except the best case', sub: 'Share price under each test', fmt: 'usd', hi: [4], ref: { value: 17.55, label: 'Market price $17.55' }, labels: ['Both\nstresses', 'Growth\n−30%', 'Return\n+30%', 'Bear', 'Base', 'Bull'], series: [{ name: 'Price', values: [6.86, 8.63, 9.27, 4.14, 11.72, 25.91] }] },
      { type: 'ranges', title: 'Football field: every method on one chart', sub: 'Implied share price by method', fmt: 'usd', refs: [{ value: 11.72, label: 'Target', side: 'left' }, { value: 17.55, label: 'Price', side: 'right' }], rows: [{ label: 'EV / Revenue', lo: 2.48, hi: 17.22 }, { label: 'EV / EBITDA', lo: 0.33, hi: 20.12 }, { label: 'Price / Sales', lo: 7.67, hi: 32.09 }, { label: 'DCF scenarios', lo: 4.14, hi: 25.91 }, { label: 'DCF sensitivity', lo: 10.06, hi: 13.54 }, { label: '52-week range', lo: 13.74, hi: 40.99 }] }
    ],
    say: ['HIMS trades at 21.72× EV/EBITDA vs a peer median of 12.62×: a 72.2% premium.', 'The sensitivity grids range $10.06–$13.54: the SELL never flips.', 'Bear $4.14, base $11.72, bull $25.91.'],
    concepts: ['multiples', 'evvsequity', 'peers', 'premium', 'football'],
    numbers: [
      ['HIMS EV/EBITDA vs peer median', '21.72× vs 12.62×'], ['EV/EBITDA premium', '72.2%'],
      ['Implied price at median: EV/Rev, EV/EBITDA, P/S', '$15.59 / $7.71 / $18.45'], ['Bear / base / bull', '$4.14 / $11.72 / $25.91'],
      ['Stress: growth −30% / return +30% / both', '$8.63 / $9.27 / $6.86'], ['Sensitivity grid range', '$10.06 – $13.54'],
      ['Average of the three scenarios', '$13.92'], ['52-week range', '$13.74 – $40.99']
    ]
  }
};

window.PITCH = {
  three: [
    'SELL: we value HIMS at $11.72 against a price of $17.55, a 33.2% downside.',
    'HIMS is very good at acquiring customers but has to keep paying to hold them, so we keep marketing at 39.2% of revenue.',
    'The price assumes margins expand; we see an EBITDA margin of only 9.2% by 2030 and negative cash flow to shareholders in four of five forecast years.'
  ]
};
