---
title: "2026-12-14 Korea Trading Journal — Kosho"
date: 2026-12-14T17:00:00+09:00
description: "Kosho (Korean equities) journal: 501 trades, 26.1% win rate, avg -0.39% (paper-trading, after costs)"
category: journal
markets: [kr]
tags: [journal, review]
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
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:07:40+09:00"
  profit_factor: 0.46
  payoff_ratio: 1.31
updated: 2026-12-14T19:43:56+09:00
ogImage: /og/journal/2026-12-14-kr-mapflow-journal-en--kr--02_sad.jpg
altUrl: /journal/2026-12-14-kr-mapflow-journal/
altLang: ko
---

> **2026-12-14 correction**: Re-checked against the first public run (2026-12-11 18:07:40 KST); the figures are unchanged. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> Data as of 2026-12-14; cutoff (KST): 2026-12-13 17:00:00 inclusive to 2026-12-14 17:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.18 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **501 closed long trades**, win rate **26.1%**, mean trade return **-0.394%** — all after costs.
- Wins / losses / flat: 131 / 370 / 0
- Payoff ratio **1.31** · Profit factor **0.46**

## Recap
Most of the closed trades lost, and the ledger records that plainly. The average win did come out a little larger than the average loss, though only by a small margin. That margin was not enough in aggregate: the wins summed to less than the losses, and each trade gave back a little on average. After costs, 26.1% of the longs closed as winners. <img class="emoji-char" src="/characters/v2/kr/face/10_suspicious.png" alt="Kosho" />

## For next time
The deepest loss was 124500 at -10.24%, closed after 2h. 090710 lost less but closed within 0.25h. 000240 posted a loss close to that one, held for a somewhat longer stretch. <img class="emoji-char" src="/characters/v2/kr/face/02_sad.png" alt="Kosho" />

### Notable trades (top 5 wins · top 5 losses)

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

**Full data** — all 501 closed long trades: [CSV download](/data/journal/2026-12-14-kr-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
