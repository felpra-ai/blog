---
title: "2026-12-12 Crypto Trading Journal — Bengal"
date: 2026-12-12T21:00:00+09:00
description: "Bengal (crypto) journal: 508 trades, 30.5% win rate, avg -0.65% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-12
metrics:
  closed_trades: 508
  wins: 155
  losses: 353
  win_rate_pct: 30.5
  avg_pnl_pct: -0.654
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:02:46+09:00"
  pre_public: 22
  held_for_check: 28
  profit_factor: 0.44
  payoff_ratio: 1.01
updated: 2026-12-14T19:43:56+09:00
ogImage: /og/journal/2026-12-12-crypto-mapflow-journal-en--crypto--02_sad.jpg
altUrl: /journal/2026-12-12-crypto-mapflow-journal/
altLang: ko
---

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs and only 508 of the closed trades. Recomputed from the designated ledger view.

> **2026-12-14 correction**: Scope aligned to longs entered after the first public run (2026-12-11 18:02:46 KST) whose check is complete. The previous version (2026-12-14 00:05 KST, 558 trades) included 22 trades entered before that time and closed in this window. 28 trades whose decision time is still being checked are held back; this version has 508. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> Data as of 2026-12-12; cutoff (KST): 2026-12-11 21:00:00 inclusive to 2026-12-12 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> Only longs entered after the first public run (2026-12-11 18:02:46 KST) are included; trades entered before it are left out even if they closed in this window. Previous-ledger trades are not included here.

> 28 trades entered right after the first public run are held back while their decision time is checked against the main ledger; they will be added by a correction if confirmed.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **508 closed long trades**, win rate **30.5%**, mean trade return **-0.654%** — all after costs.
- Wins / losses / flat: 155 / 353 / 0
- Payoff ratio **1.01** · Profit factor **0.44**

## Recap

After costs, the 508 closed long trades ended 155 in profit and 353 in a loss. The win rate was 30.5% and the mean trade return -0.654%. The largest win was TFUEL +29.75%.

## For next time

The largest losses after costs were STRAX -19.13% (held 2h), BTW -19.00% (held 0.75h), TRUST -13.30% (held 2h).

### Notable trades (top 5 wins · top 5 losses)

| Symbol | Return after costs | Held | Entry → Exit (KST) |
|---|---:|---:|---|
| TFUEL | +29.748188% | 11.50h | 12-12 02:00 → 12-12 13:30 |
| ZKC | +13.218302% | 8.00h | 12-11 21:30 → 12-12 05:30 |
| PONS | +9.920000% | 8.00h | 12-12 09:30 → 12-12 17:30 |
| TRUST | +9.535385% | 2.00h | 12-11 19:00 → 12-11 21:00 |
| CAP | +6.752298% | 8.00h | 12-12 00:00 → 12-12 08:00 |
| STRAX | -19.133511% | 2.00h | 12-12 05:45 → 12-12 07:45 |
| BTW | -18.998919% | 0.75h | 12-12 12:30 → 12-12 13:15 |
| TRUST | -13.303140% | 2.00h | 12-11 21:30 → 12-11 23:30 |
| PONKE | -11.306508% | 4.00h | 12-12 16:00 → 12-12 20:00 |
| PONKE | -11.028631% | 2.00h | 12-12 00:30 → 12-12 02:30 |

**Full data** — all 508 closed long trades: [CSV download](/data/journal/2026-12-12-crypto-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
