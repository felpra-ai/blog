---
title: "2026-12-13 Crypto Trading Journal — Bengal"
date: 2026-12-13T21:00:00+09:00
description: "Bengal (crypto) journal: 480 trades, 34.2% win rate, avg -0.48% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-13
metrics:
  closed_trades: 480
  wins: 164
  losses: 316
  win_rate_pct: 34.2
  avg_pnl_pct: -0.48
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:02:46+09:00"
  held_for_check: 3
  profit_factor: 0.56
  payoff_ratio: 1.09
updated: 2026-12-19T01:03:39+09:00
ogImage: /og/journal/2026-12-13-crypto-mapflow-journal-en--crypto--02_sad.jpg
altUrl: /journal/2026-12-13-crypto-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 480 | Coming soon |
| Win rate | 34.2% | Coming soon |
| Payoff ratio | 1.09 | Coming soon |
| Profit factor | 0.56 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 480 closed trades · win rate 34.2% · payoff ratio 1.09 · profit factor 0.56 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **480 closed long trades**, win rate **34.2%**, expectancy **-0.48%** per trade — all after costs.
- Profit factor **0.56** · avg win **+1.81%** vs avg loss **-1.67%** (R:R **1.09**).
- Best **+56.75%** / worst **-16.00%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 480 (164W / 316L / 0 flat) | |
| Win rate | 34.2% | 47.9% |
| Payoff ratio (avg win ÷ avg loss) | 1.09 | 1.93 |
| Expectancy / trade | -0.48% | 0% |
| Profit factor | 0.56 | 1.00 |
| Avg win / avg loss | +1.81% / -1.67% | |
| Best / worst | +56.75% / -16.00% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap

After costs, the 480 closed long trades ended 164 in profit and 316 in a loss. The win rate was 34.2% and the mean trade return -0.480%. The largest win was CFX +56.75%.

## For next time

The largest losses after costs were META2 -16.00% (held 2h), TRUST -14.61% (held 2h), XTER -11.71% (held 2h).

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Conflux Network(CFX)</td><td class="pnl">+56.75%</td><td>7.50h</td><td>12-13 09:00 → 12-13 16:30</td></tr><tr class="t-win"><td class="res">win</td><td>PONS</td><td class="pnl">+13.89%</td><td>8.00h</td><td>12-12 19:00 → 12-13 03:00</td></tr><tr class="t-win"><td class="res">win</td><td>Unibase(UB)</td><td class="pnl">+9.54%</td><td>8.00h</td><td>12-13 04:30 → 12-13 12:30</td></tr><tr class="t-win"><td class="res">win</td><td>Powerledger(POWR)</td><td class="pnl">+9.39%</td><td>36.00h</td><td>12-12 00:00 → 12-13 12:00</td></tr><tr class="t-win"><td class="res">win</td><td>Metaplex(MPLX)</td><td class="pnl">+8.75%</td><td>9.00h</td><td>12-13 03:30 → 12-13 12:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>MetaDAO(META2)</td><td class="pnl">-16.00%</td><td>2.00h</td><td>12-12 23:15 → 12-13 01:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>Intuition(TRUST)</td><td class="pnl">-14.61%</td><td>2.00h</td><td>12-12 19:30 → 12-12 21:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Xterio(XTER)</td><td class="pnl">-11.71%</td><td>2.00h</td><td>12-13 06:45 → 12-13 08:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Mantle(MNT)</td><td class="pnl">-9.60%</td><td>4.00h</td><td>12-13 11:30 → 12-13 15:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Unibase(UB)</td><td class="pnl">-9.09%</td><td>4.50h</td><td>12-13 13:30 → 12-13 18:00</td></tr></tbody></table>
_P&L distribution (all 480 closed long trades, after costs): min -16.00% · P25 -1.51% · median -0.46% · P75 +0.43% · max +56.75%_

**Full data** — all 480 closed long trades: [CSV download](/data/journal/2026-12-13-crypto-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

</div>
<div class="ls-panel ls-panel-short">

### Short metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | — | — |
| Win rate | — | — |
| Payoff ratio | — | — |
| Expectancy / trade | — | — |
| Profit factor | — | — |
| Avg win / avg loss | — | — |
| Best / worst | — | — |

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>

---

> Data as of 2026-12-13; cutoff (KST): 2026-12-12 21:00:00 inclusive to 2026-12-13 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> 3 trades entered right after the first public run are held back while their decision time is checked against the main ledger; they will be added by a correction if confirmed.

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs and only 480 of the closed trades. Recomputed from the designated ledger view.

> **2026-12-14 correction**: Re-checked against the first public run (2026-12-11 18:02:46 KST). 3 trades whose decision time is still being checked are held back, so the count goes from 483 to 480. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> **2026-12-19 correction**: Restored the long/short comparison, overall recap, tab metrics, notable trades and return distribution. The ledger and CSV are unchanged. The URL is unchanged.
