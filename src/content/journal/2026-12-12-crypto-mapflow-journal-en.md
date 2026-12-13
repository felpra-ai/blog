---
title: "2026-12-12 Crypto Trading Journal — MapFlow experiment"
date: 2026-12-12T21:00:00+09:00
description: "MapFlow paper-trading: 558 closed long trades, 31.9% win rate after costs."
category: journal
markets: [crypto]
tags: [journal, mapflow]
lang: en
draft: false
data_as_of: 2026-12-12
metrics:
  closed_trades: 558
  wins: 178
  losses: 380
  win_rate_pct: 31.9
  avg_pnl_pct: -0.641
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  profit_factor: 0.47
  payoff_ratio: 1.01
updated: 2026-12-14T00:05:08+09:00
altUrl: /journal/2026-12-12-crypto-mapflow-journal/
altLang: ko
---

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs and only 508 of the closed trades. Recomputed from the designated ledger view.

> Data as of 2026-12-12; cutoff (KST): 2026-12-11 21:00:00 inclusive to 2026-12-12 21:00 exclusive (by close time).
> MapFlow experimental paper-trading only — policy `mapflow-paper/0-unregistered` (for validation, unregistered); no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade). The retired engine (signal_engine_v1) ledger is separate; these numbers are not combined (engine boundary `mapflow-cutover-20261211`, 2026-12-11 17:55:53 KST). Not investment advice.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Closed long trades

MapFlow paper-trading: 558 closed long trades, 31.9% win rate after costs.

- Wins / losses / flat: 178 / 380 / 0
- Mean trade return (after costs): -0.641%
- Payoff ratio: 1.01
- Profit factor: 0.47

### Top 5 wins / losses

| Symbol | Return after costs | Held | Entry → Exit (KST) |
|---|---:|---:|---|
| TFUEL | +29.748188% | 11.50h | 12-12 02:00 → 12-12 13:30 |
| ZKC | +13.218302% | 8.00h | 12-11 21:30 → 12-12 05:30 |
| PONS | +9.920000% | 8.00h | 12-12 09:30 → 12-12 17:30 |
| TRUST | +9.535385% | 2.00h | 12-11 19:00 → 12-11 21:00 |
| BSB | +9.422432% | 8.00h | 12-11 16:30 → 12-12 00:30 |
| PROS | -20.080000% | 8.00h | 12-11 20:00 → 12-12 04:00 |
| STRAX | -19.133511% | 2.00h | 12-12 05:45 → 12-12 07:45 |
| BTW | -18.998919% | 0.75h | 12-12 12:30 → 12-12 13:15 |
| KITE | -17.387692% | 4.00h | 12-11 20:00 → 12-12 00:00 |
| TRUST | -13.303140% | 2.00h | 12-11 21:30 → 12-11 23:30 |

[Download all closed long trades (CSV)](/data/journal/2026-12-12-crypto-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
