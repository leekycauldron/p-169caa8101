# Lecture map — which course concepts our pitch rests on

Slide numbers are PDF page numbers of the files in `lectures/` (text in `reference/raw/Lecture<N>_2026*.txt`; print
slides with `python reference/slides.py reference/raw/Lecture6_2026_filled.txt 20 25`). Content below is paraphrased;
do not paste lecture slides into the public site.

## Relevance ranking
| Lecture | Topic | Relevance | Why |
|---|---|---|---|
| 6 | DDM, DCF, FCFF/FCFE, terminal value checks, non-operating assets, recommendation scale | Core | The whole valuation method |
| 7 | Multiples, comps table, football field, growth, terminal value, forecasting ratios, project tips | Core | Comps, exit multiple, how the forecast is built |
| 9 | CAPM, beta estimation, SML, alpha | Core | Cost of equity |
| 8 | Risk and return, diversification, systematic vs firm-specific risk | Supporting | Why only beta is priced; why company risks are not in the discount rate |
| 10 | Multi-factor models, market efficiency | Supporting | "If markets are efficient, why is HIMS mispriced?" |
| 1 | Present value, government bond yields | Background | Risk-free rate, discounting |
| 3 | Credit ratings, default spreads | Background | Only the unused WACC sheet (synthetic rating → cost of debt) |
| 2 | Short selling, arbitrage | Background | What acting on a SELL means; unlimited loss on a short |
| 4, 5 | Forwards, options | Not relevant | No derivatives in the pitch |

## Lecture 6 — stock valuation (core)
| Slide | Concept (plain English) | Where it shows up in our work |
|---|---|---|
| 3 | A stock is worth the present value of the cash it will pay; valuation is all about assumptions | Framing for every answer |
| 6–7 | Dividend discount model; Gordon growth P = D1/(r − g) | Gordon terminal value uses the same formula on FCFE |
| 9–10 | Two-stage model: forecast explicit years, then a terminal value; most value sits in the terminal value when r − g is small | Our 5 explicit years + terminal value |
| 11 | DDM fails for firms that pay no dividends → use free cash flow | HIMS pays no dividend, so FCFE |
| 15–16 | Price is very sensitive to r and g; keep perpetual g at or below long-run nominal GDP growth (2–4%) | g = 2.5%; sensitivity tables |
| 17 | Analysts systematically over-forecast growth | Supports forecasting below management's $6.5B |
| 18–19 | EBITDA and earnings are not cash (Netflix example); find where cash goes that the income statement hides | CAPEX 10.3% of revenue in 2025; FCFE negative while EBITDA positive |
| 20 | FCFF = EBIT − taxes + depreciation − CAPEX − increase in NWC | `DCF - FCFE` rows 23–29 |
| 21, 23 | FCFE = FCFF − interest × (1 − tax) + net borrowing | `DCF - FCFE` rows 30–32 |
| 24 | FCFE = what shareholders could be paid after suppliers, taxes, investment and lenders | One-line definition for Q&A |
| 25 | Three steps: PV of explicit FCFE, PV of the perpetuity, sum | Rows 33–34, 39–44, 62–65 |
| 29 | Rating scale: HOLD ±5%; SELL = underperform by 5–20%; STRONG SELL = more than 20% | Our 33.2% downside sits in the STRONG SELL band |
| 30 | Sell ratings are rare (5%); the project is graded on the reasoning, not the label | Context for a SELL |
| 32 | Five professional checks: terminal value share (50–75% typical, above 80% say so); implied exit multiple; 5×5 sensitivity grid (recommendation must not flip); football field; reverse DCF | See weak-points.md W1, W2 and the reverse-DCF numbers |
| 33, 36 | FCFE values equity from operations; add cash and marketable securities | +712.2 cash and investments |
| 39 | FCFE is discounted at the cost of equity r_E | 16.125% |
| 40 | Rule of thumb r_E = 30-year government yield + beta × 4.5%; practitioner premiums 5.2–5.5% | Our 5.10% + 2.50 × 4.41% |
| 41–42 | FCFF is discounted at WACC to get EV; E = EV − D + cash | The unused FCFF sheet; the comps EV-to-equity bridge |
| 44 | Stable leverage → FCFE; changing debt policy → FCFF. The course says use FCFE, not WACC | Why FCFE even though HIMS's leverage is changing (course requirement) |

