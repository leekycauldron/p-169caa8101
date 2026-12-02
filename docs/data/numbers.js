// Cheat-sheet figures. Must match reference/key-numbers.md (USD millions unless stated).
window.HEADLINE = [
  ['Recommendation', 'SELL'], ['Target price', '$11.72'], ['Market price (17 Nov 2026 close)', '$17.55'],
  ['Implied downside', '33.2%'], ['Cost of equity', '16.125%'], ['2030E EBITDA margin', '9.2%']
];

window.NUMBERS = [
  { id: 'headline', title: 'Headline', kv: [
    ['Recommendation', 'SELL'], ['Target price', '$11.72'], ['Market price, close 17 Nov 2026', '$17.55'],
    ['Implied downside', '33.2%'], ['Market cap', '$4.11B (234.398M shares × $17.55)'],
    ['Enterprise value', '$5.50B'], ['Shares outstanding', '234.398M'], ['LTM revenue', '$2.87B'],
    ['LTM adjusted EBITDA', '$253.3M'], ['52-week range', '$13.74 – $40.99']
  ] },
  { id: 'history', title: 'Historical, FY2021–FY2025', cols: ['', '2021', '2022', '2023', '2024', '2025'], rows: [
    ['Revenue', '271.9', '526.9', '872.0', '1,476.5', '2,347.6'],
    ['Revenue growth', '–', '93.8%', '65.5%', '69.3%', '59.0%'],
    ['Gross margin', '75.2%', '77.6%', '82.0%', '79.5%', '73.8%'],
    ['Marketing %', '50.0%', '51.7%', '51.2%', '46.0%', '39.2%'],
    ['Tech & development %', '8.2%', '5.5%', '5.5%', '5.3%', '6.4%'],
    ['Other OpEx %', '59.3%', '33.3%', '28.6%', '23.9%', '23.8%'],
    ['Operating income', '−115.0', '−68.7', '−29.5', '61.9', '105.6'],
    ['Net income', '−107.7', '−65.7', '−23.5', '126.0', '128.4'],
    ['CAPEX', '5.0', '7.2', '26.5', '52.8', '242.6'],
    ['CAPEX % revenue', '1.8%', '1.4%', '3.0%', '3.6%', '10.3%'],
    ['Net working capital', '−12.4', '−9.3', '−35.7', '−123.9', '−158.8'],
    ['Total debt', '49.0', '6.6', '16.1', '9.5', '1,219.4']
  ] },
  { id: 'ytd', title: '2026 year to date', kv: [
    ['9M 2026 revenue (9M 2025: 1,729.8)', '2,251.7'], ['Q3 2026 revenue', '890.4 (growth +49%)'],
    ['9M 2026 gross margin', '61.6%'], ['9M 2026 marketing %', '32.5%'], ['9M 2026 operating income', '−241.7'],
    ['FY2026 revenue guidance', '3,130 – 3,150'], ['Q4 2026 guidance', '875 – 895'],
    ['Management 2030 revenue target', '$6.5B']
  ] },
  { id: 'forecast', title: 'Forecast, base case', cols: ['', '2026E', '2027E', '2028E', '2029E', '2030E'], rows: [
    ['US revenue', '2,464.4', '2,908.0', '3,344.2', '3,745.5', '4,082.6'],
    ['US growth', '11.3%', '18%', '15%', '12%', '9%'],
    ['Rest-of-world revenue', '675.6', '945.8', '1,229.6', '1,475.5', '1,696.9'],
    ['Rest-of-world growth', '404%', '40%', '30%', '20%', '15%'],
    ['Total revenue', '3,140.0', '3,853.8', '4,573.8', '5,221.0', '5,779.4', 'strong'],
    ['Total growth', '33.8%', '22.7%', '18.7%', '14.2%', '10.7%'],
    ['Cost of revenue %', '38.4%', '32.3%', '26.2%', '26.2%', '26.2%'],
    ['Marketing %', '32.5%', '35.8%', '39.2%', '39.2%', '39.2%'],
    ['Tech & development %', '7.6%', '7.0%', '6.4%', '6.4%', '6.4%'],
    ['Other OpEx %', '32.2%', '28.0%', '22.8%', '21.8%', '20.8%'],
    ['EBITDA', '−290.0', '−62.4', '320.7', '422.7', '530.8'],
    ['EBITDA margin', '−9.2%', '−1.6%', '7.0%', '8.1%', '9.2%'],
    ['EBIT', '−337.0', '−120.1', '251.5', '339.3', '433.4'],
    ['Taxes at 21%', '−70.8', '−25.2', '52.8', '71.3', '91.0'],
    ['NOPAT', '−266.2', '−94.9', '198.7', '268.0', '342.4'],
    ['+ D&A', '47.0', '57.7', '69.2', '83.4', '97.4'],
    ['− Change in NWC', '−1.8', '−40.8', '−69.3', '−57.4', '−10.7'],
    ['− CAPEX', '126.6', '172.3', '232.8', '287.1', '340.1'],
    ['Unlevered FCF', '−344.0', '−168.7', '104.4', '121.7', '110.4'],
    ['− After-tax interest', '29.5', '29.5', '28.3', '23.8', '12.8'],
    ['+ Net borrowing', '0', '0', '−50.0', '−187.4', '−451.2'],
    ['FCFE', '−373.5', '−198.2', '26.0', '−89.5', '−353.7', 'strong'],
    ['Discount factor at 16.125%', '0.8611', '0.7416', '0.6386', '0.5499', '0.4736'],
    ['Discounted FCFE', '−321.7', '−147.0', '16.6', '−49.2', '−167.5'],
    ['Total debt, end of year', '1,219.4', '1,219.4', '1,169.4', '982.0', '530.8'],
    ['Debt / EBITDA target path', '6.29×', '4.97×', '3.65×', '2.32×', '1.00×']
  ] },
  { id: 'coe', title: 'Cost of equity (CAPM)', kv: [
    ['Risk-free rate', '5.10%'], ['Beta', '2.50'], ['Market risk premium', '4.41%'],
    ['Cost of equity = 5.10% + 2.50 × 4.41%', '16.125%'],
    ['WACC on the sheet (not used in the price)', '16.52%']
  ], note: 'The source and date of all three inputs are open items (see Hard questions).' },
  { id: 'bridge', title: 'Terminal value and equity bridge', kv: [
    ['Terminal growth', '2.5%'], ['Terminal-year FCFE (normalised)', '362.3'],
    ['Gordon terminal value = 362.3 ÷ (16.125% − 2.5%)', '2,659.4'], ['PV of Gordon terminal value', '1,259.4'],
    ['Exit multiple (peer median market cap ÷ adj. EBITDA)', '16.09×'], ['Terminal-year EBITDA = 530.8 × 1.025', '544.1'],
    ['Exit terminal value', '8,754.6'], ['PV of exit terminal value', '4,145.8'],
    ['PV of terminal value used (simple average)', '2,702.6'], ['PV of FCFE 2026–2030', '−668.7'],
    ['+ Cash and investments', '712.2'], ['Implied equity value', '2,746.1'], ['÷ Shares', '234.398M'],
    ['Implied share price', '$11.72']
  ] },
  { id: 'scenarios', title: 'Scenarios', cols: ['', 'Bear', 'Base', 'Bull'], rows: [
    ['Price', '$4.14', '$11.72', '$25.91', 'strong'],
    ['vs $17.55', '−76.4%', '−33.2%', '+47.6%'],
    ['2030 revenue', '4,189.9', '5,779.4', '7,139.1'],
    ['US growth 2027→2030', '8/7/6/5%', '18/15/12/9%', '24/20/16/12%'],
    ['Rest-of-world growth 2027→2030', '15/12/10/8%', '40/30/20/15%', '60/40/30/20%'],
    ['2026 revenue', '3,130', '3,140', '3,146'],
    ['Cost of revenue % vs base', '+1.0pp', '–', '−2.0pp'],
    ['Marketing % vs base', '+0.5pp', '–', '−1.0pp'],
    ['Interest rate on debt', '7.1%', '3.1%', '0.06%'],
    ['2030 EBITDA / margin', '299 / 7.1%', '531 / 9.2%', '963 / 13.5%']
  ], note: 'Equal-weighted average of the three prices: $13.92, still 21% below market.' },
  { id: 'sens', title: 'Sensitivities and stress tests', kv: [
    ['Cost of equity (15.13–17.13%) × terminal growth (1.5–3.5%)', '$10.82 – $12.82'],
    ['Cost of equity × exit multiple (14.1×–18.1×)', '$10.06 – $13.54'],
    ['Growth 30% lower', '$8.63'], ['Cost of equity 30% higher (20.97%)', '$9.27'], ['Both', '$6.86']
  ], note: 'No point in either grid reaches $17.55, so the SELL does not flip.' },
  { id: 'comps', title: 'Comparables (17 Nov 2026 close, LTM)', cols: ['', 'Mkt cap', 'EV', 'LTM rev', 'LTM adj. EBITDA', 'EV/Rev', 'EV/EBITDA', 'P/S'], rows: [
    ['LifeMD', '86.9', '99.9', '189.3', '−2.9', '0.53×', 'n/a', '0.46×'],
    ['Teladoc', '1,547.3', '1,695.0', '2,468.2', '287.0', '0.69×', '5.91×', '0.63×'],
    ['Hinge Health', '9,298.2', '8,944.0', '800.8', '232.9', '11.17×', '38.41×', '11.61×'],
    ['Omada Health', '872.9', '629.7', '333.0', '32.6', '1.89×', '19.33×', '2.62×'],
    ['GoodRx', '1,183.8', '1,380.2', '785.3', '253.3', '1.76×', '5.45×', '1.51×'],
    ['HIMS', '4,113.7', '5,502.7', '2,869.5', '253.3', '1.92×', '21.72×', '1.43×', 'strong']
  ] },
  { id: 'compstats', title: 'Peer statistics and implied HIMS price', cols: ['', 'EV/Rev', 'EV/EBITDA', 'P/S'], rows: [
    ['25th percentile', '0.69×', '5.79×', '0.63×'], ['Median', '1.76×', '12.62×', '1.51×'], ['75th percentile', '1.89×', '24.10×', '2.62×'],
    ['Implied price at 25th pct', '$2.48', '$0.33', '$7.67'], ['Implied price at median', '$15.59', '$7.71', '$18.45', 'strong'],
    ['Implied price at 75th pct', '$17.22', '$20.12', '$32.09']
  ], note: 'HIMS 21.72× vs peer median 12.62× EV/EBITDA = 72.2% premium. Exit multiple 16.09× is the peer median of market cap ÷ adj. EBITDA.' },
  { id: 'whatif', title: 'What-ifs (base case, one change at a time)', kv: [
    ['Gordon-growth terminal value only', '$5.56'], ['Exit-multiple terminal value only', '$17.87'],
    ['No cash add-back', '$8.68'], ['Beta 1.0 / 1.5 / 1.69 / 2.0 / 3.0', '$18.60 / $15.45 / $14.56 / $13.31 / $10.46'],
    ['Cost of equity that returns $17.55', '10.1% (beta ≈ 1.14)'],
    ['Market risk premium 4.5% / 5.0% / 5.5%', '$11.57 / $10.85 / $10.21'],
    ['Terminal growth 0% / 2% / 3% / 4%', '$10.94 / $11.55 / $11.90 / $12.29'],
    ['Exit multiple 5× / 10× / 12.62× / 20×', '$5.62 / $8.37 / $9.81 / $13.86'],
    ['Marketing 37% / 35% / 33% / 30% from 2028', '$15.59 / $19.19 / $22.78 / $28.17'],
    ['Marketing % from 2028 that returns $17.55', '35.9%'],
    ['Other-OpEx efficiency gain 0 / 2 points a year', '$6.76 / $16.67'],
    ['Debt/EBITDA target 2.0× / 3.0× / stay at 7.6×', '$12.92 / $14.12 / $19.66'],
    ['PV of terminal value ÷ equity value', '98%']
  ] }
];
