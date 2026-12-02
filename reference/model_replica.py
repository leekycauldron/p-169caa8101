"""Python replica of the team's HIMS FCFE model (RSM332 Group 13).

Reproduces 'DCF - FCFE'!D67 and lets you run what-ifs without Excel.
Source of truth is still project-work/RSM332_HIMS_DCF_Model copy (1).xlsx;
if the workbook changes, re-check the constants below against reference/raw/xlsx_*.tsv.

Usage:  python model_replica.py            # prints base/bull/bear, stress tests and what-ifs
        from model_replica import price    # price(case='base', coe=0.16125, ...)
"""
YEARS = [2026, 2027, 2028, 2029, 2030]
REV_2025 = 2347.637
# historical ratios (FY2021-2025) used for rolling 5-year averages
DA_HIST = [0.014988, 0.014184, 0.010912, 0.011573, 0.023216]
CAPEX_HIST = [0.018416, 0.013754, 0.030381, 0.035726, 0.103334]
NWC_HIST = [-0.045576, -0.017675, -0.040944, -0.083913, -0.067647]
NWC_2025 = -158.81
DEBT_2025 = 1219.388
D_EBITDA_2025 = 7.615701
R25 = dict(cogs=0.26165, sga=0.391584, rd=0.063596, other=0.238183)       # FY2025 ratios
R26 = dict(cogs=0.384112, sga=0.324875, rd=0.076042, other=0.322294)     # 9M 2026 actual ratios
INT_HIST_AVG = 0.000643  # avg interest/debt 2021-25

REV_GROWTH = {  # consolidated growth by case (Revenue Assumptions rows 22/31/40)
    'base': [0.337515, 0.227335, 0.186815, 0.141507, 0.106957],
    'bull': [0.340071, 0.317490, 0.252281, 0.200914, 0.145308],
    'bear': [0.333256, 0.095051, 0.081290, 0.069355, 0.057218],
}
# case adjustments: (cogs, sga, rd, other, da, capex, nwc, interest add-on)
ADJ = {
    'base': (0, 0, 0, 0, 0, 0, 0, 0.03),
    'bull': (-0.02, -0.01, -0.01, -0.005, -0.002, -0.002, 0.002, 0.0),
    'bear': (0.01, 0.005, 0.005, 0.0025, 0.002, 0.002, -0.002, 0.07),
}
CASH = 712.221
SHARES = 234.398
PRICE = 17.55


def rolling(hist):
    h = list(hist)
    out = []
    for _ in range(5):
        v = sum(h[-5:]) / 5
        out.append(v)
        h.append(v)
    return out


def price(case='base', coe=0.16125, g=0.025, exit_mult=16.091402, growth_mult=1.0,
          target_d_ebitda=1.0, tax=0.21, eff_gain=0.01, tv_weight_gordon=0.5,
          add_cash=True, sga_override=None, detail=False):
    a = ADJ[case]
    da_r = [x + a[4] for x in rolling(DA_HIST)]
    cx_r = [x + a[5] for x in rolling(CAPEX_HIST)]
    nwc_r = [x + a[6] for x in rolling(NWC_HIST)]
    int_r = INT_HIST_AVG + a[7]
    rev, nwc_prev, debt_prev = REV_2025, NWC_2025, DEBT_2025
    pv, rows = 0.0, []
    for i, y in enumerate(YEARS):
        rev *= 1 + REV_GROWTH[case][i] * growth_mult
        if i == 0:
            r = dict(R26)
        elif i == 1:
            r = {k: (R25[k] + R26[k]) / 2 for k in R25}
        else:
            r = dict(R25)
            r['other'] = R25['other'] - eff_gain * (y - 2027)
        if sga_override is not None and i >= 2:
            r['sga'] = sga_override
        r['cogs'] += a[0]; r['sga'] += a[1]; r['rd'] += a[2]; r['other'] += a[3]
        ebit = rev * (1 - r['cogs'] - r['sga'] - r['rd'] - r['other'])
        da = rev * da_r[i]
        ebitda = ebit + da
        taxes = ebit * tax
        nopat = ebit - taxes
        nwc = rev * nwc_r[i]
        d_nwc = nwc - nwc_prev
        capex = rev * cx_r[i]
        ufcf = nopat + da - d_nwc - capex
        mult = D_EBITDA_2025 + (i + 1) * (target_d_ebitda - D_EBITDA_2025) / 5
        debt = ebitda * mult if ebitda > 0 else debt_prev
        net_borrow = debt - debt_prev
        interest_at = debt * int_r * (1 - tax)
        fcfe = ufcf - interest_at + net_borrow
        dfcfe = fcfe / (1 + coe) ** (i + 1)
        pv += dfcfe
        rows.append(dict(year=y, rev=rev, ebitda=ebitda, ebit=ebit, nopat=nopat, d_nwc=d_nwc,
                         capex=capex, da=da, ufcf=ufcf, int_at=interest_at, net_borrow=net_borrow,
                         fcfe=fcfe, dfcfe=dfcfe, debt=debt))
        nwc_prev, debt_prev = nwc, debt
    last = rows[-1]
    # terminal FCFE: NOPAT - dNWC - after-tax interest + g*target D/EBITDA*EBITDA (no D&A, no capex)
    tfcfe = (last['nopat'] - last['d_nwc'] - last['int_at'] + g * target_d_ebitda * last['ebitda']) * (1 + g)
    tv_g = tfcfe / (coe - g)
    tv_m = exit_mult * last['ebitda'] * (1 + g)
    df = (1 + coe) ** 5
    pv_g, pv_m = tv_g / df, tv_m / df
    pv_tv = tv_weight_gordon * pv_g + (1 - tv_weight_gordon) * pv_m
    equity = pv + pv_tv + (CASH if add_cash else 0)
    p = equity / SHARES
    if detail:
        return dict(price=p, equity=equity, pv_fcfe=pv, pv_tv=pv_tv, pv_gordon=pv_g, pv_exit=pv_m,
                    tv_gordon=tv_g, tv_exit=tv_m, terminal_fcfe=tfcfe, rows=rows)
    return p