## Lecture 7 — multiples, growth, terminal value (core)
| Slide | Concept | Where it shows up |
|---|---|---|
| 3, 5–6 | Multiples = law of one price: price similar assets at the same price per unit | Comps logic |
| 7 | Pros: quick, market-based. Cons: no true peers, assumes peers are fairly priced, ignores a lot → complement to a DCF | Why comps are a cross-check only |
| 8 | Equity multiples vs EV multiples; EV multiples are robust to different capital structures | EV/Revenue, EV/EBITDA vs P/S |
| 9 | Top and bottom must match: EV with pre-interest metrics, equity value with after-interest metrics. "Price/EBITDA" makes a levered firm look cheap. Match trailing with trailing | Our exit multiple is market cap ÷ EBITDA — see weak-points.md W3 |
| 10 | Price-to-sales is especially useful when earnings are negative | Why P/S replaced P/E |
| 11 | Peers should match on growth, risk and capital structure; aggregate with average or median | Peer rationale column |
| 12 | Build steps: 5–10 names, LTM and NTM, normalise (comparing adjusted to unadjusted is the classic error), mean/median/high/low, apply a range | We have 5 names, LTM only, median + percentiles |
| 13 | Football field: each method gives a range; the 52-week range is only a reference | `Football Field` sheet, deck slide 7 |
| 15–17 | A multiple hides an assumption that the firm and its peers have the same r − g; multiples differ across industries because of growth, risk and CAPEX | Why a premium can be justified and when it is not |
| 20 | A premium to peers means the analyst expects faster growth or lower risk | The 72.2% EV/EBITDA premium |
| 22–23 | r and g are the key assumptions; three ways to estimate growth (history, analyst/own forecast, financial statements) | Revenue forecast method |
| 24–26 | Sustainable growth g = retention ratio × ROE | Not used (no dividends, negative earnings) — know why |
| 28 | Terminal value: perpetual growth at about GDP (2–3%) or an exit multiple; check the growth the multiple implies (6% forever = something is wrong; 2% = methods agree) | Our two terminal values disagree — weak-points.md W2 |
| 32–37 | NPVGO: price = value of assets in place + value of growth opportunities; high multiples need high growth or low risk | Language for "the market is paying for growth that is not yet proven" |
| 41–42 | Forecast revenue growth; set everything else as a ratio of revenue at its historical average unless there is a reason to move it, and write the reason down | `Assumptions & Inputs` design |
| 43 | Use the most recent information; LTM = last four quarters | LTM revenue and EBITDA in comps |
| 44 | Project checklist: 5–8 named comps with a reason each, LTM and NTM, one EV and one equity multiple, median and range, football field, why the firm deserves its multiple; negative FCF — why, and is it fixable? | We meet all except NTM multiples |

