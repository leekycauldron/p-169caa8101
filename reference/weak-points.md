# Weak points, agreed defences and open items

These are the places a grader is most likely to push. Every member should give the same answer. Each defence is
conclusion-first and admits the limitation (the rubric's top band rewards honest acknowledgement). Numbers come from
`reference/model_replica.py`, which reproduces the workbook's prices exactly.

The team has not reviewed these defences yet. They are proposals written from the files.

## A. Valuation mechanics

### W1. The terminal value is 98% of equity value
- Fact: PV of FCFE is −668.7; PV of terminal value is 2,702.6; equity is 2,746.1. Lecture 6 slide 32 says above 80%
  means the exit assumptions carry the valuation and you should say so.
- Defence: "Yes, effectively all of the value is in the terminal value, because the five forecast years are a net cash
  drain: two loss years, heavy capital spending and debt repayment. That is the thesis, not a flaw: shareholders are
  paying today for cash flows that only arrive after 2030. It is also why we stress-tested the terminal assumptions
  and still stay below the market price."

### W2. The two terminal values disagree by 3.3×, and the SELL depends on the averaging
- Fact: PV Gordon 1,259.4 vs PV exit 4,145.8. Gordon only → $5.56. Exit only → $17.87, almost exactly the market
  price. The 16.09× exit multiple implies roughly 11% growth forever at our cost of equity; the Gordon value implies
  an exit of 5.0× EBITDA. Lecture 7 slide 28: if the exit multiple implies 6% forever, something is wrong.
- Defence: "The gap is the finding. Today's price is what you get if HIMS still trades on today's peer multiple in
  2030. But a 16× multiple at our discount rate needs about 11% growth forever, which no company can sustain, and by
  2030 we have growth already down to 10.7% and falling. So the exit value is a ceiling, the Gordon value is a floor,
  and we weight them equally. A buyer at $17.55 is betting on the ceiling."
- If pushed on "why 50/50?": "It is a judgement. Any weight on the Gordon value above about 3% gives a price below
  the market; we would need to put essentially all the weight on the exit multiple to get a HOLD."
  (Check: exit-only $17.87 vs price $17.55.)

### W3. The exit multiple is market cap ÷ EBITDA, which mixes an equity value with a pre-interest metric
- Fact: Lecture 7 slide 9 names "price/EBITDA" as the classic mismatch. `Comps`!P17, labelled "Equity/EBITDA".
- Defence: "Correct, it is not a textbook multiple. We needed an equity terminal value because the model is FCFE, and
  the template calls for an equity-to-EBITDA exit multiple. The cleaner route is peer EV/EBITDA of 12.62× less
  terminal debt of 1.0× EBITDA, about 11.6× of equity. That gives $9.26 instead of $11.72, so our shortcut is
  generous to HIMS and the SELL gets stronger."
- Second inconsistency to know: the peer multiple is built on adjusted EBITDA (adds back stock-based compensation
  and one-offs) but is applied to the model's unadjusted EBITDA. Model EBITDA is lower than adjusted EBITDA, so this
  also understates the exit value. Say "conservative, and we would align the definitions in a next version."

### W4. Beta of 2.50 and a 16.1% cost of equity look high
- Fact: inputs are hard-coded with no source in the workbook. Lecture 9 slide 27 lists internet software at 1.69 and
  says the regression beta should be in the industry's neighbourhood. A Bloomberg-style adjusted beta would be 2.00.
- Sensitivity: beta 2.0 → $13.31; 1.69 → $14.56; 1.5 → $15.45. Break-even with the market price: beta ≈ 1.14 (cost of
  equity 10.1%).
- Defence (first clause only if the source is confirmed): "2.50 is HIMS's own observed beta; the stock swings about two and a half times as much as the market
  (52-week range $13.74 to $40.99). Even at the industry beta of 1.69 we get $14.56, still 17% below the price. The
  recommendation only flips below a beta of about 1.1, which would mean HIMS is barely riskier than the market."
- OPEN: someone must state the source and method (provider, 5-year monthly vs S&P 500?) in one sentence.

### W5. Market risk premium 4.41% and risk-free 5.10%
- Fact: lecture rule of thumb is 4.5%, practitioner surveys 5.2–5.5% (L6 s40, L9 s9). The lecture uses the 30-year
  yield (US ≈ 4.9% in late August 2026); our sheet note says 10-year.
- Defence: "4.41% is at the conservative end of the range the course gave. A higher premium only lowers our target:
  5.5% gives $10.21. So this choice works against our SELL, not for it."
- OPEN: source and date for 4.41% and 5.10%, and whether 5.10% is a 10-year or 30-year US Treasury yield.

### W6. Discount timing
- Fact: valuation date is 17 November 2026 but 2026 FCFE is discounted a full year and 2030 five full years. Most of
  2026 has already happened. An internal note on the revenue sheet (C77) flags this.
- Defence: "We used the template's year-end convention. Aligning to the valuation date discounts everything about ten
  months less and lifts the target to roughly $12.9. It does not change the recommendation."

### W7. FCFE is negative mainly because we assume HIMS repays debt
- Fact: unlevered FCF is positive from 2028 (104, 122, 110). Net borrowing is −50, −187, −451 because debt/EBITDA is
  forced from 7.6× to 1.0× by 2030. Sensitivity: target 2.0× → $12.92; 3.0× → $14.12; no deleveraging (7.6×) → $19.66.
- Defence: "Debt went from $9.5 million to $1.22 billion in one year, 7.6 times EBITDA, while the business is back to
  operating losses. We assume it returns to a normal 1× by 2030, which uses cash that would otherwise go to
  shareholders. If HIMS could keep 7.6× leverage forever the stock would be worth more than today's price, but we do
  not think lenders or convertible holders allow that for a company with negative EBITDA."
- Limitation to admit: 1.0× is a judgement; most of the debt is convertible notes that might convert to shares
  (dilution) instead of being repaid in cash. The model does not handle conversion.
- Also know: lecture 6 slide 44 says FCFE suits stable leverage and FCFF suits changing leverage. HIMS's leverage is
  changing. Answer: "The course asks for FCFE; we handled the changing leverage explicitly through net borrowing."

### W8. Terminal FCFE leaves out capital spending
- Fact: terminal-year FCFE drops both D&A and CAPEX (assumes CAPEX = D&A in steady state). In 2030 CAPEX is 340 and
  D&A 97, a gap of 243. Including the gap would cut the Gordon value by about two thirds.
- Defence: "In perpetuity a company growing 2.5% cannot keep spending three and a half times its depreciation, so we
  normalise CAPEX to D&A. That is the generous assumption; if anything it overstates our terminal value."
- Related: CAPEX % rises to 5.9% by 2030 only because the rolling average keeps 2025's 10.3% (a one-off build-out
  year) in the window. Be ready to say the rolling average is mechanical.

