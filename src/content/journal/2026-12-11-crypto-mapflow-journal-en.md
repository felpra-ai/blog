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
updated: 2026-12-14T19:43:56+09:00
ogImage: /og/journal/2026-12-11-crypto-mapflow-journal-en--crypto--01_joy.jpg
altUrl: /journal/2026-12-11-crypto-mapflow-journal/
altLang: ko
---

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs and only 18 of the closed trades. Recomputed from the designated ledger view.

> **2026-12-14 correction**: Scope aligned to longs entered after the first public run (2026-12-11 18:02:46 KST) whose check is complete. The previous version (2026-12-14 00:05 KST, 106 trades) included 85 trades entered before that time and closed in this window. 3 trades whose decision time is still being checked are held back; this version has 18. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> Data as of 2026-12-11; cutoff (KST): 2026-12-11 15:43:00 inclusive to 2026-12-11 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> Only longs entered after the first public run (2026-12-11 18:02:46 KST) are included; trades entered before it are left out even if they closed in this window. Previous-ledger trades are not included here.

> 3 trades entered right after the first public run are held back while their decision time is checked against the main ledger; they will be added by a correction if confirmed.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **18 closed long trades**, win rate **50.0%**, mean trade return **+0.109%** — all after costs.
- Wins / losses / flat: 9 / 9 / 0
- Payoff ratio **1.13** · Profit factor **1.13**

## Recap

After costs, the 18 closed long trades ended 9 in profit and 9 in a loss. The win rate was 50.0% and the mean trade return +0.109%. The largest win was AT +4.15%.

## For next time

The largest losses after costs were EDEN -7.51% (held 0.5h), BTW -3.05% (held 2h), BABY -2.70% (held 2h).

### Notable trades (top 5 wins · top 5 losses)

| Symbol | Return after costs | Held | Entry → Exit (KST) |
|---|---:|---:|---|
| AT | +4.152804% | 2.00h | 12-11 18:30 → 12-11 20:30 |
| AEON | +3.785337% | 2.00h | 12-11 18:30 → 12-11 20:30 |
| JOE | +2.927519% | 2.00h | 12-11 18:30 → 12-11 20:30 |
| SOON | +2.842078% | 2.00h | 12-11 18:30 → 12-11 20:30 |
| ZKC | +1.063324% | 2.00h | 12-11 18:45 → 12-11 20:45 |
| EDEN | -7.512432% | 0.50h | 12-11 20:00 → 12-11 20:30 |
| BTW | -3.050297% | 2.00h | 12-11 18:45 → 12-11 20:45 |
| BABY | -2.695024% | 2.00h | 12-11 18:30 → 12-11 20:30 |
| US | -0.777527% | 0.25h | 12-11 19:15 → 12-11 19:30 |
| TREE | -0.682837% | 2.00h | 12-11 18:45 → 12-11 20:45 |

**Full data** — all 18 closed long trades: [CSV download](/data/journal/2026-12-11-crypto-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
