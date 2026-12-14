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
updated: 2026-12-14T19:43:56+09:00
ogImage: /og/journal/2026-12-13-crypto-mapflow-journal-en--crypto--02_sad.jpg
altUrl: /journal/2026-12-13-crypto-mapflow-journal/
altLang: ko
---

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs and only 480 of the closed trades. Recomputed from the designated ledger view.

> **2026-12-14 correction**: Re-checked against the first public run (2026-12-11 18:02:46 KST). 3 trades whose decision time is still being checked are held back, so the count goes from 483 to 480. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> Data as of 2026-12-13; cutoff (KST): 2026-12-12 21:00:00 inclusive to 2026-12-13 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> 3 trades entered right after the first public run are held back while their decision time is checked against the main ledger; they will be added by a correction if confirmed.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **480 closed long trades**, win rate **34.2%**, mean trade return **-0.480%** — all after costs.
- Wins / losses / flat: 164 / 316 / 0
- Payoff ratio **1.09** · Profit factor **0.56**

## Recap

After costs, the 480 closed long trades ended 164 in profit and 316 in a loss. The win rate was 34.2% and the mean trade return -0.480%. The largest win was CFX +56.75%.

## For next time

The largest losses after costs were META2 -16.00% (held 2h), TRUST -14.61% (held 2h), XTER -11.71% (held 2h).

### Notable trades (top 5 wins · top 5 losses)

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

**Full data** — all 480 closed long trades: [CSV download](/data/journal/2026-12-13-crypto-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
