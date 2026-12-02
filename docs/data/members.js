// One entry per member; member.html renders them all from the same template.
// DECK: owner = whose model work the slide rests on; speaker = who presents it (agreed by the team).
// talkTrack and handoff are null until each member drafts their own (the page shows a placeholder).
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

window.MEMBERS = {
  lydia: {
    name: 'Lydia', part: 'Historical data', sections: ['history'], slides: [3, 9],
    oneLine: 'You built the five-year base (FY2021–FY2025 income statement, balance sheet, D&A, CAPEX, working capital) that every forecast ratio is taken from.',
    proves: 'The history shows growth without durable profit: revenue up 8.6× in four years, but gross margin falling since 2023 and operating income negative again in 2026.',
    mustLand: ['Revenue $272M → $2.35B, growth slowing from 94% to 59%.', 'Gross margin 82% (2023) → 73.8% (2025) → about 62% in 2026.', 'Marketing still 39.2% of revenue in 2025.'],
    talkTrack: null, handoff: null,
    how: [
      'Five years of 10-K figures are typed into the income statement and balance sheet tabs; a check row confirms the balance sheet balances every year.',
      'HIMS\'s cost lines are mapped onto the template rows: Marketing → "SG&A", Technology & development → "R&D", Operations & support + G&A → "Other OpEx". "SG&A at 39.2%" means marketing.',
      'Net working capital = inventory + prepaid − payables − accrued liabilities − deferred revenue. It is negative because subscribers pay up front, so growth brings cash in.',
      'Debt = convertible notes + operating leases + current and long-term earn-outs. It went from $9.5M to $1,219.4M in 2025.',
      '2025 was a step change: CAPEX $52.8M → $242.6M (10.3% of revenue), goodwill and intangibles up about $320M from acquisitions.',
      'Operating income turned positive in 2024 ($61.9M) and 2025 ($105.6M), then negative again in 2026 (nine months: −$241.7M).'
    ],
    concepts: ['pv', 'cashnotearnings', 'fcff', 'ratios', 'ltm'],
    numbers: [
      ['Revenue 2021 → 2025', '$271.9M → $2,347.6M'], ['Revenue growth 2022 / 2025', '93.8% / 59.0%'],
      ['Gross margin 2023 (peak)', '82.0%'], ['Gross margin 2025', '73.8%'], ['Gross margin 9M 2026', '61.6%'],
      ['Marketing % of revenue 2021 → 2025', '50.0% → 39.2%'], ['Operating income 2024 / 2025', '$61.9M / $105.6M'],
      ['Operating income 9M 2026', '−$241.7M'], ['CAPEX 2024 → 2025', '$52.8M → $242.6M (10.3% of revenue)'],
      ['Total debt 2024 → 2025', '$9.5M → $1,219.4M'], ['Net working capital 2025', '−$158.8M'],
      ['Net income 2025', '$128.4M']
    ]
  },
  gareth: {
    name: 'Gareth', part: 'Revenue forecast', sections: ['revenue'], slides: [2, 5],
    oneLine: 'You built the revenue forecast by geography (US and rest of world) for 2026–2030 under base, bull and bear cases.',
    proves: 'We are not bearish on growth: revenue reaches $5.78B by 2030, only 11% below management\'s target. The disagreement with the market is about margins, not sales.',
    mustLand: ['2026 = midpoint of company guidance, $3.14B.', 'US growth fades 18% → 9%; rest of world 40% → 15%.', '$5.78B in 2030 vs management\'s $6.5B.'],
    talkTrack: null, handoff: null,
    how: [
      '2026 is a bridge to guidance, not a growth guess: full year = midpoint of $3,130–3,150M = $3,140M.',
      'Q4 = $3,140M − nine-month actual $2,251.7M = $888.3M, inside the Q4 guide of $875–895M. It is split US / rest of world at the Q3 mix (73.8% US).',
      'From 2027 the base case fades growth: US 18 / 15 / 12 / 9%, rest of world 40 / 30 / 20 / 15%.',
      'Anchors: US 18% sits below Q3 2026 US growth of 21%; annualised Q3 rest-of-world revenue ($233.3M × 4) is already about 38% above the 2026 estimate.',
      'Growth fades as the base gets bigger and as competition, pricing and treatment availability bite. No future acquisitions are added.',
      'Bull and bear change only the growth rates (and 2026 at the high or low end of guidance). A growth multiplier scales every year; 0.7 is the "30% lower growth" stress test.'
    ],
    concepts: ['growthest', 'ratios', 'overforecast', 'gcap', 'twostage', 'npvgo'],
    numbers: [
      ['2026E revenue (guidance midpoint)', '$3,140M'], ['Company guidance FY2026', '$3,130–3,150M'],
      ['9M 2026 revenue', '$2,251.7M'], ['Implied Q4 2026 (guide $875–895M)', '$888.3M'],
      ['US growth 2027 → 2030', '18 / 15 / 12 / 9%'], ['Rest-of-world growth 2027 → 2030', '40 / 30 / 20 / 15%'],
      ['Total growth 2026 → 2030', '33.8% → 10.7%'], ['2030E revenue', '$5,779.4M'],
      ['Management 2030 target', '$6.5B (we are 11% below)'], ['Q3 2026 US growth', '21%'],
      ['2030 revenue bear / bull', '$4,189.9M / $7,139.1M'], ['Price with growth 30% lower', '$8.63']
    ]
  },
  alexander: {
    name: 'Alexander', part: 'Operating model and FCFE forecast', sections: ['opmodel'], slides: [1, 4],
    oneLine: 'You turned revenue into cash flow: cost ratios, taxes, D&A, CAPEX, working capital, debt and interest, ending in FCFE for each year.',
    proves: 'Marketing held at 39.2% of revenue is the thesis as a number. With it, EBITDA margin only reaches 9.2% by 2030 and shareholder cash flow is negative in four of five years.',
    mustLand: ['Marketing returns to 39.2% and stays there.', 'EBITDA margin −9.2% (2026) → 9.2% (2030).', 'FCFE negative in four of five years: losses and CAPEX first, then debt repayment.'],
    talkTrack: null, handoff: null,
    how: [
      'Cost ratios: 2026 = actual nine-month 2026 ratios; 2027 = halfway between 2025 and 2026; 2028–2030 = 2025 ratios (the last clean year).',
      'One exception: other operating costs fall one percentage point a year from 2028 (22.8%, 21.8%, 20.8%) as credit for scale.',
      'Tax is 21% flat, applied to loss years too, so 2026–27 show a tax credit.',
      'D&A, CAPEX and working capital are each a share of revenue set at a rolling five-year average. CAPEX drifts up to 5.9% because 2025\'s 10.3% stays in the window.',
      'Debt follows a straight-line glide in debt/EBITDA from 7.62× to 1.0× by 2030. When EBITDA is negative debt is held flat. Net borrowing = change in debt: 0, 0, −50.0, −187.4, −451.2.',
      'FCFE = NOPAT + D&A − change in working capital − CAPEX − after-tax interest + net borrowing.',
      'Result: 2026–27 negative from operating losses and CAPEX; 2029–30 negative because debt repayment exceeds what the business generates. Only 2028 is positive (+$26.0M).'
    ],
    concepts: ['fcff', 'fcfe', 'cashnotearnings', 'fcfechoice', 'ratios', 'sysrisk'],
    numbers: [
      ['Marketing % 2026 / 2027 / 2028+', '32.5% / 35.8% / 39.2%'], ['Cost of revenue % 2026 / 2027 / 2028+', '38.4% / 32.3% / 26.2%'],
      ['Other OpEx % 2028 → 2030', '22.8% → 20.8% (−1 point a year)'], ['EBITDA margin 2026 → 2030', '−9.2% → 9.2%'],
      ['2030E EBITDA', '$530.8M'], ['Tax rate', '21%'],
      ['FCFE 2026 → 2030', '−373.5 / −198.2 / 26.0 / −89.5 / −353.7'], ['Unlevered FCF 2028 → 2030', '104.4 / 121.7 / 110.4'],
      ['Debt / EBITDA 2025 → 2030 target', '7.62× → 1.0×'], ['Net borrowing 2028 → 2030', '−50.0 / −187.4 / −451.2'],
      ['CAPEX % of revenue 2026 → 2030', '4.0% → 5.9%'], ['Value of one point of marketing % (2028+)', '≈ $1.80 per share']
    ]
  },
  alis: {
    name: 'Alis', part: 'Cost of equity and DCF valuation', sections: ['coe', 'dcf'], slides: [6],
    oneLine: 'You set the discount rate with CAPM and turned the FCFE forecast into a share price: discounting, two terminal values, the cash add-back and the per-share target.',
    proves: 'Discounted at a 16.1% required return, the equity is worth $11.72 a share. Today\'s $17.55 is roughly what you get only if HIMS still trades on today\'s peer multiple in 2030.',
    mustLand: ['Cost of equity 16.1% = 5.10% + 2.50 × 4.41%.', 'Terminal value = average of Gordon growth (2.5%) and a 16.09× exit multiple.', 'Equity value $2,746M ÷ 234.4M shares = $11.72, 33.2% below $17.55.'],
    talkTrack: null, handoff: null,
    how: [
      'Cost of equity by CAPM: 5.10% + 2.50 × 4.41% = 16.125%. FCFE belongs to shareholders, so it is discounted at the cost of equity, not WACC.',
      'Each year\'s FCFE is discounted at year end: 2026 is period 1, 2030 is period 5. PV of the five years = −$668.7M.',
      'Terminal value 1, Gordon growth: a normalised terminal-year FCFE of $362.3M ÷ (16.125% − 2.5%) = $2,659.4M, PV $1,259.4M. Normalised means CAPEX equals D&A and debt grows with EBITDA instead of being repaid.',
      'Terminal value 2, exit multiple: 16.09× × EBITDA of $544.1M = $8,754.6M, PV $4,145.8M. 16.09× is the peer median of market cap ÷ EBITDA, so the result is already an equity value.',
      'The two are averaged 50/50: PV of terminal value = $2,702.6M.',
      'Equity value = −668.7 + 2,702.6 + cash and investments 712.2 = $2,746.1M.',
      'Price = 2,746.1 ÷ 234.398M shares = $11.72 vs $17.55, a 33.2% downside.'
    ],
    concepts: ['capm', 'beta', 'betaest', 'adjbeta', 'coediscount', 'gordon', 'tvmethods', 'tvchecks', 'addcash'],
    numbers: [
      ['Cost of equity', '16.125% = 5.10% + 2.50 × 4.41%'], ['Terminal growth', '2.5%'], ['Exit multiple', '16.09×'],
      ['PV of FCFE 2026–2030', '−$668.7M'], ['Terminal-year FCFE', '$362.3M'],
      ['Gordon TV → PV', '$2,659.4M → $1,259.4M'], ['Exit TV → PV', '$8,754.6M → $4,145.8M'],
      ['PV of terminal value (average)', '$2,702.6M'], ['Cash and investments added', '$712.2M'],
      ['Equity value', '$2,746.1M'], ['Shares', '234.398M'], ['Gordon only / exit only', '$5.56 / $17.87'],
      ['Cost of equity that gives $17.55', '10.1% (beta ≈ 1.14)']
    ]
  },
  bryson: {
    name: 'Bryson', part: 'Comparables and sensitivity', sections: ['comps', 'sens'], slides: [7, 8, 10],
    oneLine: 'You built the peer comparison (five companies, three multiples, the football field) and the sensitivity grids, stress tests and scenarios.',
    proves: 'On sales HIMS is priced like its peers; on profit it is 72% more expensive, so the market is assuming margins expand. And no sensitivity or stress test gets back to $17.55; only the full bull case does.',
    mustLand: ['HIMS 21.72× EV/EBITDA vs peer median 12.62×: a 72.2% premium.', 'Sensitivity grids range $10.06–$13.54: the SELL never flips.', 'Bear $4.14, base $11.72, bull $25.91.'],
    talkTrack: null, handoff: null,
    how: [
      'Five peers, each sharing one feature with HIMS: LifeMD, Teladoc, Hinge Health, Omada Health, GoodRx.',
      'Market cap = price at the 17 Nov 2026 close × shares. EV = market cap + debt + other claims − cash. LTM = FY2025 + 9M 2026 − 9M 2025.',
      'Three multiples: EV/Revenue and EV/EBITDA (not distorted by capital structure) and Price/Sales (used instead of P/E because earnings are negative).',
      'Median and quartiles, not averages, because the set is small and Hinge Health is an outlier.',
      'Implied price: multiple × HIMS metric → EV → subtract debt and other claims, add cash → ÷ shares. P/S goes straight to equity.',
      'Reading: revenue multiples imply $15.59 and $18.45 (about fair); EV/EBITDA implies $7.71. Comps are the cross-check; the DCF sets the target.',
      'Sensitivity: cost of equity ±1 point against terminal growth ±1 point and against the exit multiple ±2 turns. Stress tests: growth 30% lower, discount rate 30% higher, both. Scenarios re-run the whole model.'
    ],
    concepts: ['multiples', 'evvsequity', 'matching', 'pricesales', 'peers', 'football', 'premium', 'tvchecks'],
    numbers: [
      ['HIMS EV/EBITDA vs peer median', '21.72× vs 12.62×'], ['EV/EBITDA premium', '72.2%'],
      ['Implied price at median: EV/Revenue', '$15.59'], ['Implied price at median: EV/EBITDA', '$7.71'],
      ['Implied price at median: P/S', '$18.45'], ['HIMS market cap / EV', '$4.11B / $5.50B'],
      ['LTM revenue / LTM adj. EBITDA', '$2,869.5M / $253.3M'], ['Bear / base / bull', '$4.14 / $11.72 / $25.91'],
      ['Stress: growth −30% / rate +30% / both', '$8.63 / $9.27 / $6.86'], ['Sensitivity grid range', '$10.06 – $13.54'],
      ['Equal-weighted scenario average', '$13.92 (21% below market)'], ['52-week range', '$13.74 – $40.99']
    ]
  }
};

