---
title: "2026-12-13 Crypto Trading Journal — MapFlow experiment"
date: 2026-12-13T21:00:00+09:00
description: "MapFlow paper-trading: 483 closed long trades, 34.4% win rate after costs."
category: journal
markets: [crypto]
tags: [journal, mapflow]
lang: en
draft: false
data_as_of: 2026-12-13
metrics:
  closed_trades: 483
  wins: 166
  losses: 317
  win_rate_pct: 34.4
  avg_pnl_pct: -0.477
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  profit_factor: 0.57
  payoff_ratio: 1.08
updated: 2026-12-14T00:05:08+09:00
altUrl: /journal/2026-12-13-crypto-mapflow-journal/
altLang: ko
---

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs and only 480 of the closed trades. Recomputed from the designated ledger view.

> Data as of 2026-12-13; cutoff (KST): 2026-12-12 21:00:00 inclusive to 2026-12-13 21:00 exclusive (by close time).
> MapFlow experimental paper-trading only — policy `mapflow-paper/0-unregistered` (for validation, unregistered); no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade). The retired engine (signal_engine_v1) ledger is separate; these numbers are not combined (engine boundary `mapflow-cutover-20261211`, 2026-12-11 17:55:53 KST). Not investment advice.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Closed long trades

MapFlow paper-trading: 483 closed long trades, 34.4% win rate after costs.

- Wins / losses / flat: 166 / 317 / 0
- Mean trade return (after costs): -0.477%
- Payoff ratio: 1.08
- Profit factor: 0.57

### Top 5 wins / losses

| Symbol | Return after costs | Held | Entry → Exit (KST) |
|---|---:|---:|---|
| CFX | +56.745776% | 7.50h | 12-13 09:00 → 12-13 16:30 |
| PONS | +13.886480% | 8.00h | 12-12 19:00 → 12-13 03:00 |
| UB | +9.539916% | 8.00h | 12-13 04:30 → 12-13 12:30 |
| POWR | +9.391803% | 36.00h | 12-12 00:00 → 12-13 12:00 |
| MPLX | +8.752155% | 9.00h | 12-13 03:30 → 12-13 12:30 |
| META2 | -15.996018% | 2.00h | 12-12 23:15 → 12-13 01:15 |
| TRUST | -14.609915% | 2.00h | 12-12 19:30 → 12-12 21:30 |
| XTER | -11.709160% | 2.00h | 12-13 06:45 → 12-13 08:45 |
| MNT | -9.603810% | 4.00h | 12-13 11:30 → 12-13 15:30 |
| UB | -9.089009% | 4.50h | 12-13 13:30 → 12-13 18:00 |

[Download all closed long trades (CSV)](/data/journal/2026-12-13-crypto-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
