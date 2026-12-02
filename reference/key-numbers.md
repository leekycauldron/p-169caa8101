# Key numbers (single source of truth)

All figures USD millions unless stated. Cell refs point into `project-work/RSM332_HIMS_DCF_Model copy (1).xlsx`
(dumped to `reference/raw/xlsx_<Sheet>.tsv` as `cell <tab> value <tab> formula`). Every number here was read from
the workbook, the report or the deck; `model_replica.py` reproduces the six headline prices to the cent.

## Headline (report + deck slide 1)
| Item | Value | Where |
|---|---|---|
| Recommendation | SELL | report, deck |
| Target price | $11.72 (11.7156) | `DCF - FCFE`!D67 |
| Market price, close 17 Nov 2026 | $17.55 | `DCF - FCFE`!D68 (hard-coded; Yahoo Finance) |
| Implied downside | 33.2% | D69 |
| Market cap | $4.11B = 234.398M sh × $17.55 | `Comps Data`!E8 |
| Enterprise value | $5.50B = 4,113.7 + debt 1,367.4 + other claims 733.9 − cash 712.2 | `Comps Data`!I8 |
| Shares (226.02M Class A + 8.38M Class V, 30 Sep 2026, Q3 8-K) | 234.398M | `Comps Data`!D8 |
| LTM revenue (FY25 + 9M26 − 9M25) | $2.87B (2,869.5) | `Comps Data`!M8 |
| LTM adj. EBITDA (318.0 + 187.0 − 251.7) | $253.3M | `Comps Data`!Q8 |
| 52-week range | $13.74 – $40.99 | `Football Field`!C8:D8 |

## Historical (FY2021–FY2025) — `Historical Income Statement`, `Balance Sheet`, `Selected Other Financials`
| | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|
| Revenue | 271.9 | 526.9 | 872.0 | 1,476.5 | 2,347.6 |
| Revenue growth | – | 93.8% | 65.5% | 69.3% | 59.0% |
| Cost of revenue % | 24.8% | 22.4% | 18.0% | 20.5% | 26.2% |
| Gross margin | 75.2% | 77.6% | 82.0% | 79.5% | 73.8% |
| Marketing % (model row "SG&A") | 50.0% | 51.7% | 51.2% | 46.0% | 39.2% |
| Technology & development % (model row "R&D") | 8.2% | 5.5% | 5.5% | 5.3% | 6.4% |
| Operations & support + G&A % (model row "Other OpEx") | 59.3% | 33.3% | 28.6% | 23.9% | 23.8% |
| Operating income (EBIT) | −115.0 | −68.7 | −29.5 | 61.9 | 105.6 |
| D&A | 4.1 | 7.5 | 9.5 | 17.1 | 54.5 |
| EBITDA (EBIT + D&A, unadjusted) | −111.0 | −61.2 | −19.9 | 79.0 | 160.1 |
| Income tax expense (benefit) | −3.1 | −0.0 | 2.0 | −54.3 | −4.4 |
| Net income | −107.7 | −65.7 | −23.5 | 126.0 | 128.4 |
| CAPEX | 5.0 | 7.2 | 26.5 | 52.8 | 242.6 |
| CAPEX % revenue | 1.8% | 1.4% | 3.0% | 3.6% | 10.3% |
| Net working capital (inventory + prepaid − AP − accrued − deferred rev) | −12.4 | −9.3 | −35.7 | −123.9 | −158.8 |
| Total debt (model definition) | 49.0 | 6.6 | 16.1 | 9.5 | 1,219.4 |

- 2025 debt of 1,219.4 = convertible notes 972.6 + operating-lease liabilities 143.2 + current earn-out 50.6 + long-term earn-out 53.0
  (`Operating Model & Other`!H24:H29). The row labelled "Finance Lease – Debt" actually links to long-term earn-out liabilities.
- Cash 228.6 + short-term investments 348.9 = 577.5 at FY2025. The valuation adds 712.2 ("Cash & Investments", Q3 2026, `Comps Data`!H8).
- Total assets 707.5 → 2,154.7 in 2025; goodwill 112.7 → 278.3; intangibles 43.4 → 196.1 (acquisitions, incl. Eucalyptus per report).
- 2025 interest expense 3.9 on 1,219 of debt (0.32%).