// Home page copy. Drafted from the report and reference notes; the team should adjust the wording to how they speak.
window.PITCH = {
  three: [
    'SELL: we value HIMS at $11.72 against a price of $17.55, a 33.2% downside.',
    'HIMS is very good at acquiring customers but has to keep paying to hold them, so we keep marketing at 39.2% of revenue.',
    'The price assumes margins expand; we see an EBITDA margin of only 9.2% by 2030 and negative cash flow to shareholders in four of five forecast years.'
  ],
  thirty: 'SELL, target $11.72 against $17.55. HIMS is very good at acquiring customers but has to keep paying to hold them. The price assumes margins expand; we see marketing staying near 39% of revenue and an EBITDA margin of only 9% by 2030.',
  twoMinute: [
    'We rate Hims & Hers a SELL with a target of $11.72 against $17.55, a 33% downside.',
    'The business grows fast: revenue went from $272 million in 2021 to $2.35 billion in 2025, and last quarter grew 49%. But the growth is not turning into profit. Gross margin has fallen from 82% in 2023 to about 62% this year, and operating income is negative again.',
    'Our thesis is that HIMS rents demand rather than owning the customer. So we forecast revenue close to management\'s plan, $5.78 billion by 2030 against their $6.5 billion, but hold marketing at 39.2% of revenue. That gives an EBITDA margin of 9.2% in 2030.',
    'We value the cash flow to shareholders. It is negative in four of five years: losses and capital spending first, then repaying the $1.2 billion of debt taken on in 2025. Discounted at a 16.1% cost of equity, with a terminal value that averages a 2.5% growth method and a 16 times exit multiple, equity is worth $11.72 a share.',
    'Comparables agree: on sales HIMS is priced like its peers, on EBITDA it trades at a 72% premium, so the market is paying for margins that have not shown up.',
    'Our sensitivity range is $10 to $13.50 and never reaches the market price. The bull case is $25.91, so the price is right only if everything goes well. We would change our mind if marketing fell to about 36% of revenue and stayed there.'
  ]
};