## Lecture 9 — CAPM (core)
| Slide | Concept | Where it shows up |
|---|---|---|
| 5 | Beta = Cov(R_i, R_M) / Var(R_M): risk relative to the market | Beta 2.50 |
| 6 | Beta amplifies market moves; industry betas range from 0.24 (utilities) to 1.52 (semiconductors) | 2.50 is far above typical industry betas |
| 7 | CAPM: E(R_i) = R_F + beta × (E(R_M) − R_F) | Cost of equity formula |
| 9 | Practitioner inputs: 10- or 30-year government yield; premium about 5–5.5%; beta from a data provider | Benchmarks for our inputs |
| 12 | Use a long-term risk-free rate for firm valuation | 5.10% |
| 13–18 | Alpha and the security market line: below the line = overpriced = sell | A SELL says expected return is below the CAPM-required return |
| 24, 26 | Beta is the slope of a regression of stock excess returns on market excess returns, 50+ periods | How a beta of 2.50 would be estimated |
| 27 | Providers use 5 years of monthly returns vs the S&P 500; different windows give different betas; Bloomberg adjusted beta = 2/3 × raw + 1/3; sanity-check against the industry beta (internet software 1.69) | Adjusted beta from 2.50 would be 2.00 → $13.31 |
| 32 | Choices: horizon (5 years), frequency (monthly), market index, risk-free proxy | Beta estimation details |
| 34 | Total risk = market risk + firm-specific risk; only market risk earns a premium | Why company-specific risks are in the cash flows and scenarios, not the discount rate |
| 35, 38, 40 | CAPM assumptions are strong and the empirical fit is weak (high-beta stocks earn less than predicted), yet it is the standard | Honest answer to "is CAPM right for a beta of 2.5?" |

## Lecture 8 — risk and return (supporting)
| Slide | Concept | Use |
|---|---|---|
| 5 | Discount rate = time value of money + risk premium | Why the rate is above the risk-free rate |
| 33–35 | Firm-specific risk diversifies away; market risk does not | Regulatory or competitive risk at HIMS is diversifiable → modelled in cash flows |

## Lecture 10 — factor models and market efficiency (supporting)
| Slide | Concept | Use |
|---|---|---|
| 3 | The empirical SML is nearly flat: high-beta stocks have earned less than CAPM predicts | A 16% required return on a 2.5-beta stock may overstate what investors actually demand (cuts against us) |
| 4, 8 | Multi-factor models can also estimate the cost of capital | Alternative to CAPM if asked |
| 20, 22 | Efficient market hypothesis; weak, semi-strong, strong forms | "Why would the market be wrong?" |
| 32–33 | The market price is the best single guess; some inefficiency must exist to reward research (Grossman–Stiglitz) | Our claim uses public information, so it is a claim against semi-strong efficiency; frame it as a difference in assumptions about margins, stated with humility |

## Lectures 1–3 (background)
- L1 s23–28: price = PV of cash flows; government bonds are the risk-free benchmark; yields differ by maturity.
- L2 s7–10: short selling = borrow, sell, buy back later; the loss is unlimited if the price rises. A SELL for an owner
  means reduce or exit; shorting a volatile, high-beta stock is a separate and riskier decision.
- L3 s28–38: lower credit rating → higher default probability → higher credit spread; yield ≈ risk-free + spread. This
  is the logic of the synthetic rating on the WACC sheet (not used in the price).

## Project guideline requirements (project-resources/RSM332 Valuation Project Fall 2026.pdf)
- Presentation: online (Zoom), 7 minutes maximum (cut off at 7), every member must speak, maximum 10 slides.
- Q&A: 7 minutes. Any member can be asked about any part; every member gets at least one direct question.
  Answer format the rubric rewards: conclusion first, support in a sentence or two. Long or evasive answers are penalised.
  If you do not know, say so and move on. Honest acknowledgement of limitations is in the top band.
- Grade weights (presentation = 10% of course): message 40%, presentation skills 30% (unscripted, natural delivery),
  group Q&A 15% (answers distributed across members), individual Q&A 15% (defend parts you did not build).
- Things the guideline says to do that graders may probe: think and speak relatively ("underperform the market by"),
  and probabilistically; risks should be company-specific with a sense of likelihood; say what investors should do if a
  risk materialises; sensitivity of 30% lower growth and 30% higher discount rate.
- AI rule 3: any member may be asked where a number came from, why it is reasonable, and how the conclusion changes
  if it were different.
- Sample reports from past years: `reference/raw/RSM332 Valuation Project Sample Reports.txt` (857 KB; grep, do not read whole).