### W9. Tax credit on losses
- Fact: 21% is applied to negative EBIT in 2026–27, adding 70.8 and 25.2 of cash. HIMS's historical effective rate is
  erratic (−88% in 2024, −4% in 2025).
- Defence: "We used the US statutory 21% throughout. In loss years that assumes losses offset tax elsewhere or carry
  forward; removing the credit lowers the target by about $0.34, so again it favours HIMS."

### W10. Adding $712M of cash
- Fact: 26% of equity value. Without it: $8.68.
- Defence: "Lecture 6 says FCFE values operating equity and non-operating cash and marketable securities are added.
  We used the Q3 2026 balance of cash and investments."
- Limitation: some of that cash is needed to fund the 2026–27 losses the model already charges to FCFE, so there is
  an argument it is double-counted. If raised, concede and note it would lower the target.

## B. Forecast

### W11. Margins: 2028–30 simply revert to 2025 ratios
- Fact: cost of revenue back to 26.2% from 38.4%, marketing back up to 39.2% from 32.5%. 2027 is a midpoint.
- Defence: "2026 is distorted by lower-margin branded GLP-1 and newly acquired international revenue, so we treat
  2025 as the last clean year and assume a two-year recovery to it. We then give credit for scale: other operating
  costs fall one point a year."
- The hardest follow-up: "Marketing is 32.5% this year. Why push it back up to 39.2%?" Answer: "Our thesis is that HIMS has to keep buying
  demand, so we return to the last full-year level rather than extrapolate nine months in which the revenue mix
  changed. This is the single most important assumption: at 35.9% from 2028 the stock is worth today's price, and at
  33% it is worth $22.78." (The files do not explain why 2026 marketing is lower; the team should agree a factual
  reason, e.g. acquired or branded-GLP-1 revenue needing less marketing, and verify it in the Q3 filing.)
- Other-OpEx efficiency gain is equally sensitive: 0 → $6.76, 2 points a year → $16.67.

### W12. Revenue growth rates are judgement
- Fact: 18/15/12/9% and 40/30/20/15% are typed in. Anchors exist (Q3 US growth 21%; annualised Q3 international run
  rate 38% above the 2026 base; guidance for 2026).
- Defence: "2026 is company guidance. After that we start just below the latest US growth rate and fade it as the base
  grows; we end 11% below management's $6.5 billion target. Growth is not where we disagree with the market. Even with
  30% lower growth the target is $8.63; margins and cash conversion drive the gap."

### W13. Bull case of $25.91 is above the market price
- Defence: "Yes. If adoption, international growth and efficiency all beat our base, the stock is worth more than
  $17.55. Equal-weighting the three cases gives about $13.90, still 21% below the price. The price requires the bull
  case to be the most likely one."
