---
title: "2026-12-12 US Trading Journal — MapFlow experiment (partial window)"
date: 2026-12-12T09:05:00+09:00
description: "MapFlow paper-trading: 866 closed long trades, 19.2% win rate after costs."
category: journal
markets: [us]
tags: [journal, mapflow]
lang: en
draft: false
data_as_of: 2026-12-12
metrics:
  closed_trades: 866
  wins: 166
  losses: 700
  win_rate_pct: 19.2
  avg_pnl_pct: -0.466
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  profit_factor: 0.25
  payoff_ratio: 1.04
updated: 2026-12-14T00:05:08+09:00
altUrl: /journal/2026-12-12-us-mapflow-journal/
altLang: ko
---

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs. Recomputed from the designated ledger view.

> Data as of 2026-12-12; cutoff (KST): 2026-12-11 17:03:00 inclusive to 2026-12-12 09:05 exclusive (by close time).
> MapFlow experimental paper-trading only — policy `mapflow-paper/0-unregistered` (for validation, unregistered); no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.50 percentage points per trade). The retired engine (signal_engine_v1) ledger is separate; these numbers are not combined (engine boundary `mapflow-cutover-20261211`, 2026-12-11 17:55:53 KST). Not investment advice.

> Partial transition window: starts at the first MapFlow ledger record (2026-12-11 17:03 KST).

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Closed long trades

MapFlow paper-trading: 866 closed long trades, 19.2% win rate after costs.

- Wins / losses / flat: 166 / 700 / 0
- Mean trade return (after costs): -0.466%
- Payoff ratio: 1.04
- Profit factor: 0.25

### Top 5 wins / losses

| Symbol | Return after costs | Held | Entry → Exit (KST) |
|---|---:|---:|---|
| AVGO | +3.542047% | 2.00h | 12-11 23:45 → 12-12 01:45 |
| MU | +2.933401% | 2.00h | 12-11 23:45 → 12-12 01:45 |
| LULU | +2.577081% | 2.00h | 12-11 23:45 → 12-12 01:45 |
| GDDY | +2.505832% | 2.00h | 12-12 00:15 → 12-12 02:15 |
| DAL | +2.474652% | 2.00h | 12-11 23:45 → 12-12 01:45 |
| MOS | -2.555617% | 1.50h | 12-12 01:30 → 12-12 03:00 |
| VST | -2.403692% | 0.17h | 12-11 23:45 → 12-11 23:55 |
| FLEX | -2.388376% | 0.50h | 12-12 05:00 → 12-12 05:30 |
| MOS | -2.316444% | 0.25h | 12-11 23:45 → 12-12 00:00 |
| HRL | -2.077450% | 1.83h | 12-11 23:45 → 12-12 01:35 |

[Download all closed long trades (CSV)](/data/journal/2026-12-12-us-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