if __name__ == '__main__':
    f = lambda x: f"${x:,.2f}"
    d = price(detail=True)
    print('BASE', f(d['price']), '| equity', round(d['equity'], 1), '| PV FCFE', round(d['pv_fcfe'], 1),
          '| PV TV avg', round(d['pv_tv'], 1), '| Gordon', round(d['pv_gordon'], 1), '| Exit', round(d['pv_exit'], 1))
    for r in d['rows']:
        print('  ', r['year'], {k: round(v, 1) for k, v in r.items() if k != 'year'})
    print('BULL', f(price('bull')), ' BEAR', f(price('bear')))
    print('Stress: growth x0.7', f(price(growth_mult=0.7)), '| CoE x1.3', f(price(coe=0.16125 * 1.3)),
          '| both', f(price(growth_mult=0.7, coe=0.16125 * 1.3)))
    print('--- what-ifs (base case) ---')
    print('Gordon-only TV', f(price(tv_weight_gordon=1)), '| Exit-only TV', f(price(tv_weight_gordon=0)))
    print('No cash add-back', f(price(add_cash=False)))
    for b in (1.0, 1.5, 1.69, 2.0, 2.5, 3.0):
        print(f'beta {b}: CoE {0.051 + b * 0.0441:.2%} ->', f(price(coe=0.051 + b * 0.0441)))
    for erp in (0.0441, 0.045, 0.05, 0.055):
        print(f'ERP {erp:.2%} (beta 2.5): CoE {0.051 + 2.5 * erp:.2%} ->', f(price(coe=0.051 + 2.5 * erp)))
    for gg in (0.0, 0.02, 0.025, 0.03, 0.04):
        print(f'terminal g {gg:.1%} ->', f(price(g=gg)))
    for m in (5.0, 10.0, 11.62, 12.62, 16.09, 20.0):
        print(f'exit multiple {m}x ->', f(price(exit_mult=m)))
    for s in (0.30, 0.33, 0.35, 0.37, 0.3916):
        print(f'marketing {s:.1%} of revenue from 2028 ->', f(price(sga_override=s)))
    for t in (7.6157, 3.0, 2.0, 1.0):
        print(f'target Debt/EBITDA {t} ->', f(price(target_d_ebitda=t)))
    for e in (0.0, 0.01, 0.02):
        print(f'other-opex efficiency gain {e:.0%}/yr ->', f(price(eff_gain=e)))
    # break-even: what gets to $17.55
    lo, hi = 0.05, 0.16125
    for _ in range(60):
        mid = (lo + hi) / 2
        if price(coe=mid) > PRICE: lo = mid
        else: hi = mid
    print(f'CoE that gives market price $17.55: {mid:.2%} (beta {(mid - 0.051) / 0.0441:.2f})')
    lo, hi = 0.20, 0.3916
    for _ in range(60):
        mid = (lo + hi) / 2
        if price(sga_override=mid) > PRICE: lo = mid
        else: hi = mid
    print(f'Marketing % (2028+) that gives $17.55: {mid:.2%}')