## 2026 year-to-date (Q3 2026 8-K; `Revenue Assumptions`!C51:L61, `Assumptions & Inputs`!W25:W28)
- 9M 2026 revenue 2,251.7 (US 1,808.8, rest of world 442.9); 9M 2025 was 1,729.8.
- Q3 2026 revenue 890.4 (US 657.1, RoW 233.3). Report: Q3 revenue growth +49%, operating income from +$11.8M to about −$66M.
- 9M 2026 costs: cost of revenue 864.9 (38.4% of rev → gross margin 61.6%), marketing 731.5 (32.5%), tech & dev 171.2 (7.6%),
  ops & support + G&A 725.7 (32.2%). 9M EBIT = −241.7.
- Company guidance: FY2026 revenue 3,130–3,150; Q4 875–895. Management 2030 revenue target: $6.5B (report).
- Deck slide 3: time to $100M annual revenue — hair loss 4 yrs, sexual health 3 yrs, weight loss 9 months; monthly revenue per
  average subscriber $76 → $92 (Q2 2025 → Q2 2026, +21.1%).

## Forecast, base case (`DCF - FCFE`!J19:N34, `Operating Model & Other`)
| | 2026E | 2027E | 2028E | 2029E | 2030E |
|---|---|---|---|---|---|
| US revenue | 2,464.4 | 2,908.0 | 3,344.2 | 3,745.5 | 4,082.6 |
| US growth | 11.3% | 18% | 15% | 12% | 9% |
| Rest-of-world revenue | 675.6 | 945.8 | 1,229.6 | 1,475.5 | 1,696.9 |
| RoW growth | 404% | 40% | 30% | 20% | 15% |
| Total revenue | 3,140.0 | 3,853.8 | 4,573.8 | 5,221.0 | 5,779.4 |
| Total growth | 33.8% | 22.7% | 18.7% | 14.2% | 10.7% |
| Cost of revenue % | 38.4% | 32.3% | 26.2% | 26.2% | 26.2% |
| Marketing % | 32.5% | 35.8% | 39.2% | 39.2% | 39.2% |
| Tech & dev % | 7.6% | 7.0% | 6.4% | 6.4% | 6.4% |
| Other OpEx % | 32.2% | 28.0% | 22.8% | 21.8% | 20.8% |
| EBITDA | −290.0 | −62.4 | 320.7 | 422.7 | 530.8 |
| EBITDA margin | −9.2% | −1.6% | 7.0% | 8.1% | 9.2% |
| EBIT | −337.0 | −120.1 | 251.5 | 339.3 | 433.4 |
| Taxes at 21% | −70.8 | −25.2 | 52.8 | 71.3 | 91.0 |
| NOPAT | −266.2 | −94.9 | 198.7 | 268.0 | 342.4 |
| + D&A | 47.0 | 57.7 | 69.2 | 83.4 | 97.4 |
| − Change in NWC | −1.8 | −40.8 | −69.3 | −57.4 | −10.7 |
| − CAPEX | 126.6 | 172.3 | 232.8 | 287.1 | 340.1 |
| Unlevered FCF | −344.0 | −168.7 | 104.4 | 121.7 | 110.4 |
| − After-tax interest | 29.5 | 29.5 | 28.3 | 23.8 | 12.8 |
| + Net borrowing | 0 | 0 | −50.0 | −187.4 | −451.2 |
| **FCFE** | −373.5 | −198.2 | 26.0 | −89.5 | −353.7 |
| Discount factor at 16.125% | 0.8611 | 0.7416 | 0.6386 | 0.5499 | 0.4736 |
| Discounted FCFE | −321.7 | −147.0 | 16.6 | −49.2 | −167.5 |
| Total debt (end of year) | 1,219.4 | 1,219.4 | 1,169.4 | 982.0 | 530.8 |
| Debt / EBITDA target path | 6.29× | 4.97× | 3.65× | 2.32× | 1.00× |

## Cost of equity (`WACC & Cost of Equity Build Up`!K5:K10)
- CAPM: 5.10% risk-free + 2.50 beta × 4.41% market risk premium = **16.125%** (shown as 16.13%).
- All three inputs are hard-coded with no source cell. The sheet's help note says risk-free = 10-year government bond yield.
- Not used in the price: WACC 16.52% (cost of debt 24.1% = 5.1% + 19% default spread from a synthetic "D2/D" rating on
  interest coverage of −20×; target debt/capital 13.7% = peer average). The FCFF sheet is a template cross-check only.

