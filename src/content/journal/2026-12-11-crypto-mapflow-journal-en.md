---
title: "2026-12-11 Crypto Trading Journal — MapFlow experiment (partial window)"
date: 2026-12-11T21:00:00+09:00
description: "MapFlow paper-trading: 106 closed long trades, 53.8% win rate after costs."
category: journal
markets: [crypto]
tags: [journal, mapflow]
lang: en
draft: false
data_as_of: 2026-12-11
metrics:
  closed_trades: 106
  wins: 57
  losses: 49
  win_rate_pct: 53.8
  avg_pnl_pct: 1.534
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  profit_factor: 2.72
  payoff_ratio: 2.34
updated: 2026-12-14T00:05:08+09:00
altUrl: /journal/2026-12-11-crypto-mapflow-journal/
altLang: ko
---

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs and only 18 of the closed trades. Recomputed from the designated ledger view.

> Data as of 2026-12-11; cutoff (KST): 2026-12-11 15:43:00 inclusive to 2026-12-11 21:00 exclusive (by close time).
> MapFlow experimental paper-trading only — policy `mapflow-paper/0-unregistered` (for validation, unregistered); no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade). The retired engine (signal_engine_v1) ledger is separate; these numbers are not combined (engine boundary `mapflow-cutover-20261211`, 2026-12-11 17:55:53 KST). Not investment advice.

> Partial transition window: starts at the first MapFlow ledger record (2026-12-11 15:43 KST).

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Closed long trades

MapFlow paper-trading: 106 closed long trades, 53.8% win rate after costs.

- Wins / losses / flat: 57 / 49 / 0
- Mean trade return (after costs): +1.534%
- Payoff ratio: 2.34
- Profit factor: 2.72

### Top 5 wins / losses

| Symbol | Return after costs | Held | Entry → Exit (KST) |
|---|---:|---:|---|
| AT | +72.892973% | 2.00h | 12-11 16:00 → 12-11 18:00 |
| BARD | +41.423310% | 2.00h | 12-11 17:45 → 12-11 19:45 |
| BABY | +12.948484% | 2.00h | 12-11 16:00 → 12-11 18:00 |
| ROBO | +12.122008% | 2.00h | 12-11 18:00 → 12-11 20:00 |
| BTW | +9.021869% | 2.00h | 12-11 16:15 → 12-11 18:15 |
| EDEN | -7.512432% | 0.50h | 12-11 20:00 → 12-11 20:30 |
| BLUE | -6.509752% | 1.00h | 12-11 16:00 → 12-11 17:00 |
| HEMI | -5.980709% | 0.25h | 12-11 16:00 → 12-11 16:15 |
| EDEN | -4.809730% | 2.00h | 12-11 16:45 → 12-11 18:45 |
| AIA | -4.613811% | 2.25h | 12-11 16:00 → 12-11 18:15 |

[Download all closed long trades (CSV)](/data/journal/2026-12-11-crypto-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