- Know: the debt rule (debt = EBITDA × that year's target multiple) makes bull and bear debt jump around. Bull: repay
  667 in 2027, borrow 1,589 in 2028, repay 346 and 832 after. Bear: repay 549 in 2028. Bull FCFE in 2028 is +1,900,
  mostly new borrowing. If a grader spots it, concede that the rule is mechanical and that scenario prices are
  rougher than the base case.
- The team has not assigned probabilities to scenarios or risks; the guideline asks for a sense of likelihood.

## C. Comparables

### W14. Peers are not close matches and the range is huge
- Fact: Hinge and Omada sell to employers; Teladoc is shrinking; LifeMD is 2% of HIMS's size; no Ro (private). EV/EBITDA
  median rests on four data points and is the midpoint of 5.9× and 19.3×. Ranges: $0.33–$20.12.
- Defence: "There is no listed direct-to-consumer peer at HIMS's scale, so we chose companies that share one feature
  each (telehealth, GLP-1, cash-pay prescriptions) and used medians and quartiles. That is why comps are only a
  cross-check and the DCF sets the target."

### W15. Two of three comps multiples say HIMS is fairly valued
- Fact: median EV/Revenue implies $15.59 and P/S implies $18.45 against $17.55. Only EV/EBITDA ($7.71) shows a clear
  overvaluation.
- Defence: "On sales HIMS is priced like its peers; on profit it is 72% more expensive. That gap is the market
  assuming margins will catch up. Our forecast says they reach only 9.2% by 2030."

### W16. Items in the comps to be able to explain
- "Other claims" of 733.9 in HIMS's EV (`Comps Data`!G8) — OPEN: nobody has documented what this is.
- Debt of 1,367.4 in comps (Q3 2026) vs 1,219.4 in the DCF (FY2025). Different dates.
- No NTM (forward) multiples; lecture 7 slide 44 asks for LTM and NTM. Say "LTM only, to avoid relying on consensus
  estimates we could not verify."
- GoodRx data stops at 30 June 2026, and its 9M 2025 adjusted EBITDA cell is 0 (`Comps Data`!P7). OPEN: confirm the
  GoodRx LTM EBITDA of 253.3 is built correctly.
- LTM adjusted EBITDA of 253.3 is below FY2025's 318.0 because 9M 2026 (187.0) is below 9M 2025 (251.7).

## D. Framing

### W17. 33% downside is a STRONG SELL on the lecture's scale
- Fact: L6 s29 — SELL is 5–20% underperformance, STRONG SELL more than 20%. The project guideline offers only
  BUY / HOLD / SELL.
- Defence: "The project asks for buy, hold or sell. On the lecture's five-point scale our 33% would be a strong sell."

### W18. "If markets are efficient, why is it mispriced?"
- Defence: "We are not using private information. We disagree with one assumption embedded in the price: that
  marketing intensity falls as HIMS scales. The market may be right; our bull case shows what that is worth. We think
  the evidence so far (gross margin down from 82% to 62%, operating income negative again) does not support it."

### W19. Absolute vs relative language
- The guideline says to speak relative to the market and probabilistically. Say "we expect HIMS to underperform",
  not "the stock will fall 33%". $11.72 is an estimate of value today, not a 12-month price forecast.

### W20. What would change our mind
- From the report: sustained lower marketing intensity, improving margins and consistently positive FCFE.
- Quantified: marketing at or below about 36% of revenue from 2028, or a required return near 10%.

## E. Open items only the team can settle
1. Source, date and method for beta 2.50, market risk premium 4.41% and risk-free 5.10% (W4, W5).
2. What "other claims" 733.9 is (W16).
3. GoodRx LTM EBITDA construction (W16).
4. How much of 2026 rest-of-world revenue is acquired (Eucalyptus) vs organic.
5. Which of the roster names on the model cover page are Lydia and Alis.
6. The presentation date and time (window is 30 Nov – 5 Dec 2026). Speakers are settled: see model-walkthrough.md deck table.
7. Whether the team accepts the proposed defences above, especially W2, W3 and W7.
8. Deck housekeeping: footer page numbers are out of order (2, 4, 3, 6 … 12).
9. Internal handoff notes are still visible in the submitted workbook (`Revenue Assumptions`!C77:C78, C89). A grader
   who opens the file can read "Person 4 must align discount timing…".
10. AI-use consistency: `Revenue Assumptions`!C89 says ChatGPT assisted with "source review, revenue assumptions,
    spreadsheet formulas and integration"; the report's AI appendix describes editing, visualisation and data access
    and says the team developed the model and assumptions. Agree one accurate description before Q&A.