## Terminal value and equity bridge (`DCF - FCFE`!D39:D69)
| Item | Value |
|---|---|
| Terminal growth g | 2.5% |
| Terminal-year FCFE = (NOPAT 342.4 − ΔNWC (−10.7) − after-tax interest 12.8 + g × 1.0 × EBITDA 530.8) × 1.025 | 362.3 |
| Gordon terminal value = 362.3 / (16.125% − 2.5%) | 2,659.4 |
| PV of Gordon TV (÷ 1.16125⁵) | 1,259.4 |
| Exit multiple (peer median market cap / adj. EBITDA) | 16.09× (`Comps`!P17) |
| Terminal-year EBITDA = 530.8 × 1.025 | 544.1 |
| Exit terminal value | 8,754.6 |
| PV of exit TV | 4,145.8 |
| **PV of terminal value used = simple average** | 2,702.6 |
| PV of FCFE 2026–2030 | −668.7 |
| + Cash and investments | 712.2 |
| **Implied equity value** | 2,746.1 |
| ÷ Shares | 234.398M |
| **Implied share price** | **$11.72** |

## Scenarios (`Assumptions & Inputs` rows 38–66, `Revenue Assumptions` rows 24–40, `DCF - FCFE`!E99:G99)
| | Bear | Base | Bull |
|---|---|---|---|
| Price | $4.14 | $11.72 | $25.91 |
| vs $17.55 | −76.4% | −33.2% | +47.6% |
| 2030 revenue | 4,189.9 | 5,779.4 | 7,139.1 |
| US growth 2027→2030 | 8/7/6/5% | 18/15/12/9% | 24/20/16/12% |
| RoW growth 2027→2030 | 15/12/10/8% | 40/30/20/15% | 60/40/30/20% |
| 2026 revenue | 3,130 (guide low) | 3,140 (midpoint) | 3,146 |
| Cost of revenue % vs base | +1.0pp | – | −2.0pp |
| Marketing % vs base | +0.5pp | – | −1.0pp |
| Tech & dev % vs base | +0.5pp | – | −1.0pp |
| Other OpEx % vs base | +0.25pp | – | −0.5pp |
| D&A, CAPEX % vs base | +0.2pp | – | −0.2pp |
| Interest rate on debt | 7.1% | 3.1% | 0.06% |
| 2030 EBITDA / margin | 299 / 7.1% | 531 / 9.2% | 963 / 13.5% |
Equal-weighted average of the three prices = $13.92 (still 21% below market).

