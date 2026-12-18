---
title: "2026-12-11 Crypto Trading Journal — Bengal (validation paper trading, entries after the first public run)"
date: 2026-12-11T21:00:00+09:00
description: "Bengal (crypto) journal: 18 trades, 50.0% win rate, avg +0.11% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-11
metrics:
  closed_trades: 18
  wins: 9
  losses: 9
  win_rate_pct: 50.0
  avg_pnl_pct: 0.109
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:02:46+09:00"
  pre_public: 85
  held_for_check: 3
  profit_factor: 1.13
  payoff_ratio: 1.13
updated: 2026-12-19T01:03:39+09:00
ogImage: /og/journal/2026-12-11-crypto-mapflow-journal-en--crypto--01_joy.jpg
altUrl: /journal/2026-12-11-crypto-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 18 | Coming soon |
| Win rate | 50.0% | Coming soon |
| Payoff ratio | 1.13 | Coming soon |
| Profit factor | 1.13 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 18 closed trades · win rate 50.0% · payoff ratio 1.13 · profit factor 1.13 — above 1.00, so total gains exceeded total losses in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **18 closed long trades**, win rate **50.0%**, expectancy **+0.11%** per trade — all after costs.
- Profit factor **1.13** · avg win **+1.93%** vs avg loss **-1.72%** (R:R **1.13**).
- Best **+4.15%** / worst **-7.51%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 18 (9W / 9L / 0 flat) | |
| Win rate | 50.0% | 47.0% |
| Payoff ratio (avg win ÷ avg loss) | 1.13 | 1.00 |
| Expectancy / trade | +0.11% | 0% |
| Profit factor | 1.13 | 1.00 |
| Avg win / avg loss | +1.93% / -1.72% | |
| Best / worst | +4.15% / -7.51% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap

After costs, the 18 closed long trades ended 9 in profit and 9 in a loss. The win rate was 50.0% and the mean trade return +0.109%. The largest win was AT +4.15%.

## For next time

The largest losses after costs were EDEN -7.51% (held 0.5h), BTW -3.05% (held 2h), BABY -2.70% (held 2h).

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>APRO(AT)</td><td class="pnl">+4.15%</td><td>2.00h</td><td>12-11 18:30 → 12-11 20:30</td></tr><tr class="t-win"><td class="res">win</td><td>AEON</td><td class="pnl">+3.79%</td><td>2.00h</td><td>12-11 18:30 → 12-11 20:30</td></tr><tr class="t-win"><td class="res">win</td><td>JOE</td><td class="pnl">+2.93%</td><td>2.00h</td><td>12-11 18:30 → 12-11 20:30</td></tr><tr class="t-win"><td class="res">win</td><td>SOON</td><td class="pnl">+2.84%</td><td>2.00h</td><td>12-11 18:30 → 12-11 20:30</td></tr><tr class="t-win"><td class="res">win</td><td>Boundless(ZKC)</td><td class="pnl">+1.06%</td><td>2.00h</td><td>12-11 18:45 → 12-11 20:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>OpenEden(EDEN)</td><td class="pnl">-7.51%</td><td>0.50h</td><td>12-11 20:00 → 12-11 20:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Bitway(BTW)</td><td class="pnl">-3.05%</td><td>2.00h</td><td>12-11 18:45 → 12-11 20:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Babylon(BABY)</td><td class="pnl">-2.70%</td><td>2.00h</td><td>12-11 18:30 → 12-11 20:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Talus(US)</td><td class="pnl">-0.78%</td><td>0.25h</td><td>12-11 19:15 → 12-11 19:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Treehouse(TREE)</td><td class="pnl">-0.68%</td><td>2.00h</td><td>12-11 18:45 → 12-11 20:45</td></tr></tbody></table>
_P&L distribution (all 18 closed long trades, after costs): min -7.51% · P25 -0.68% · median +0.49% · P75 +1.06% · max +4.15%_

**Full data** — all 18 closed long trades: [CSV download](/data/journal/2026-12-11-crypto-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-11; cutoff (KST): 2026-12-11 15:43:00 inclusive to 2026-12-11 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> Only longs entered after the first public run (2026-12-11 18:02:46 KST) are included; trades entered before it are left out even if they closed in this window. Previous-ledger trades are not included here.

> 3 trades entered right after the first public run are held back while their decision time is checked against the main ledger; they will be added by a correction if confirmed.

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs and only 18 of the closed trades. Recomputed from the designated ledger view.

> **2026-12-14 correction**: Scope aligned to longs entered after the first public run (2026-12-11 18:02:46 KST) whose check is complete. The previous version (2026-12-14 00:05 KST, 106 trades) included 85 trades entered before that time and closed in this window. 3 trades whose decision time is still being checked are held back; this version has 18. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> **2026-12-19 correction**: Restored the long/short comparison, overall recap, tab metrics, notable trades and return distribution. The ledger and CSV are unchanged. The URL is unchanged.
