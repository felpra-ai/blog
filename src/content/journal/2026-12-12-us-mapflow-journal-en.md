---
title: "2026-12-12 US Trading Journal — Maine (validation paper trading, entries after the first public run)"
date: 2026-12-12T09:05:00+09:00
description: "Maine (US equities) journal: 866 trades, 19.2% win rate, avg -0.47% (paper-trading, after costs)"
category: journal
markets: [us]
tags: [journal, review]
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
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:10:27+09:00"
  profit_factor: 0.25
  payoff_ratio: 1.04
updated: 2026-12-14T19:43:56+09:00
ogImage: /og/journal/2026-12-12-us-mapflow-journal-en--us--02_sad.jpg
altUrl: /journal/2026-12-12-us-mapflow-journal/
altLang: ko
---

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs. Recomputed from the designated ledger view.

> **2026-12-14 correction**: Re-checked against the first public run (2026-12-11 18:10:27 KST); the figures are unchanged. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> Data as of 2026-12-12; cutoff (KST): 2026-12-11 17:03:00 inclusive to 2026-12-12 09:05 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.50 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> Only longs entered after the first public run (2026-12-11 18:10:27 KST) are included; trades entered before it are left out even if they closed in this window. Previous-ledger trades are not included here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **866 closed long trades**, win rate **19.2%**, mean trade return **-0.466%** — all after costs.
- Wins / losses / flat: 166 / 700 / 0
- Payoff ratio **1.04** · Profit factor **0.25**

## Recap

What stays with me is how often the entries failed, more than how far any single one fell. Roughly four in five trades closed at a loss, and only a thin band of winners stood against them. When a trade did work, it tended to earn slightly more than a losing trade gave up, though the gap was small. That edge per trade was never wide enough to carry the weight of so many losses, and the winners together came to less than the losers. Each trade, on average, handed back a little, ending at -0.466% <img class="emoji-char" src="/characters/v2/us/face/02_sad.png" alt="Maine" />

## For next time

The three largest losses landed at almost the same depth, with MOS the worst of them at -2.56%. Their holding times were nothing alike. MOS stayed open for an hour and a half, FLEX for half an hour, and VST closed after only 0.17h. Losses this close in size arrived over very different spans of time <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

### Notable trades (top 5 wins · top 5 losses)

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

**Full data** — all 866 closed long trades: [CSV download](/data/journal/2026-12-12-us-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>