## Sensitivities and stress tests (`DCF - FCFE`!C73:G99)
- Cost of equity (15.13%–17.13%) × terminal growth (1.5%–3.5%): $10.82 – $12.82. Centre $11.71.
- Cost of equity × exit multiple (14.1×–18.1×): $10.06 – $13.54.
- Whole grid range $10.06 – $13.54: never reaches $17.55, so the SELL does not flip inside either grid.
- Required stress tests: growth −30% (every year's growth rate × 0.7) → **$8.63**; cost of equity +30% (20.97%) → **$9.27**; both → **$6.86**.

## Comparables (`Comps`, `Comps Data`; prices at 17 Nov 2026 close, LTM figures)
| Peer | Mkt cap | EV | LTM rev | LTM adj. EBITDA | EV/Rev | EV/EBITDA | P/S | MktCap/EBITDA | Why chosen |
|---|---|---|---|---|---|---|---|---|---|
| LifeMD (LFMD) | 86.9 | 99.9 | 189.3 | −2.9 | 0.53× | n/a | 0.46× | n/a | Closest model: telehealth + pharmacy + GLP-1 subscriptions; much smaller |
| Teladoc (TDOC) | 1,547.3 | 1,695.0 | 2,468.2 | 287.0 | 0.69× | 5.91× | 0.63× | 5.39× | US telehealth at similar EBITDA scale; low-growth end (revenue shrinking) |
| Hinge Health (HNGE) | 9,298.2 | 8,944.0 | 800.8 | 232.9 | 11.17× | 38.41× | 11.61× | 39.93× | High-growth digital health; sold mainly to employers |
| Omada Health (OMDA) | 872.9 | 629.7 | 333.0 | 32.6 | 1.89× | 19.33× | 2.62× | 26.79× | Digital health selling GLP-1, growth near HIMS's; sold to employers |
| GoodRx (GDRX) | 1,183.8 | 1,380.2 | 785.3 | 253.3 | 1.76× | 5.45× | 1.51× | 4.67× | Same cash-pay prescription and branded GLP-1 market; slow growth |
| **HIMS** | 4,113.7 | 5,502.7 | 2,869.5 | 253.3 | 1.92× | 21.72× | 1.43× | 16.24× | |

| Statistic | EV/Rev | EV/EBITDA | P/S | MktCap/EBITDA |
|---|---|---|---|---|
| 25th percentile | 0.69× | 5.79× | 0.63× | 5.21× |
| Median | 1.76× | 12.62× | 1.51× | 16.09× |
| 75th percentile | 1.89× | 24.10× | 2.62× | 30.08× |
| Implied HIMS price at 25th pct | $2.48 | $0.33 | $7.67 | |
| Implied HIMS price at median | $15.59 | $7.71 | $18.45 | |
| Implied HIMS price at 75th pct | $17.22 | $20.12 | $32.09 | |

- HIMS 21.72× vs peer median 12.62× EV/EBITDA = **72.2% premium**.
- EV-multiple price = (multiple × HIMS metric − debt 1,367.4 − other claims 733.9 + cash 712.2) ÷ 234.398. P/S price = multiple × LTM revenue ÷ shares.
- EV/EBITDA median uses 4 peers (LifeMD EBITDA is negative): average of Teladoc 5.91× and Omada 19.33×.
- P/E was replaced with P/S because earnings are negative (note at `Comps`!D28).

## Football field (`Football Field`!B3:D8, deck slide 7)
EV/Revenue $2.48–$17.22 · EV/EBITDA $0.33–$20.12 · P/S $7.67–$32.09 (25th–75th pct) · DCF bear–bull $4.14–$25.91 ·
DCF sensitivity $10.06–$13.54 · 52-week $13.74–$40.99 · price $17.55 · target $11.72.

## What-if results from `model_replica.py` (base case, one change at a time)
| Change | Price |
|---|---|
| Gordon-growth terminal value only | $5.56 |
| Exit-multiple terminal value only | $17.87 (≈ market price) |
| No cash add-back | $8.68 |
| Beta 1.0 / 1.5 / 1.69 / 2.0 / 3.0 (CoE 9.5 / 11.7 / 12.6 / 13.9 / 18.3%) | $18.60 / $15.45 / $14.56 / $13.31 / $10.46 |
| Cost of equity that returns $17.55 | 10.1% (beta ≈ 1.14) |
| Market risk premium 4.5% / 5.0% / 5.5% (beta 2.5) | $11.57 / $10.85 / $10.21 |
| Terminal growth 0% / 2% / 3% / 4% | $10.94 / $11.55 / $11.90 / $12.29 |
| Exit multiple 5× / 10× / 12.62× / 20× | $5.62 / $8.37 / $9.81 / $13.86 |
| Exit as EV/EBITDA 12.62× less 1.0× debt (= 11.62× equity) | $9.26 |
| Marketing 37% / 35% / 33% / 30% of revenue from 2028 (base 39.2%) | $15.59 / $19.19 / $22.78 / $28.17 |
| Marketing % from 2028 that returns $17.55 | 35.9% |
| Other-OpEx efficiency gain 0pp / 2pp per year (base 1pp) | $6.76 / $16.67 |
| Debt/EBITDA target 2.0× / 3.0× / stay at 7.6× (base 1.0×) | $12.92 / $14.12 / $19.66 |
| Value of one point of marketing % (2028+) | ≈ $1.80 per share |
| No tax credit on 2026–27 losses | ≈ −$0.34 per share |
| Scenario average: equal weights / 25-50-25 bear-base-bull | $13.92 / $13.37 |
| Discounting aligned to 17 Nov 2026 valuation date (approx.) | ≈ $12.9 |
| Implied perpetual growth inside the 16.09× exit multiple | ≈ 11% |
| Gordon terminal value ÷ 2030 EBITDA | 5.0× |
| PV of terminal value ÷ equity value | 98% (133% of equity before cash) |
