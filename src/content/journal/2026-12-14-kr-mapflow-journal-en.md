---
title: "2026-12-14 Korea Trading Journal — MapFlow experiment"
date: 2026-12-14T17:00:00+09:00
description: "MapFlow paper-trading: 501 closed long trades, 26.1% win rate after costs."
category: journal
markets: [kr]
tags: [journal, mapflow]
lang: en
draft: false
data_as_of: 2026-12-14
metrics:
  closed_trades: 501
  wins: 131
  losses: 370
  win_rate_pct: 26.1
  avg_pnl_pct: -0.394
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  profit_factor: 0.46
  payoff_ratio: 1.31
altUrl: /journal/2026-12-14-kr-mapflow-journal/
altLang: ko
---

> Data as of 2026-12-14; cutoff (KST): 2026-12-13 17:00:00 inclusive to 2026-12-14 17:00 exclusive (by close time).
> MapFlow experimental paper-trading only — policy `mapflow-paper/0-unregistered` (for validation, unregistered); no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.18 percentage points per trade). The retired engine (signal_engine_v1) ledger is separate; these numbers are not combined (engine boundary `mapflow-cutover-20261211`, 2026-12-11 17:55:53 KST). Not investment advice.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Closed long trades

MapFlow paper-trading: 501 closed long trades, 26.1% win rate after costs.

- Wins / losses / flat: 131 / 370 / 0
- Mean trade return (after costs): -0.394%
- Payoff ratio: 1.31
- Profit factor: 0.46

### Top 5 wins / losses

| Symbol | Return after costs | Held | Entry → Exit (KST) |
|---|---:|---:|---|
| 053800 | +16.377734% | 2.00h | 12-14 09:25 → 12-14 11:25 |
| 298380 | +14.327198% | 2.00h | 12-14 09:25 → 12-14 11:25 |
| 475830 | +9.614136% | 5.25h | 12-14 09:15 → 12-14 14:30 |
| 141080 | +8.333932% | 2.00h | 12-14 09:25 → 12-14 11:25 |
| 214430 | +5.804556% | 5.75h | 12-14 09:15 → 12-14 15:00 |
| 124500 | -10.241602% | 2.00h | 12-14 10:00 → 12-14 12:00 |
| 090710 | -5.956637% | 0.25h | 12-14 09:05 → 12-14 09:20 |
| 000240 | -5.112735% | 1.83h | 12-14 09:05 → 12-14 10:55 |
| 006650 | -4.700397% | 1.75h | 12-14 09:15 → 12-14 11:00 |
| 006800 | -4.680978% | 1.67h | 12-14 09:15 → 12-14 10:55 |

[Download all closed long trades (CSV)](/data/journal/2026-12-14-kr-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
