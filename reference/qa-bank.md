# Q&A bank (shared — everyone learns all of it)

Format per item, designed to be parsed into site data:
`### ID | section | level` then **Q**, **A** (say this: conclusion first, about 20–40 words), **More** (one or two
supporting sentences if pushed), **Ref** (where to verify; W# = entry in weak-points.md).
Sections: thesis, history, revenue, opmodel, coe, dcf, comps, sens, risks, concepts.
Levels: core (expect it), followup (if they dig), curveball (attacks a weak point).
Owners: history = Lydia, revenue = Gareth, opmodel = Alexander, coe + dcf = Alis, comps + sens = Bryson; thesis, risks,
concepts = everyone. Answers marked OPEN depend on items in weak-points.md section E.

## Thesis and recommendation

### T1 | thesis | core
**Q:** Give me your pitch in 30 seconds.
**A:** SELL, target $11.72 against $17.55. HIMS is very good at acquiring customers but has to keep paying to hold them. The price assumes margins expand; we see marketing staying near 39% of revenue and an EBITDA margin of only 9% by 2030.
**More:** Shareholder cash flow is negative in four of our five forecast years.
**Ref:** report p.1; key-numbers.md Headline.

### T2 | thesis | core
**Q:** What does the market believe that you do not?
**A:** That marketing intensity falls as HIMS scales. If marketing drops to about 36% of revenue from 2028, our own model gives today's price. We hold it at 39.2%, the last full-year level.
**Ref:** W11; key-numbers.md What-if.

### T3 | thesis | core
**Q:** Revenue grew 49% last quarter. Why sell a company growing that fast?
**A:** Because the growth is not turning into profit. In the same quarter operating income went from plus $11.8 million to a loss of about $66 million, and gross margin has fallen from 82% in 2023 to about 62% this year.
**Ref:** report Investment Thesis; key-numbers.md 2026 YTD.

### T4 | thesis | followup
**Q:** What would make you change the recommendation?
**A:** Evidence that customers stay without being re-bought: marketing sustainably at or below about 36% of revenue, gross margin recovering, and positive free cash flow to equity.
**Ref:** W20.

### T5 | thesis | curveball
**Q:** Your downside is 33%. Isn't that a strong sell?
**A:** On the lecture's five-point scale, yes. The project asks for buy, hold or sell, so we say SELL.
**Ref:** W17; L6 s29.

### T6 | thesis | curveball
**Q:** Markets are efficient. Why would HIMS be mispriced?
**A:** We use only public information and disagree on one assumption, future marketing intensity. The market may be right, and our bull case of $25.91 shows what that is worth. The evidence so far does not support it.
**Ref:** W18; L10 s20–33.

### T7 | thesis | followup
**Q:** Are you saying the stock will fall 33% in the next year?
**A:** No. $11.72 is our estimate of what the equity is worth today. We expect HIMS to underperform the market until margins prove out; we are not forecasting a date.
**Ref:** W19; project guideline advice 3.

### T8 | thesis | followup
**Q:** Would you short it?
**A:** We recommend not owning it. Shorting is a different decision: losses on a short are unlimited, and this stock has ranged from $13.74 to $40.99 in a year.
**Ref:** L2 s7–10.

### T9 | thesis | core
**Q:** What is HIMS's competitive advantage, and why is it not enough?
**A:** Brand, vertical integration and speed in launching new categories. But competitors like Ro, LifeMD and Amazon offer similar treatments, so customers can switch easily and HIMS has to keep marketing to hold them.
**Ref:** report Industry Overview.

## Historical data

### H1 | history | core
**Q:** Summarise the last five years of financials.
**A:** Revenue went from $272 million to $2.35 billion. Operating income turned positive in 2024 and 2025. But gross margin peaked at 82% in 2023 and has fallen since, and 2025 added $1.2 billion of debt.
**Ref:** key-numbers.md Historical.

### H2 | history | core
**Q:** Where did the historical data come from?
**A:** HIMS's 10-K filings for 2021 to 2025, entered by hand into the income statement and balance sheet tabs. 2026 year-to-date figures come from the Q3 2026 earnings release.
**More:** The balance sheet has a check row confirming assets equal liabilities plus equity in every year.
**Ref:** `Revenue Assumptions`!C83:C86; `Balance Sheet`!D53:H53.

### H3 | history | core
**Q:** Why did gross margin fall?
**A:** Mix. Weight-loss products, especially branded GLP-1 drugs, and newly added international revenue carry lower margins than the original hair-loss and sexual-health products.
**Ref:** `Assumptions & Inputs`!O27; report Investment Thesis.

### H4 | history | followup
**Q:** Net income in 2024 was higher than pre-tax income. Why?
**A:** A $54 million income tax benefit. Pre-tax income was $72 million and net income $126 million, so 2024 earnings overstate the underlying profitability.
**Ref:** `Historical Income Statement`!G18:G20.

### H5 | history | core
**Q:** Why did debt jump from $9.5 million to $1.22 billion?
**A:** Mostly a convertible note issue of about $973 million in 2025, plus about $143 million of lease liabilities and about $104 million of acquisition earn-outs that we count as debt.
**Ref:** `Operating Model & Other`!H24:H29.

### H6 | history | followup
**Q:** How do you define net working capital, and why is it negative?
**A:** Inventory plus prepaid assets, minus payables, accrued liabilities and deferred revenue. It is negative because subscribers pay up front and suppliers are paid later, so growth brings cash in.
**Ref:** `Selected Other Financials`!D8:H8.

### H7 | history | followup
**Q:** What happened to capital spending in 2025?
**A:** It rose from $53 million to $243 million, over 10% of revenue, and net PP&E went from $82 million to $312 million. Before 2025 capital spending was 1 to 4% of revenue.
**Ref:** `Selected Other Financials`!D6:H6.

### H8 | history | followup
**Q:** How did you map HIMS's cost lines into the model?
**A:** Marketing is the SG&A row, technology and development is the R&D row, and operations and support plus G&A is other operating expenses. So "SG&A at 39.2%" means marketing.
**Ref:** `Historical Income Statement`!C10:C12.

### H9 | history | curveball
**Q:** Is five years of history enough for a company this young?
**A:** It is all the public history that is comparable, and we do not rely on the early years. Our steady-state ratios come from 2025 because 2021 and 2022 reflect a start-up cost structure.
**Ref:** `Assumptions & Inputs`!O27.

## Revenue forecast

### R1 | revenue | core
**Q:** How did you forecast revenue?
**A:** By geography. 2026 is the midpoint of company guidance, $3.14 billion. After that US growth fades from 18% to 9% and international from 40% to 15%, reaching $5.78 billion in 2030.
**Ref:** `Revenue Assumptions` rows 15–22.

### R2 | revenue | core
**Q:** Why are you below management's $6.5 billion target?
**A:** We end 11% below it. Growth has already come down from 94% in 2022 to 59% in 2025, forecasts of growth tend to be too high, and competition and limits on compounded drugs are real constraints.
**Ref:** L6 s17; report Investment Thesis.

### R3 | revenue | core
**Q:** Why 18% US growth in 2027?
**A:** It is just below the latest quarter's US growth of 21%, and we expect continued deceleration as the base passes $2.5 billion.
**Ref:** `Revenue Assumptions`!C70.

### R4 | revenue | core
**Q:** Why 40% international growth in 2027?
**A:** The third-quarter international run rate, annualised, is already about 38% above our 2026 estimate. So 40% needs little further growth beyond what is already in place.
**Ref:** `Revenue Assumptions`!C71 (233.3 × 4 = 933 vs 675.6).

### R5 | revenue | followup
**Q:** Why split US and international at all?
**A:** They behave differently. The US is large and slowing; international is small, growing several times faster and newly expanded by acquisition. One blended rate would hide that.
**Ref:** model rubric "revenue built from underlying drivers".

### R6 | revenue | followup
**Q:** Is 2026 an actual or a forecast?
**A:** Nine months are actual, $2.25 billion. The fourth quarter is guidance: our full-year figure implies $888 million for Q4, inside the company's $875 to $895 million range.
**Ref:** `Revenue Assumptions`!F56, I95.

### R7 | revenue | curveball
**Q:** Your growth rates are just round numbers you typed in.
**A:** They are judgement anchored to data: guidance for 2026, the latest quarterly growth rates for 2027, then a steady fade. And growth is not what drives our call. Cutting every growth rate by 30% only moves the target from $11.72 to $8.63.
**Ref:** W12.

### R8 | revenue | curveball
**Q:** Why not forecast by product line or by subscribers × revenue per subscriber?
**A:** That would be better. HIMS does not report revenue by treatment category in a way we could tie to the financials, so we used the geographic split it does report.
**More:** Subscriber data supports the story: monthly revenue per subscriber rose from $76 to $92.
**Ref:** deck slide 3.

### R9 | revenue | followup
**Q:** Do you include future acquisitions?
**A:** No. Only businesses HIMS owns today. Acquisitions would add revenue but also cost cash or shares.
**Ref:** `Revenue Assumptions`!C74.

### R10 | revenue | followup
**Q:** What are the bull and bear revenue cases?
**A:** Bull reaches $7.1 billion in 2030, above management's target; bear reaches $4.2 billion. Bull assumes US growth starting at 24% and international at 60%; bear starts at 8% and 15%.
**Ref:** key-numbers.md Scenarios.

## Operating model and FCFE

### O1 | opmodel | core
**Q:** Walk me from revenue to free cash flow to equity.
**A:** Revenue less costs gives EBIT. Take off tax to get NOPAT, add back D&A, subtract capital spending and the increase in working capital: that is free cash flow to the firm. Then subtract after-tax interest and add net borrowing to get FCFE.
**Ref:** L6 s20–23; `DCF - FCFE` rows 19–32.

### O2 | opmodel | core
**Q:** What is FCFE and why use it?
**A:** The cash left for shareholders after suppliers, taxes, investment and lenders. HIMS pays no dividends, so FCFE is the best measure of what shareholders could receive.
**Ref:** L6 s11, s24.

### O3 | opmodel | core
**Q:** Why is FCFE negative in four of five years?
**A:** In 2026 and 2027 the business loses money and is investing heavily. In 2029 and 2030 the business generates cash, but we assume HIMS pays down about $640 million of debt, which uses more than it generates.
**Ref:** key-numbers.md Forecast; W7.

### O4 | opmodel | core
**Q:** How did you forecast costs?
**A:** As percentages of revenue. 2026 uses actual nine-month ratios, 2028 onward returns to 2025 ratios, and 2027 is halfway. Other operating costs then fall one point a year for scale.
**Ref:** `Assumptions & Inputs` rows 25–28, O27.

### O5 | opmodel | core
**Q:** Why does marketing stay at 39.2% of revenue?
**A:** That is the thesis in one number. Competing services are easy to find, so we assume HIMS must keep spending at its last full-year rate to hold and replace subscribers.
**Ref:** W11.

### O6 | opmodel | curveball
**Q:** Marketing is 32.5% of revenue this year. Why do you raise it back to 39.2%?
**A:** We do not extrapolate nine months in which the revenue mix changed. It is our most important assumption: holding marketing at about 36% instead would justify today's price.
**Ref:** W11 (team to agree the factual reason for the 2026 dip).

### O7 | opmodel | followup
**Q:** Why does EBITDA go from −$290 million to +$531 million?
**A:** Cost of revenue recovers from 38% to 26% of revenue as the mix normalises, and other operating costs fall with scale. That more than offsets marketing going back up.
**Ref:** key-numbers.md Forecast.

### O8 | opmodel | followup
**Q:** Why is a 9.2% EBITDA margin in 2030 reasonable when 2025 was 6.8%?
**A:** It is 2025's cost structure plus three points of scale savings in overhead. We give credit for scale but not for lower marketing.
**Ref:** `Assumptions & Inputs`!D36.

### O9 | opmodel | followup
**Q:** How did you forecast capital spending, D&A and working capital?
**A:** Each is a rolling five-year average percentage of revenue. Capital spending runs at 4 to 6% of revenue, D&A about 1.5%, and working capital stays negative at 5 to 6%.
**Ref:** `Assumptions & Inputs` rows 30–32.

### O10 | opmodel | curveball
**Q:** Your capital spending rises to 5.9% of revenue. Isn't 2025 a one-off?
**A:** Partly, yes. The rolling average keeps 2025's 10% in the window, so our capital spending is probably high in the later years. In the terminal value we remove that by setting capital spending equal to depreciation.
**Ref:** W8.

### O11 | opmodel | core
**Q:** How did you forecast debt?
**A:** Debt is 7.6 times EBITDA today. We bring that down in a straight line to 1 times by 2030. While EBITDA is negative we hold debt flat.
**Ref:** `Operating Model & Other`!I29:M29.

### O12 | opmodel | curveball
**Q:** Why 1× debt to EBITDA? What if they just refinance?
**A:** It is a judgement about a sustainable level. If HIMS settles at 3 times instead, our target is $14.12, still below the price. Only keeping today's 7.6 times forever gets above it.
**Ref:** W7.

### O13 | opmodel | curveball
**Q:** Most of the debt is convertible. What if it converts?
**A:** Then cash is preserved but the share count rises, so value per share is diluted. Our model treats it as repaid in cash and does not model conversion; that is a limitation.
**Ref:** W7.

### O14 | opmodel | followup
**Q:** Why a 21% tax rate when HIMS has barely paid tax?
**A:** 21% is the US statutory rate and the right long-run assumption once the company is profitable. The historical rate is distorted by losses and one-off benefits.
**More:** We also apply it to the loss years, which gives a small tax credit worth about $0.34 a share.
**Ref:** W9.

### O15 | opmodel | followup
**Q:** What interest rate do you assume on the debt?
**A:** About 3.1%, the very low historical rate on the convertibles plus three points. The bear case uses about 7%.
**Ref:** `Assumptions & Inputs`!I34, I65.

### O16 | opmodel | curveball
**Q:** Lecture said FCFE suits firms with stable leverage. HIMS's leverage is changing.
**A:** True. The course requires FCFE, so we modelled the leverage change explicitly through net borrowing each year rather than assuming it away.
**Ref:** L6 s44; W7.

### O17 | opmodel | followup
**Q:** Why is a change in working capital adding cash?
**A:** HIMS's working capital is negative and grows with revenue: subscribers prepay and suppliers are paid later. Each year of growth releases cash, between $2 million and $69 million in our forecast.
**Ref:** `DCF - FCFE`!J27:N27.

## Cost of equity

### C1 | coe | core
**Q:** What discount rate did you use and how did you get it?
**A:** 16.13%, from the CAPM: a 5.10% risk-free rate plus a beta of 2.50 times a 4.41% market risk premium.
**Ref:** `WACC & Cost of Equity Build Up`!K5:K10.

### C2 | coe | core
**Q:** Why the cost of equity and not WACC?
**A:** FCFE is cash that belongs to shareholders only, so it is discounted at the return shareholders require. WACC is for cash flows to both lenders and shareholders.
**Ref:** L6 s39, s41–44.

### C3 | coe | core
**Q:** Where does the beta of 2.50 come from?
**A:** OPEN — state provider, window and index. Conceptually it is the slope of HIMS's excess returns regressed on the market's: HIMS moves about two and a half times as much as the market.
**Ref:** W4; L9 s24–27.

### C4 | coe | curveball
**Q:** 2.5 is far above the industry beta. Isn't your discount rate too high?
**A:** It is high, and it matters. But at the industry beta of 1.69 the target is $14.56, still 17% below the price. The call only flips below a beta of about 1.1.
**Ref:** W4.

### C5 | coe | followup
**Q:** Why a 4.41% market risk premium?
**A:** OPEN — state source. It is at the low end of the 4.5 to 5.5% range from the course. A higher premium would lower our target, to $10.21 at 5.5%, so it does not help our case.
**Ref:** W5; L6 s40; L9 s9.

### C6 | coe | followup
**Q:** What is your risk-free rate?
**A:** 5.10%, a long-term US government bond yield at our valuation date. OPEN — confirm 10-year or 30-year. Long-term because equity cash flows are long-dated.
**Ref:** W5; L9 s12.

### C7 | coe | core
**Q:** What does beta measure?
**A:** How much a stock moves with the market: covariance with the market divided by the market's variance. It captures only the risk that cannot be diversified away, which is the only risk investors are paid for.
**Ref:** L9 s5, s34.

### C8 | coe | curveball
**Q:** HIMS has big regulatory risk. Why isn't that in the discount rate?
**A:** Because it is company-specific, and investors can diversify it away. We put it in the cash flows instead, through the bear case.
**Ref:** L8 s33–35; L9 s34.

### C9 | coe | curveball
**Q:** Does the CAPM even work?
**A:** Imperfectly. High-beta stocks have historically earned less than it predicts. It is still the standard tool, and we show the result across a range of rates rather than relying on one number.
**Ref:** L9 s38–40; L10 s3.

### C10 | coe | followup
**Q:** What cost of equity is the market implying?
**A:** Holding our cash flows fixed, about 10%, which is a beta of roughly 1.1.
**Ref:** key-numbers.md What-if.

### C11 | coe | followup
**Q:** There is a WACC of 16.5% in your file. What is it for?
**A:** It is part of the template for a firm-value cross-check. It is not used in the target price.
**Ref:** `WACC & Cost of Equity Build Up`!K20.

## DCF and terminal value

### D1 | dcf | core
**Q:** How do you get from cash flows to $11.72?
**A:** Present value of five years of FCFE is minus $669 million. Add $2.70 billion of terminal value and $712 million of cash to get $2.75 billion of equity. Divide by 234.4 million shares.
**Ref:** `DCF - FCFE`!D62:D67.

### D2 | dcf | core
**Q:** How did you calculate terminal value?
**A:** Two ways, averaged. Gordon growth at 2.5% gives $1.26 billion in present value. An exit multiple of 16.09 times EBITDA, the peer median, gives $4.15 billion.
**Ref:** `DCF - FCFE`!D39:D57.

### D3 | dcf | core
**Q:** Why 2.5% terminal growth?
**A:** A company cannot outgrow the economy forever, and long-run nominal growth is 2 to 4%. The result is not sensitive to it: 0% gives $10.94 and 4% gives $12.29.
**Ref:** L6 s16; L7 s28.

### D4 | dcf | curveball
**Q:** What share of your value is terminal value?
**A:** About 98%. The forecast years are a net cash drain, so essentially all value arrives after 2030. That is the point of the thesis, and it is why we stress the terminal assumptions.
**Ref:** W1; L6 s32.

### D5 | dcf | curveball
**Q:** Your two terminal values differ by more than three times. Which is right?
**A:** Neither alone. The exit multiple assumes HIMS keeps today's peer valuation in 2030, which implies about 11% growth forever. Gordon growth is the floor. Exit-only gives roughly today's price; we think that is the ceiling.
**Ref:** W2.

### D6 | dcf | curveball
**Q:** Why weight them 50/50?
**A:** It is a judgement, and the conclusion does not depend on it. Almost any weight on the Gordon value gives a price below the market.
**Ref:** W2.

### D7 | dcf | curveball
**Q:** Equity value over EBITDA is a mismatched multiple.
**A:** Agreed. Done properly, peer EV/EBITDA of 12.6 times less 1 times debt gives $9.26, lower than our target. Our shortcut favours HIMS.
**Ref:** W3; L7 s9.

### D8 | dcf | followup
**Q:** How is the terminal-year cash flow calculated?
**A:** It is normalised, not just 2030 grown by 2.5%. We drop the one-time debt repayment, let debt grow with EBITDA, and set capital spending equal to depreciation. That gives $362 million.
**Ref:** `DCF - FCFE`!D40.

### D9 | dcf | followup
**Q:** Why do you add cash?
**A:** FCFE values the operating business. Cash and marketable securities are non-operating assets that shareholders also own, so they are added, as in lecture 6.
**Ref:** L6 s33, s36; W10.

### D10 | dcf | curveball
**Q:** You burn cash in 2026 and 2027 and also add the full cash balance. Is that double counting?
**A:** There is some overlap, and removing it would lower our target. Without any cash added the value is $8.68.
**Ref:** W10.

### D11 | dcf | curveball
**Q:** Your valuation date is mid-November 2026 but you discount 2026 a full year.
**A:** That is the template's year-end convention. Aligning to the valuation date raises the target to roughly $12.90. The recommendation is unchanged.
**Ref:** W6.

### D12 | dcf | followup
**Q:** Which share count did you use?
**A:** 234.4 million: 226.0 million Class A plus 8.4 million Class V shares at 30 September 2026. It does not include shares from options or from the convertible notes.
**Ref:** `Comps Data`!T19.

### D13 | dcf | followup
**Q:** Why five forecast years and not ten?
**A:** Five is the template and within the 5 to 10 the project allows. Ten would capture more of the transition, but would add years of assumptions we could not support.
**Ref:** project guideline Step 3.

## Comparables

### M1 | comps | core
**Q:** Who are your comparables and why?
**A:** LifeMD, Teladoc, Hinge Health, Omada Health and GoodRx. Each shares one feature with HIMS: telehealth with pharmacy, GLP-1 programmes, or cash-pay prescriptions. There is no listed direct-to-consumer peer at HIMS's scale.
**Ref:** `Comps`!N8:N12.

### M2 | comps | core
**Q:** What do the comps say?
**A:** On sales HIMS is priced like peers. On profit it trades at 21.7 times EBITDA against a peer median of 12.6, a 72% premium. The market is paying for margin expansion that has not happened yet.
**Ref:** key-numbers.md Comparables; W15.

### M3 | comps | core
**Q:** Why EV/Revenue, EV/EBITDA and price-to-sales?
**A:** Two enterprise multiples, which are not distorted by different debt levels, and one equity multiple. We used price-to-sales instead of P/E because earnings are negative.
**Ref:** L7 s8, s10; `Comps`!D28.

### M4 | comps | core
**Q:** How do you get from an EV multiple to a share price?
**A:** Multiply the peer multiple by HIMS's revenue or EBITDA to get enterprise value, subtract debt and other claims, add cash, and divide by shares.
**Ref:** `Comps`!K23:L27; L6 s34.

### M5 | comps | followup
**Q:** Why median and not average?
**A:** With five peers one outlier dominates an average. Hinge Health trades at 11 times revenue; the others are below 2.
**Ref:** L7 s12.

### M6 | comps | curveball
**Q:** Two of your three multiples say HIMS is fairly valued. Doesn't that contradict your SELL?
**A:** No. Revenue multiples ignore profitability. HIMS earns less profit per dollar of sales than the price assumes, and that shows up in EV/EBITDA and in the DCF.
**Ref:** W15.

### M7 | comps | curveball
**Q:** Your comps range from 33 cents to $32. What use is that?
**A:** Limited, and we say so. The peers differ a lot in growth and profitability, so comps are a cross-check and the DCF sets the target.
**Ref:** W14; L7 s7.

### M8 | comps | followup
**Q:** Why does HIMS deserve, or not deserve, a premium?
**A:** A premium is justified by faster growth or lower risk. HIMS has the growth but also higher risk and falling margins, so some premium is fair but 72% leaves no room for disappointment.
**Ref:** L7 s15–16, s20.

### M9 | comps | followup
**Q:** Why isn't Ro in your peer group?
**A:** Ro is private, so there is no market price to build a multiple from.
**Ref:** report Industry Overview.

### M10 | comps | followup
**Q:** What is LTM and why use it?
**A:** Last twelve months: fiscal 2025 plus nine months of 2026 minus nine months of 2025. It uses the most recent information, matched with the current price.
**Ref:** L7 s9, s43; `Comps Data`!M8.

### M11 | comps | curveball
**Q:** You used adjusted EBITDA. Adjusted for what?
**A:** Company-reported adjusted EBITDA, which mainly adds back stock-based compensation and one-off items. We used the adjusted figure for every company so the comparison is like for like.
**More:** The DCF uses unadjusted EBITDA, which is lower.
**Ref:** W3; `Comps Data`!N2:Q2.

### M12 | comps | curveball
**Q:** Why no forward multiples?
**A:** We used trailing figures we could verify in filings rather than consensus estimates. Forward multiples would be a useful addition.
**Ref:** W16; L7 s44.

### M13 | comps | followup
**Q:** How do comps and the DCF reconcile?
**A:** Our $11.72 sits between the EV/EBITDA median of $7.71 and the revenue-multiple medians of $15.59 and $18.45. The football field shows the DCF sensitivity range entirely below the current price.
**Ref:** `Football Field`.

## Sensitivity and scenarios

### S1 | sens | core
**Q:** How sensitive is your target?
**A:** Across cost of equity plus or minus one point, terminal growth plus or minus one point and the exit multiple plus or minus two turns, the target stays between $10.06 and $13.54. It never reaches the market price.
**Ref:** `DCF - FCFE`!E75:I90.

### S2 | sens | core
**Q:** What happens with 30% lower growth or a 30% higher discount rate?
**A:** Lower growth gives $8.63. A higher discount rate, 21%, gives $9.27. Both together give $6.86. The SELL strengthens in each.
**Ref:** `DCF - FCFE`!E93:F95.

### S3 | sens | core
**Q:** Describe your bull and bear cases.
**A:** Bull: faster adoption and international growth with lower costs, $25.91, 48% upside. Bear: slower growth and higher costs, $4.14, 76% downside.
**Ref:** key-numbers.md Scenarios.

### S4 | sens | curveball
**Q:** Your bull case is above the price. How confident are you in the SELL?
**A:** The risk is real. But the price needs the bull case to be the most likely outcome. Weighting the three cases equally gives about $13.90, still 21% below the market.
**Ref:** W13.

### S5 | sens | followup
**Q:** What probability do you put on each case?
**A:** We did not assign formal probabilities. With base as most likely and bull and bear equally likely, the expected value is about $13 to $14.
**Ref:** W13.

### S6 | sens | followup
**Q:** Which input matters most?
**A:** Long-run operating costs. Each point of marketing as a share of revenue is worth about $1.80 a share. Among the valuation inputs, the cost of equity matters more than terminal growth.
**Ref:** key-numbers.md What-if (37% → $15.59, 35% → $19.19).

### S7 | sens | followup
**Q:** How exactly did you apply "growth 30% lower"?
**A:** We multiplied each year's revenue growth rate by 0.7, so 22.7% becomes 15.9%, and re-ran the whole model. Costs scale with the lower revenue.
**Ref:** `DCF - FCFE`!D12.

### S8 | sens | followup
**Q:** What is a football field chart?
**A:** One bar per valuation method showing its range, next to the current price. It shows whether the methods agree. Ours shows the DCF sensitivity range wholly below $17.55.
**Ref:** L7 s13.

### S9 | sens | curveball
**Q:** Why are your sensitivity ranges so narrow when bull and bear are so wide?
**A:** The tables change only the discount rate and terminal assumptions. The scenarios change the business: growth and every cost line. The business assumptions matter far more than the rate.
**Ref:** key-numbers.md Sensitivities.

## Risks

### K1 | risks | core
**Q:** What is the biggest risk to your SELL?
**A:** That cross-selling works: subscribers buy more treatments and stay without being re-acquired, so marketing falls below 39% of revenue and margins beat our forecast.
**Ref:** report Risks.

### K2 | risks | core
**Q:** What risks would make it worse?
**A:** Tighter rules on compounded medications, more competition raising acquisition costs, and the debt load. Negative cash flow may force HIMS to borrow more or issue shares.
**Ref:** report Risks.

### K3 | risks | followup
**Q:** What should an investor do if the upside risk shows up?
**A:** Reassess. If marketing settles near 36% of revenue the stock is fairly priced and we would move to HOLD.
**Ref:** W20.

### K4 | risks | followup
**Q:** Why no macro risks like a recession?
**A:** They hit every company and are already in the discount rate through beta. The risks worth discussing are the ones specific to HIMS.
**Ref:** project guideline Risks; L8 s33.

### K5 | risks | followup
**Q:** How does the Eucalyptus acquisition affect your view?
**A:** It drives the international growth in our forecast. It also adds integration cost and regulatory complexity, and it contributed to the higher debt and earn-out liabilities.
**Ref:** report Risks.

## Course concepts (quick checks)

### X1 | concepts | core
**Q:** Difference between FCFF and FCFE?
**A:** FCFF is cash available to all investors, lenders and shareholders. FCFE is what is left for shareholders after interest and net debt repayments.
**Ref:** L6 s20–21.

### X2 | concepts | core
**Q:** Why value on cash flow rather than earnings or EBITDA?
**A:** Earnings and EBITDA ignore capital spending, working capital, taxes and debt service, and are easier to manage. Cash is what investors actually receive.
**Ref:** L6 s14, s18–19.

### X3 | concepts | core
**Q:** State the Gordon growth formula.
**A:** Value equals next year's cash flow divided by the discount rate minus the growth rate.
**Ref:** L6 s7.

### X4 | concepts | core
**Q:** Difference between enterprise value and equity value?
**A:** Enterprise value is the whole business: equity plus debt minus cash. Equity value is the shareholders' part.
**Ref:** L6 s34, s42.

### X5 | concepts | followup
**Q:** What assumption hides inside a multiple?
**A:** That the company and its peers have the same risk and growth, the same r minus g.
**Ref:** L7 s15–16.

### X6 | concepts | followup
**Q:** What is the sustainable growth rate and why didn't you use it?
**A:** Retention ratio times return on equity. HIMS pays no dividend and has negative earnings this year, so it is not meaningful here.
**Ref:** L7 s24.

### X7 | concepts | followup
**Q:** What is alpha?
**A:** Expected return minus the return CAPM requires for the stock's beta. A SELL says we expect negative alpha.
**Ref:** L9 s16–18.

### X8 | concepts | followup
**Q:** What is a reverse DCF and what does yours say?
**A:** Asking what assumptions the current price requires. For HIMS: marketing near 36% of revenue from 2028, or a required return near 10%, or keeping a 16 times multiple in 2030.
**Ref:** L6 s32; key-numbers.md What-if.

### X9 | concepts | followup
**Q:** Which form of market efficiency does your recommendation challenge?
**A:** Semi-strong: we use only public information and still conclude the price is too high.
**Ref:** L10 s22–23.

### X10 | concepts | followup
**Q:** How did you use AI, and where was it wrong?
**A:** For editing, chart formatting, source review and spreadsheet formulas. It suggested discounting FCFE at WACC, which is wrong; FCFE is discounted at the cost of equity. We built the model and chose the assumptions ourselves.
**Ref:** report AI-Use Appendix.
