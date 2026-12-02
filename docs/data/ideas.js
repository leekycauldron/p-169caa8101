// "From zero" explanations for the member pages, written for someone with no finance background.
// Paraphrased from the course lectures; ref cites lecture (L) and slide (s). Figures match reference/key-numbers.md.
// q = the idea as a question, a = the answer in one or two plain sentences, eg = a worked example.

// The same four basics open every member page.
window.BASICS = [
  ['A share is a slice of a company', 'It is worth the cash the company will hand its owners in the future.'],
  ['Money later is worth less than money now', '$100 arriving in 5 years is worth about $47 today, if you want 16% a year. Shrinking it like this is called discounting.'],
  ['More risk, more shrinking', 'Investors demand a higher yearly return from a risky company, so its future cash is worth less today.'],
  ['Compare value with price', 'Our maths says a HIMS share is worth $11.72. The market charges $17.55. Too expensive, so SELL.']
];

window.IDEAS = {
  lydia: [
    { q: 'What are the two reports you used?', a: 'The income statement is the story of one year: sales, costs, and the profit left over. The balance sheet is a photo on one day: what the company owns and what it owes.', eg: '2025: sales $2,348M, operating profit $106M. Year-end debt $1,219M.' },
    { q: 'What is a margin?', a: 'The share of each sales dollar left after a cost. Higher is better.', eg: 'Gross margin 73.8% means that of every $1 sold, 26¢ paid for the product and 74¢ was left for everything else. In 2023 it was 82¢.' },
    { q: 'Why is profit not the same as cash?', a: 'Profit is an accounting figure. A company can report a profit while cash drains out, because money spent on buildings and equipment is not charged against profit straight away.', eg: 'The lecture example: Netflix reported profits for years while burning billions of cash on new shows. HIMS in 2025: profit $128M, but $243M spent on facilities and equipment.', ref: 'L6 s18–19' },
    { q: 'Why turn every cost into a % of sales?', a: 'Dollar amounts keep growing, so last year\'s dollars tell you little. Percentages stay fairly steady, so the forecast uses percentages.', eg: 'Marketing was 39.2% of sales in 2025. That percentage, not the dollar figure, feeds the forecast.', ref: 'L7 s41–42' },
    { q: 'Why does HIMS hold other people\'s cash?', a: 'Subscribers pay up front and suppliers are paid later. So the faster HIMS grows, the more cash it is holding at any moment. Accountants call this negative working capital.', eg: 'Working capital was −$159M in 2025.' }
  ],
  gareth: [
    { q: 'Why forecast sales first?', a: 'Sales is the one line forecast directly. Every cost after that is set as a percentage of sales, so if sales are wrong everything is wrong.', eg: '2030 sales $5,779M × 39.2% = marketing spend of about $2,263M.', ref: 'L7 s41–42' },
    { q: 'What is guidance?', a: 'The company\'s own published forecast for the year. It is the best information available, so 2026 simply uses it.', eg: 'HIMS guides to $3,130–3,150M for 2026. We use the middle, $3,140M.' },
    { q: 'Why does growth slow down every year?', a: 'Growing 20% is easy from a small base and hard from a big one. And no company can outgrow the whole economy forever, or it would become the whole economy.', eg: 'US growth: 18% → 15% → 12% → 9%.', ref: 'L7 s28' },
    { q: 'Why not just use management\'s $6.5B target?', a: 'Forecasts by companies and analysts have a record of being too rosy. So we land a little below it.', eg: 'Ours: $5.78B in 2030, 11% under their target.', ref: 'L6 s17' },
    { q: 'What are bear, base and bull?', a: 'Three complete stories: things go badly, as expected, or very well. Each gets its own growth rates and its own share price.', eg: 'Bear $4.14 · base $11.72 · bull $25.91.' }
  ],
  alexander: [
    { q: 'How do you get from sales to profit?', a: 'Take sales and subtract the running costs: making the product, marketing, technology, and admin. What is left is operating profit, called EBIT. EBITDA is the same thing before depreciation.', eg: '2030: sales $5,779M → EBITDA $531M. That is 9.2¢ of profit per $1 of sales.' },
    { q: 'Why is profit not the same as cash?', a: 'Profit ignores cash spent on equipment and buildings (CAPEX) until later years. So we rebuild the actual cash, step by step.', eg: 'The lecture example: Netflix was profitable for years while burning billions of cash on content.', ref: 'L6 s18–19' },
    { q: 'What is unlevered free cash flow (FCFF)?', a: 'The cash the business itself produces in a year, before paying lenders: profit after tax, minus what it invests in equipment and working capital.', eg: '2028: $104M. Before that it is negative.', ref: 'L6 s20' },
    { q: 'What is FCFE?', a: 'The cash left for shareholders after lenders are also paid: subtract interest and any debt repaid. It is what shareholders would receive if the company paid out every spare dollar.', eg: '2030: the business makes $110M, but repays $451M of debt, so shareholders are at −$354M.', ref: 'L6 s21–24' },
    { q: 'Why is debt being repaid at all?', a: 'In 2025 HIMS borrowed $1.2B, about 7.6 times its yearly profit. We assume it brings that down to a normal 1 times by 2030, which uses up cash.', eg: 'Debt repaid: $50M, $187M, $451M in 2028–2030.' },
    { q: 'Which single number matters most?', a: 'Marketing as a percentage of sales. We hold it at 39.2% because we think HIMS must keep paying to keep its customers.', eg: 'Each 1 point lower adds about $1.80 to the share price. At 35.9% the stock would be worth today\'s $17.55.' }
  ],
  alis: [
    { q: 'What is the risk-free rate?', a: 'The yearly return you get with no risk, by lending to the government. Every other investment has to beat it.', eg: '5.10% (a long-term US government bond).', ref: 'L9 s7, s12' },
    { q: 'What is beta?', a: 'An amplifier. It says how much a stock moves when the whole stock market moves. Beta 1 moves with the market; above 1 swings harder, both up and down.', eg: 'HIMS has beta 2.5: if the market falls 10%, expect HIMS to fall about 25% on average. Typical industries run from 0.24 (utilities) to 1.5 (chip makers), so 2.5 is very high.', ref: 'L9 s5–6' },
    { q: 'What is the market risk premium?', a: 'The extra yearly return investors want for holding shares instead of safe government bonds.', eg: '4.41%.', ref: 'L9 s7' },
    { q: 'What is CAPM?', a: 'A formula that turns those three numbers into the return investors require from one stock: risk-free rate + beta × market risk premium. That required return is the cost of equity.', eg: 'HIMS: 5.10% + 2.5 × 4.41% = 16.1% a year. The lecture\'s Costco example, with beta 0.87, comes to about 7%.', ref: 'L9 s7, s12' },
    { q: 'What is a terminal value?', a: 'Nobody can forecast year by year forever. So after 2030 everything is rolled into one lump sum, the terminal value.', eg: 'We estimate it two ways and average them: (1) cash keeps growing 2.5% a year forever (Gordon growth); (2) in 2030 the company is worth 16× its yearly profit, like similar companies today (exit multiple).', ref: 'L6 s9–10; L7 s28' },
    { q: 'Why add the cash in the bank?', a: 'The forecast values the business. Cash already sitting in the bank also belongs to shareholders, so it goes on top.', eg: '+$712M, about a quarter of the total.', ref: 'L6 s33, s36' }
  ],
  bryson: [
    { q: 'What is a multiple?', a: 'A price per unit, like price per square foot for a house. If homes in an area sell for $1,000 per square foot, a 2,000 sq ft home is worth about $2M. For companies the unit is a dollar of sales or a dollar of profit.', eg: 'EV/EBITDA of 12.6× means buyers pay $12.60 for every $1 of yearly profit.', ref: 'L7 s5–6' },
    { q: 'What is enterprise value (EV)?', a: 'The price of the whole business, not just the shares: value of the shares + its debt − its cash. Like buying a house and taking over the mortgage.', eg: 'HIMS: shares $4.11B + debt and other claims − cash = $5.50B.', ref: 'L7 s8' },
    { q: 'What does "72% premium" mean?', a: 'HIMS costs 21.7× its profit; similar companies cost 12.6×. Paying more per dollar of profit only makes sense if you expect profit to grow faster.', eg: '21.7 ÷ 12.6 = 1.72, so 72% more expensive. The market is betting on margins we do not see.', ref: 'L7 s20' },
    { q: 'Why the median, not the average?', a: 'The median is the middle value. One extreme company cannot drag it around the way it drags an average.', eg: 'Hinge Health trades at 38×, far above the rest.', ref: 'L7 s11–12' },
    { q: 'Sensitivity, stress test, scenario: what is the difference?', a: 'Sensitivity nudges one or two inputs a little. A stress test makes one input deliberately harsh. A scenario changes the whole story at once.', eg: 'Sensitivity $10.06–13.54 · stress $6.86–9.27 · scenarios $4.14–25.91.' },
    { q: 'What is a football field?', a: 'One chart with a bar for the price range each method gives, so you can see where they agree.', eg: 'Our $11.72 sits inside five of the six ranges. The $17.55 price is above the whole DCF sensitivity range.', ref: 'L7 s13' }
  ]
};
