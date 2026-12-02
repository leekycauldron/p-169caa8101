# Q&A bank (shared — everyone learns all of it)

Format per item, designed to be parsed into site data:
`### ID | section | level` then **Q**, **A** (say this: conclusion first, then the concrete reason with a number, in
plain words, about 30–55 words), **More** (one or two supporting sentences if pushed), **Ref** (where to verify;
W# = entry in weak-points.md).
Sections: thesis, history, revenue, opmodel, coe, dcf, comps, sens, risks, concepts.
Levels: core (expect it), followup (if they dig), curveball (attacks a weak point).
Owners: history = Lydia, revenue = Gareth, opmodel = Alexander, coe + dcf = Alis, comps + sens = Bryson; thesis, risks,
concepts = everyone. Answers marked OPEN depend on items in weak-points.md section E.

## Thesis and recommendation

### T1 | thesis | core
**Q:** Give me your pitch in 30 seconds.
**A:** SELL. We value HIMS at $11.72 a share and it trades at $17.55, about a third too expensive. HIMS wins customers fast but has to keep paying to keep them: marketing has taken 39 to 52 cents of every sales dollar in every full year. The price assumes that falls. We do not see the evidence, so profit stays thin.
**More:** In our forecast the profit margin only reaches 9% by 2030, and the cash left for shareholders is negative in four of five years.
**Ref:** report p.1; key-numbers.md Headline.

### T2 | thesis | core
**Q:** What does the market believe that you do not?
**A:** That HIMS can spend less on marketing as it gets bigger. That one number explains the whole gap: in our own model, lowering marketing from 39.2% to about 36% of sales from 2028 gives exactly today's $17.55. We keep 39.2% because it is the lowest full year in our five years of data.
**Ref:** W11; key-numbers.md What-if.

### T3 | thesis | core
**Q:** Revenue grew 49% last quarter. Why sell a company growing that fast?
**A:** Because the extra sales are not turning into profit. In that same quarter operating income went from a profit of $11.8 million to a loss of about $66 million. And of each sales dollar, HIMS kept 82 cents after product costs in 2023 but only about 62 cents this year.
**More:** Growth that costs more than it earns does not create value for shareholders.
**Ref:** report Investment Thesis; key-numbers.md 2026 YTD.

### T4 | thesis | followup
**Q:** What would make you change the recommendation?
**A:** Three things we could see in the reported numbers: marketing at or below about 36% of sales for a full year, gross margin back above 2025's 74%, and positive cash flow to shareholders. At 36% marketing our own model says the stock is fairly priced, and we would move to HOLD.
**Ref:** W20.

### T5 | thesis | curveball
**Q:** Your downside is 33%. Isn't that a strong sell?
**A:** On the lecture's five-point scale, yes: SELL is 5 to 20% below the market and STRONG SELL is more than 20%. The project only offers buy, hold or sell, so we say SELL.
**Ref:** W17; L6 s29.

### T6 | thesis | curveball
**Q:** Markets are efficient. Why would HIMS be mispriced?
**A:** We are not claiming the market missed information. We are making a different bet on one number, future marketing spend. If the market is right the stock is worth up to our bull case, $25.91. But the evidence so far points our way: sales have grown every year while the gross margin has fallen from 82% to 62%.
**Ref:** W18; L10 s20–33.

### T7 | thesis | followup
**Q:** Are you saying the stock will fall 33% in the next year?
**A:** No. $11.72 is what we think the shares are worth today, not a forecast of the price on a date. We expect HIMS to do worse than the market until its margins prove the optimists right.
**Ref:** W19; project guideline advice 3.

### T8 | thesis | followup
**Q:** Would you short it?
**A:** No, we recommend not owning it. Shorting means borrowing shares to sell them, and the loss is unlimited if the price rises. This stock has moved between $13.74 and $40.99 in one year, so a short could lose a lot before we are proved right.
**Ref:** L2 s7–10.

### T9 | thesis | core
**Q:** What is HIMS's competitive advantage, and why is it not enough?
**A:** A strong brand, control of its own supply chain, and speed: weight loss reached $100 million of sales in nine months. But Ro, LifeMD and Amazon sell similar treatments, so customers can switch with a few clicks. That is why marketing is still 39% of sales after five years of growth.
**Ref:** report Industry Overview; deck slide 3.

## Historical data

### H1 | history | core
**Q:** Summarise the last five years of financials.
**A:** Sales grew 8.6 times, from $272 million to $2.35 billion, and the company turned an operating profit in 2024 and 2025. But three things got worse: gross margin fell from 82% to 74%, debt went from under $10 million to $1.2 billion, and in 2026 it is losing money again.
**Ref:** key-numbers.md Historical.

### H2 | history | core
**Q:** Where did the historical data come from?
**A:** HIMS's own annual reports (10-Ks) for 2021 to 2025, typed into the income statement and balance sheet tabs. The 2026 figures so far come from the third-quarter earnings release.
**More:** The balance sheet has a check row confirming that what the company owns equals what it owes plus shareholders' equity in every year.
**Ref:** `Revenue Assumptions`!C83:C86; `Balance Sheet`!D53:H53.

### H3 | history | core
**Q:** Why did gross margin fall?
**A:** The mix of what HIMS sells changed. Weight-loss drugs, especially branded ones, and the newly added international business earn less per sale than the original hair-loss and sexual-health products, and those are the parts that grew. International sales alone go from $134 million to about $676 million in 2026.
**More:** Gross margin: 82% in 2023, 74% in 2025, about 62% in the first nine months of 2026.
**Ref:** `Assumptions & Inputs`!O27; report Investment Thesis.

### H4 | history | followup
**Q:** Net income in 2024 was higher than pre-tax income. Why?
**A:** A one-off tax benefit of $54 million. Profit before tax was $72 million and after tax $126 million, so 2024's bottom line flatters the business. That is why we judge profitability on operating income, which was $62 million.
**Ref:** `Historical Income Statement`!G18:G20.

### H5 | history | core
**Q:** Why did debt jump from $9.5 million to $1.22 billion?
**A:** HIMS borrowed for the first time in 2025: about $973 million of convertible notes, which are loans the lender can swap for shares. We also count $143 million of leases and $104 million still owed to the sellers of companies it bought.
**More:** That total is 7.6 times 2025 EBITDA of $160 million.
**Ref:** `Operating Model & Other`!H24:H29.

### H6 | history | followup
**Q:** How do you define net working capital, and why is it negative?
**A:** Inventory and prepaid costs, minus what HIMS owes suppliers and the prepayments it holds from customers. It is negative, $159 million in 2025, because subscribers pay before delivery and suppliers are paid after. So growth brings cash in rather than tying it up.
**Ref:** `Selected Other Financials`!D8:H8.

### H7 | history | followup
**Q:** What happened to capital spending in 2025?
**A:** It jumped from $53 million to $243 million, over 10% of sales, as HIMS built out facilities. In every earlier year it was between 1% and 4% of sales. It is why 2025 showed a profit but the business itself used cash.
**Ref:** `Selected Other Financials`!D6:H6.

### H8 | history | followup
**Q:** How did you map HIMS's cost lines into the model?
**A:** The template has fixed row names, so marketing sits in the row called SG&A, technology and development in the row called R&D, and operations, support and admin in other operating expenses. When our files say SG&A is 39.2% of sales, that means marketing.
**Ref:** `Historical Income Statement`!C10:C12.

### H9 | history | curveball
**Q:** Is five years of history enough for a company this young?
**A:** It is all the comparable history there is, and we do not lean on the early years. In 2021 total costs were well above sales because the company was still being built. Our long-run cost percentages come from 2025, the most recent full year.
**Ref:** `Assumptions & Inputs`!O27.

## Revenue forecast

### R1 | revenue | core
**Q:** How did you forecast revenue?
**A:** In two pieces, the US and the rest of the world, because they grow at very different speeds. 2026 is the company's own guidance, $3.14 billion. After that US growth fades from 18% to 9% a year and international from 40% to 15%, which gives $5.78 billion in 2030.
**Ref:** `Revenue Assumptions` rows 15–22.

### R2 | revenue | core
**Q:** Why are you below management's $6.5 billion target?
**A:** Hitting $6.5 billion needs about 20% growth every year for four years. HIMS's growth has already dropped from 94% in 2022 to 34% this year, and fast growers rarely hold their pace. We average 16.5% a year and end 11% below the target.
**More:** A study shown in lecture: for the companies expected to grow fastest, analysts forecast about 22% a year for five years and the companies delivered about 10%.
**Ref:** L6 s17; report Investment Thesis.

### R3 | revenue | core
**Q:** Why 18% US growth in 2027?
**A:** US sales grew 21% in the latest quarter, so we start just below that and assume it keeps slowing as the US business passes $2.5 billion a year.
**More:** Be ready for the follow-up: full-year 2026 US growth is only 11%, so 18% assumes the stronger third-quarter pace mostly holds. That is a judgement, and with 30% lower growth our target is $8.63.
**Ref:** `Revenue Assumptions`!C70.

### R4 | revenue | core
**Q:** Why 40% international growth in 2027?
**A:** Because most of it is already there. International sales were $233 million in the third quarter alone. Four quarters at that pace is $933 million, which is 38% above our 2026 figure of $676 million. So 40% needs almost no further growth.
**Ref:** `Revenue Assumptions`!C71 (233.3 × 4 = 933 vs 675.6).

### R5 | revenue | followup
**Q:** Why split US and international at all?
**A:** One blended growth rate would hide two very different businesses. The US is $2.5 billion and growing in the teens. International is under $700 million, was expanded by acquisition, and is growing at 40%.
**Ref:** model rubric "revenue built from underlying drivers".

### R6 | revenue | followup
**Q:** Is 2026 an actual or a forecast?
**A:** Mostly actual. Nine months are reported: $2.25 billion. For the fourth quarter we use management's guidance. Our full-year $3.14 billion implies $888 million for the quarter, inside the company's own range of $875 to $895 million.
**Ref:** `Revenue Assumptions`!F56, I95.

### R7 | revenue | curveball
**Q:** Your growth rates are just round numbers you typed in.
**A:** They are judgements, but each is tied to a reported figure: guidance for 2026, the latest quarter's growth for 2027, then a steady fade. And growth is not what our SELL depends on. Cutting every year's growth by 30% moves the target from $11.72 to $8.63, further below the price.
**Ref:** W12.

### R8 | revenue | curveball
**Q:** Why not forecast by product line or by subscribers × revenue per subscriber?
**A:** That would be the better method. HIMS does not report sales by treatment in a way we could tie back to its financial statements, so we used the split it does report, US and rest of world.
**More:** The subscriber data we do have supports growth: monthly revenue per subscriber rose from $76 to $92 in a year.
**Ref:** deck slide 3.

### R9 | revenue | followup
**Q:** Do you include future acquisitions?
**A:** No, only the businesses HIMS owns today. A future acquisition would add sales, but it would also cost cash or new shares, and we cannot forecast either.
**Ref:** `Revenue Assumptions`!C74.

### R10 | revenue | followup
**Q:** What are the bull and bear revenue cases?
**A:** Bull reaches $7.1 billion in 2030, above management's target, with US growth starting at 24% and international at 60%. Bear reaches $4.2 billion, with the US starting at 8% and international at 15%. Base is $5.78 billion.
**Ref:** key-numbers.md Scenarios.

## Operating model and FCFE

### O1 | opmodel | core
**Q:** Walk me from revenue to free cash flow to equity.
**A:** Sales minus running costs gives operating profit. Take off 21% tax. Add back depreciation, because no cash left the bank for it. Subtract spending on equipment and any extra working capital: that is the cash the business makes. Then subtract interest and debt repaid to get the cash left for shareholders.
**More:** 2028 as an example: profit after tax 199, plus depreciation 69, plus 69 released by working capital, minus equipment 233 = 104. Minus interest 28 and debt repaid 50 = 26.
**Ref:** L6 s20–23; `DCF - FCFE` rows 19–32.

### O2 | opmodel | core
**Q:** What is FCFE and why use it?
**A:** Free cash flow to equity is the cash left for shareholders after running costs, tax, investment and lenders are paid. A share is worth the cash it will pay its owners, and HIMS pays no dividend, so this is the closest measure of what shareholders could actually receive.
**Ref:** L6 s11, s24.

### O3 | opmodel | core
**Q:** Why is FCFE negative in four of five years?
**A:** Two different reasons. In 2026 and 2027 the business itself loses money and keeps investing. From 2028 the business makes over $100 million a year, but we assume HIMS repays about $690 million of debt, which is more than it makes. Only 2028 is positive, at $26 million.
**Ref:** key-numbers.md Forecast; W7.

### O4 | opmodel | core
**Q:** How did you forecast costs?
**A:** Each cost is a percentage of sales. 2026 uses what HIMS has actually reported for nine months. From 2028 we go back to 2025, the last full normal year. 2027 is halfway between. We then let operations and admin costs fall one point a year as fixed costs spread over more sales.
**Ref:** `Assumptions & Inputs` rows 25–28, O27.

### O5 | opmodel | core
**Q:** Why does marketing stay at 39.2% of revenue?
**A:** Because 39.2% is already the best full year in our data: marketing was 50%, 52%, 51% and 46% of sales in the four years before. Rivals sell similar treatments, so customers who leave have to be won again. We see no proof yet that it can go lower and stay there.
**Ref:** W11.

### O6 | opmodel | curveball
**Q:** Marketing is 32.5% of revenue this year. Why do you raise it back to 39.2%?
**A:** Because 32.5% covers nine months in which the sales mix changed, and one partial year is not a trend. It is our most important assumption and we say so: if marketing stayed near 36% from 2028 the stock would be worth today's price.
**More:** The team still has to agree the factual reason for the 2026 dip from the Q3 filing. Until then, do not state one.
**Ref:** W11.

### O7 | opmodel | followup
**Q:** Why does EBITDA go from −$290 million to +$531 million?
**A:** Mostly product costs. They are 38% of sales in 2026 and we assume they return to 2025's 26% by 2028. On $5.8 billion of sales that swing alone is worth about $700 million. Operations and admin also fall with scale, and together they more than offset marketing going back up.
**Ref:** key-numbers.md Forecast.

### O8 | opmodel | followup
**Q:** Why is a 9.2% EBITDA margin in 2030 reasonable when 2025 was 6.8%?
**A:** It is 2025's cost structure with one improvement: operations and admin costs fall three points, from 23.8% to 20.8% of sales, as fixed costs spread over more than twice the revenue. We give credit for size, but not for cheaper marketing.
**Ref:** `Assumptions & Inputs`!D36.

### O9 | opmodel | followup
**Q:** How did you forecast capital spending, D&A and working capital?
**A:** Each is a percentage of sales set at the average of the previous five years. That gives equipment spending of 4 to 6% of sales, depreciation of about 1.5%, and working capital staying negative at 5 to 6% of sales.
**Ref:** `Assumptions & Inputs` rows 30–32.

### O10 | opmodel | curveball
**Q:** Your capital spending rises to 5.9% of revenue. Isn't 2025 a one-off?
**A:** Probably, and that makes our forecast years a little harsh. The five-year average keeps 2025's unusual 10% in the calculation, which pulls later years up. We correct for it where it matters most: in the terminal value we set equipment spending equal to depreciation.
**Ref:** W8.

### O11 | opmodel | core
**Q:** How did you forecast debt?
**A:** As a multiple of profit. Debt is 7.6 times EBITDA today. We lower that in equal steps to 1 times by 2030, and debt each year is that multiple times that year's EBITDA. While EBITDA is negative, in 2026 and 2027, we hold debt flat at $1.22 billion.
**Ref:** `Operating Model & Other`!I29:M29.

### O12 | opmodel | curveball
**Q:** Why 1× debt to EBITDA? What if they just refinance?
**A:** 1 times is our judgement of a safe level for a company whose profits swing. The SELL does not depend on it: at 2 times the target is $12.92 and at 3 times $14.12, both below the price. Only keeping today's 7.6 times forever gets above it, at $19.66.
**Ref:** W7.

### O13 | opmodel | curveball
**Q:** Most of the debt is convertible. What if it converts?
**A:** Then HIMS keeps the cash but issues new shares, so each existing share owns a smaller slice of the company. Our model assumes the debt is repaid in cash and does not model conversion. That is a real limitation, and either route costs shareholders.
**Ref:** W7.

### O14 | opmodel | followup
**Q:** Why a 21% tax rate when HIMS has barely paid tax?
**A:** 21% is the US legal rate and the right long-run assumption once a company is steadily profitable. HIMS's past rate is distorted by losses and one-off benefits: in 2024 it received $54 million from tax instead of paying it.
**More:** We also apply 21% in the loss years, which gives a tax credit worth about $0.34 a share. So it slightly favours HIMS.
**Ref:** W9.

### O15 | opmodel | followup
**Q:** What interest rate do you assume on the debt?
**A:** About 3.1%. HIMS paid almost nothing in the past because its convertible notes carry very low interest, so we took that history and added three points. In the bear case we add seven points, about 7%.
**Ref:** `Assumptions & Inputs`!I34, I65.

### O16 | opmodel | curveball
**Q:** Lecture said FCFE suits firms with stable leverage. HIMS's leverage is changing.
**A:** That is right, and the alternative would be to value the whole firm and subtract debt. The course requires FCFE, so we dealt with the changing debt directly: each year's cash flow includes the debt repaid that year instead of assuming debt stays level.
**Ref:** L6 s44; W7.

### O17 | opmodel | followup
**Q:** Why is a change in working capital adding cash?
**A:** HIMS collects from subscribers before it pays suppliers, so it always holds some of their money. As sales grow, that pool grows. Each year of growth therefore releases cash: between $2 million and $69 million a year in our forecast.
**Ref:** `DCF - FCFE`!J27:N27.

## Cost of equity

### C1 | coe | core
**Q:** What discount rate did you use and how did you get it?
**A:** 16.1% a year, from the CAPM formula. Start with 5.10%, what a safe government bond pays. Add 4.41%, the extra return investors want for holding shares, multiplied by 2.5 because HIMS swings about two and a half times as much as the market. 5.10 + 2.5 × 4.41 = 16.1.
**Ref:** `WACC & Cost of Equity Build Up`!K5:K10.

### C2 | coe | core
**Q:** Why the cost of equity and not WACC?
**A:** The rate has to match whose cash it is. Our cash flow is what is left for shareholders after lenders are paid, so we discount it at the return shareholders require. WACC blends lenders' and shareholders' returns and is used for cash that belongs to both.
**Ref:** L6 s39, s41–44.

### C3 | coe | core
**Q:** Where does the beta of 2.50 come from?
**A:** OPEN — state provider, window and index. What it means: beta is measured by comparing HIMS's monthly returns with the market's, usually over five years. 2.5 says that when the market moves 1%, HIMS has moved about 2.5% on average.
**More:** Supporting fact: the share price ranged from $13.74 to $40.99 within one year.
**Ref:** W4; L9 s24–27.

### C4 | coe | curveball
**Q:** 2.5 is far above the industry beta. Isn't your discount rate too high?
**A:** It is high, and it matters, so we tested it. At the internet-software industry beta of 1.69 the target is $14.56, still 17% below the price. The SELL only flips if beta is about 1.1, which would mean HIMS is barely riskier than the average stock.
**Ref:** W4.

### C5 | coe | followup
**Q:** Why a 4.41% market risk premium?
**A:** OPEN — state source. It is at the low end of the 4.5 to 5.5% range the course gave. A higher premium would raise our discount rate and lower the target: at 5.5% it is $10.21. So this choice works against our SELL, not for it.
**Ref:** W5; L6 s40; L9 s9.

### C6 | coe | followup
**Q:** What is your risk-free rate?
**A:** 5.10%, the yield on a long-term US government bond at our valuation date. OPEN — confirm 10-year or 30-year. We use a long-term bond because a share pays out over many years, so it should be compared with a long-term safe investment.
**Ref:** W5; L9 s12.

### C7 | coe | core
**Q:** What does beta measure?
**A:** How much a stock moves when the whole market moves. A beta of 1 moves with the market; 2.5 moves two and a half times as much, up and down. It only counts risk that affects all stocks at once, because that is the only risk investors cannot remove by spreading their money.
**More:** Formula if asked: the covariance of the stock's returns with the market's, divided by the market's variance.
**Ref:** L9 s5–6, s34.

### C8 | coe | curveball
**Q:** HIMS has big regulatory risk. Why isn't that in the discount rate?
**A:** Because it is specific to HIMS. An investor holding many stocks can spread that kind of risk away, so the market does not pay extra for it. We put it where it belongs, in the cash flows: our bear case, with weaker sales and higher costs, gives $4.14.
**Ref:** L8 s33–35; L9 s34.

### C9 | coe | curveball
**Q:** Does the CAPM even work?
**A:** Not perfectly. In the data, very risky stocks have earned less than the formula predicts, which suggests 16% may be on the high side. It is still the standard method. So we do not rest on one number: across 15% to 17% the target stays between $10 and $13.50.
**Ref:** L9 s38–40; L10 s3.

### C10 | coe | followup
**Q:** What cost of equity is the market implying?
**A:** About 10%. Keeping our cash flows and changing only the rate, the value reaches $17.55 at a 10.1% required return. That corresponds to a beta of about 1.1, so the market is pricing HIMS as if it were barely riskier than the average stock.
**Ref:** key-numbers.md What-if.

### C11 | coe | followup
**Q:** There is a WACC of 16.5% in your file. What is it for?
**A:** Nothing in our price. It is part of the template for a second method that values the whole firm, which we did not use. Our target comes only from shareholder cash flow discounted at the 16.1% cost of equity.
**Ref:** `WACC & Cost of Equity Build Up`!K20.

## DCF and terminal value

### D1 | dcf | core
**Q:** How do you get from cash flows to $11.72?
**A:** Four numbers. The shareholder cash for 2026 to 2030 is worth minus $669 million today. Everything after 2030 is worth $2,703 million today. Add $712 million of cash in the bank. That totals $2,746 million; divide by 234.4 million shares and you get $11.72.
**Ref:** `DCF - FCFE`!D62:D67.

### D2 | dcf | core
**Q:** How did you calculate terminal value?
**A:** Two ways, then averaged. One assumes cash grows 2.5% a year forever: worth $1.26 billion today. The other assumes that in 2030 HIMS is valued at 16 times its profit, like similar companies now: worth $4.15 billion today. We use the midpoint, $2.70 billion.
**Ref:** `DCF - FCFE`!D39:D57.

### D3 | dcf | core
**Q:** Why 2.5% terminal growth?
**A:** Forever is a long time: a company growing faster than the economy would eventually be bigger than the economy. Long-run growth including inflation is 2 to 4%, so we picked 2.5%. It barely moves the answer: 0% gives $10.94 and 4% gives $12.29.
**Ref:** L6 s16; L7 s28.

### D4 | dcf | curveball
**Q:** What share of your value is terminal value?
**A:** About 98%, and we say so openly. The five forecast years lose cash overall, so all the value has to come from after 2030. That is the thesis rather than a flaw: buyers today are paying for money that only arrives next decade. It is why we stress-tested the terminal assumptions.
**Ref:** W1; L6 s32.

### D5 | dcf | curveball
**Q:** Your two terminal values differ by more than three times. Which is right?
**A:** Neither alone; they are a ceiling and a floor. The 16 times multiple only makes sense if HIMS grew about 11% a year forever, which no company does. The 2.5% method is the cautious floor. Using only the multiple gives $17.87, almost exactly today's price, so the market is pricing the ceiling.
**Ref:** W2.

### D6 | dcf | curveball
**Q:** Why weight them 50/50?
**A:** It is a judgement, and the conclusion does not depend on it. The growth method alone gives $5.56 and the multiple alone gives $17.87. Any meaningful weight on the growth method puts the value below the price; you would need nearly 100% on the multiple just to reach a HOLD.
**Ref:** W2.

### D7 | dcf | curveball
**Q:** Equity value over EBITDA is a mismatched multiple.
**A:** Agreed: EBITDA belongs to lenders and shareholders, while market cap is only the shareholders' part. The proper version is the peer EV/EBITDA of 12.6 times minus 1 times for debt. That gives $9.26, lower than our $11.72. So our shortcut is generous to HIMS and the SELL gets stronger.
**Ref:** W3; L7 s9.

### D8 | dcf | followup
**Q:** How is the terminal-year cash flow calculated?
**A:** We do not just grow 2030's cash by 2.5%, because 2030 includes a one-off $451 million debt repayment. For a steady year we remove that, let debt grow in line with profit, and set equipment spending equal to depreciation. That gives $362 million.
**Ref:** `DCF - FCFE`!D40.

### D9 | dcf | followup
**Q:** Why do you add cash?
**A:** The forecast values the business, meaning the cash it will generate. Money already in the bank is a separate asset the shareholders also own, so it goes on top: $712 million of cash and investments at the end of September 2026.
**Ref:** L6 s33, s36; W10.

### D10 | dcf | curveball
**Q:** You burn cash in 2026 and 2027 and also add the full cash balance. Is that double counting?
**A:** Partly, yes. Some of that $712 million will pay for the 2026 and 2027 losses we already subtracted. Fixing it would only lower our target: with no cash added at all the value is $8.68. So the overlap favours HIMS.
**Ref:** W10.

### D11 | dcf | curveball
**Q:** Your valuation date is mid-November 2026 but you discount 2026 a full year.
**A:** Correct, we used the template's convention that each year's cash arrives at year end. Lining it up with our actual date shortens every wait by about ten months and raises the target to roughly $12.90. Still well below $17.55.
**Ref:** W6.

### D12 | dcf | followup
**Q:** Which share count did you use?
**A:** 234.4 million: 226.0 million Class A shares plus 8.4 million Class V, as of 30 September 2026. It leaves out shares that could be created from employee options or the convertible notes. Including them would lower the value per share.
**Ref:** `Comps Data`!T19.

### D13 | dcf | followup
**Q:** Why five forecast years and not ten?
**A:** Five is the template and within the 5 to 10 the project allows. Ten would show more of the recovery explicitly, which is why so much of our value sits in the terminal value. But it would add five more years of guesses we could not support with data.
**Ref:** project guideline Step 3.

## Comparables

### M1 | comps | core
**Q:** Who are your comparables and why?
**A:** LifeMD, Teladoc, Hinge Health, Omada Health and GoodRx. No listed company does exactly what HIMS does at its size, and its closest rival, Ro, is private. So each peer shares one feature: online doctor visits with a pharmacy, weight-loss programmes, or prescriptions paid in cash.
**Ref:** `Comps`!N8:N12.

### M2 | comps | core
**Q:** What do the comps say?
**A:** Per dollar of sales HIMS is priced like its peers: 1.4 times against 1.5. Per dollar of profit it costs 72% more: 21.7 times EBITDA against 12.6. Both can only be true if buyers expect HIMS to earn much more profit on each sale in future.
**Ref:** key-numbers.md Comparables; W15.

### M3 | comps | core
**Q:** Why EV/Revenue, EV/EBITDA and price-to-sales?
**A:** The two EV multiples compare whole businesses, debt included, so a company with heavy borrowing does not look artificially cheap. Price-to-sales looks at the shares alone. We would normally use price-to-earnings for that, but HIMS is losing money this year, so that ratio would be meaningless.
**Ref:** L7 s8, s10; `Comps`!D28.

### M4 | comps | core
**Q:** How do you get from an EV multiple to a share price?
**A:** Multiply the peer multiple by HIMS's own figure to get the value of the whole business. Subtract what is owed to lenders, add the cash, and divide by the number of shares. At the median EV/EBITDA: 12.62 × $253 million, less debt, plus cash, comes to $7.71 a share.
**Ref:** `Comps`!K23:L27; L6 s34.

### M5 | comps | followup
**Q:** Why median and not average?
**A:** With only five companies, one extreme value drags an average away from the rest. Hinge Health trades at 11 times sales while the other four are under 2. The average would be 3.2 times; the median, 1.8, describes the group better.
**Ref:** L7 s12.

### M6 | comps | curveball
**Q:** Two of your three multiples say HIMS is fairly valued. Doesn't that contradict your SELL?
**A:** No, it sharpens it. The two that look fair are based on sales and ignore whether those sales are profitable. The one based on profit says HIMS is 72% too expensive. Our SELL is exactly that point: the sales are real, the profit is not there yet.
**Ref:** W15.

### M7 | comps | curveball
**Q:** Your comps range from 33 cents to $32. What use is that?
**A:** Limited, and we treat it that way. The peers differ a lot in growth and profit, so the ranges are wide. That is why the comps only cross-check the result and the cash-flow valuation sets our target.
**Ref:** W14; L7 s7.

### M8 | comps | followup
**Q:** Why does HIMS deserve, or not deserve, a premium?
**A:** A company earns a higher multiple by growing faster or being safer than its peers. HIMS is growing faster, about 34% this year, but it is also riskier and its margins are falling. Some premium is fair; 72% leaves no room for anything to go wrong.
**Ref:** L7 s15–16, s20.

### M9 | comps | followup
**Q:** Why isn't Ro in your peer group?
**A:** Ro is the closest competitor but it is a private company. It has no share price, so there is nothing to build a multiple from.
**Ref:** report Industry Overview.

### M10 | comps | followup
**Q:** What is LTM and why use it?
**A:** Last twelve months: the most recent four quarters added together. We take full-year 2025, add the nine months of 2026 and subtract the same nine months of 2025. It matches today's share price with the latest year of results instead of figures that are almost a year old.
**Ref:** L7 s9, s43; `Comps Data`!M8.

### M11 | comps | curveball
**Q:** You used adjusted EBITDA. Adjusted for what?
**A:** It is the profit figure each company reports itself, which mainly adds back pay given in shares and one-off costs. We used the adjusted figure for all six companies so we compare like with like.
**More:** Our cash-flow model uses the unadjusted figure, which is lower. Applying a peer multiple built on adjusted profit to it understates the exit value, so it is cautious.
**Ref:** W3; `Comps Data`!N2:Q2.

### M12 | comps | curveball
**Q:** Why no forward multiples?
**A:** Forward multiples need analysts' forecasts for every peer, and we could not verify those. We used the last twelve months, which come straight from filings. Forward multiples would be a fair addition in a next version.
**Ref:** W16; L7 s44.

### M13 | comps | followup
**Q:** How do comps and the DCF reconcile?
**A:** Our $11.72 sits between what the comps imply: $7.71 on profit, and $15.59 and $18.45 on sales. So the two methods agree on the range. On the football field chart, the whole DCF sensitivity range of $10 to $13.50 lies below the $17.55 price.
**Ref:** `Football Field`.

## Sensitivity and scenarios

### S1 | sens | core
**Q:** How sensitive is your target?
**A:** Not very, to the valuation inputs. We moved the required return up and down one point, long-run growth one point, and the exit multiple two turns. The target stayed between $10.06 and $13.54. No combination reaches the $17.55 price, so the SELL never flips.
**Ref:** `DCF - FCFE`!E75:I90.

### S2 | sens | core
**Q:** What happens with 30% lower growth or a 30% higher discount rate?
**A:** Both make the stock worth less. Growth 30% lower every year gives $8.63. A required return 30% higher, 21% instead of 16%, gives $9.27. Both together give $6.86. So these tests strengthen the SELL.
**Ref:** `DCF - FCFE`!E93:F95.

### S3 | sens | core
**Q:** Describe your bull and bear cases.
**A:** Bull is the story where everything works: US growth starts at 24%, international at 60%, and costs come in lower. That gives $25.91, 48% above the price. Bear is slower growth with higher costs: $4.14, 76% below.
**Ref:** key-numbers.md Scenarios.

### S4 | sens | curveball
**Q:** Your bull case is above the price. How confident are you in the SELL?
**A:** We could be wrong, and the bull case shows by how much. But buying at $17.55 only pays off if the best case is the most likely case. Give the three cases equal weight and the average is $13.92, still 21% below the price.
**Ref:** W13.

### S5 | sens | followup
**Q:** What probability do you put on each case?
**A:** We did not set formal probabilities, and that is a gap. As a guide: equal weights give $13.92, and 50% on base with 25% each on bull and bear gives $13.37. Either way the expected value is below $17.55.
**Ref:** W13.

### S6 | sens | followup
**Q:** Which input matters most?
**A:** Marketing as a share of sales, by a long way. Each point is worth about $1.80 a share: 37% gives $15.59 and 35% gives $19.19. Among the valuation inputs, the required return matters more than long-run growth.
**Ref:** key-numbers.md What-if.

### S7 | sens | followup
**Q:** How exactly did you apply "growth 30% lower"?
**A:** We multiplied every year's growth rate by 0.7 and re-ran the whole model. So 2027's 22.7% becomes 15.9%, and so on. Costs are percentages of sales, so they shrink with the lower sales automatically.
**Ref:** `DCF - FCFE`!D12.

### S8 | sens | followup
**Q:** What is a football field chart?
**A:** One horizontal bar for each valuation method, showing the range of share prices it gives, with the current price marked. You can see at a glance whether the methods agree. On ours, the whole DCF sensitivity bar sits below $17.55.
**Ref:** L7 s13.

### S9 | sens | curveball
**Q:** Why are your sensitivity ranges so narrow when bull and bear are so wide?
**A:** They change different things. The sensitivity tables only move the discount rate and the terminal assumptions. The scenarios change the business itself: sales growth and every cost line. The lesson is that what HIMS earns matters far more than which rate we pick.
**Ref:** key-numbers.md Sensitivities.

## Risks

### K1 | risks | core
**Q:** What is the biggest risk to your SELL?
**A:** That customers start staying on their own. If subscribers buy several treatments and renew without being won again, marketing could fall below 39% of sales for good. Each point is worth about $1.80 a share, so three or four points would erase our downside.
**Ref:** report Risks.

### K2 | risks | core
**Q:** What risks would make it worse?
**A:** Three. Regulators restricting the compounded weight-loss drugs HIMS sells. More competitors bidding up the cost of winning customers. And the $1.2 billion of debt: with negative cash flow, HIMS may have to borrow more or issue shares to repay it.
**Ref:** report Risks.

### K3 | risks | followup
**Q:** What should an investor do if the upside risk shows up?
**A:** Re-run the numbers. If marketing settles near 36% of sales, our own model values the stock at about today's price and we would move to HOLD. Well below that, it becomes a BUY.
**Ref:** W20.

### K4 | risks | followup
**Q:** Why no macro risks like a recession?
**A:** A recession hits every company, and that kind of risk is already in our discount rate through beta. The useful risks to discuss are the ones specific to HIMS, such as drug rules and customer loyalty, which we handle in the scenarios.
**Ref:** project guideline Risks; L8 s33.

### K5 | risks | followup
**Q:** How does the Eucalyptus acquisition affect your view?
**A:** It cuts both ways. It is why international sales jump from $134 million to about $676 million in 2026. But it also brought integration costs, more regulators to deal with, and part of the 2025 rise in debt and in money still owed to sellers.
**Ref:** report Risks.

## Course concepts (quick checks)

### X1 | concepts | core
**Q:** Difference between FCFF and FCFE?
**A:** FCFF is the cash the business makes for everyone who funded it, lenders and shareholders. FCFE is what is left for shareholders alone after interest and debt repayments. In 2030 ours are $110 million and minus $354 million; the gap is debt being repaid.
**Ref:** L6 s20–21.

### X2 | concepts | core
**Q:** Why value on cash flow rather than earnings or EBITDA?
**A:** Because profit is not cash. Profit leaves out spending on equipment, working capital and debt repayments. HIMS reported a $128 million profit in 2025 while spending $243 million on facilities. Shareholders can only be paid in cash.
**Ref:** L6 s14, s18–19.

### X3 | concepts | core
**Q:** State the Gordon growth formula.
**A:** Value equals next year's cash flow divided by the discount rate minus the growth rate. For us: $362 million divided by 16.1% minus 2.5%, which is $2.66 billion as of 2030.
**Ref:** L6 s7.

### X4 | concepts | core
**Q:** Difference between enterprise value and equity value?
**A:** Equity value is what the shares are worth. Enterprise value is the price of the whole business: the shares, plus its debt, minus its cash. Like a house: the equity is your share, the enterprise value includes the mortgage. For HIMS, $4.1 billion and $5.5 billion.
**Ref:** L6 s34, s42.

### X5 | concepts | followup
**Q:** What assumption hides inside a multiple?
**A:** That the company and its peers are equally risky and will grow equally fast. If HIMS trades at a higher multiple than peers, the market is saying it will grow faster or is safer. In formula terms, they share the same r minus g.
**Ref:** L7 s15–16.

### X6 | concepts | followup
**Q:** What is the sustainable growth rate and why didn't you use it?
**A:** It is the share of profit a company reinvests, multiplied by its return on equity. It needs steady profits to mean anything. HIMS pays no dividend and is losing money this year, so the formula gives nonsense. We forecast growth from guidance and recent results instead.
**Ref:** L7 s24.

### X7 | concepts | followup
**Q:** What is alpha?
**A:** The return a stock is expected to earn above or below what its risk requires. Our SELL says HIMS has negative alpha: at $17.55 we expect it to earn less than the 16% its risk demands.
**Ref:** L9 s16–18.

### X8 | concepts | followup
**Q:** What is a reverse DCF and what does yours say?
**A:** Instead of asking what the stock is worth, you ask what you must believe for today's price to be right. For HIMS, any one of: marketing falling to about 36% of sales, investors accepting a 10% return instead of 16%, or HIMS still being valued at 16 times profit in 2030.
**Ref:** L6 s32; key-numbers.md What-if.

### X9 | concepts | followup
**Q:** Which form of market efficiency does your recommendation challenge?
**A:** The semi-strong form, which says prices already reflect all public information. We used only public information and still conclude the price is too high, so we are disagreeing with it on this one stock.
**Ref:** L10 s22–23.

### X10 | concepts | followup
**Q:** How did you use AI, and where was it wrong?
**A:** For editing, chart formatting, source review and spreadsheet formulas. It was wrong at least once: it suggested discounting shareholder cash flow at WACC, when the correct rate is the cost of equity. We caught that, built the model and chose the assumptions ourselves.
**Ref:** report AI-Use Appendix.
