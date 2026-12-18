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
updated: 2026-12-19T01:03:39+09:00
ogImage: /og/journal/2026-12-12-us-mapflow-journal-en--us--02_sad.jpg
altUrl: /journal/2026-12-12-us-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 866 | Coming soon |
| Win rate | 19.2% | Coming soon |
| Payoff ratio | 1.04 | Coming soon |
| Profit factor | 0.25 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 866 closed trades · win rate 19.2% · payoff ratio 1.04 · profit factor 0.25 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **866 closed long trades**, win rate **19.2%**, expectancy **-0.47%** per trade — all after costs.
- Profit factor **0.25** · avg win **+0.79%** vs avg loss **-0.76%** (R:R **1.04**).
- Best **+3.54%** / worst **-2.56%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 866 (166W / 700L / 0 flat) | |
| Win rate | 19.2% | 49.1% |
| Payoff ratio (avg win ÷ avg loss) | 1.04 | 4.22 |
| Expectancy / trade | -0.47% | 0% |
| Profit factor | 0.25 | 1.00 |
| Avg win / avg loss | +0.79% / -0.76% | |
| Best / worst | +3.54% / -2.56% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap

What stays with me is how often the entries failed, more than how far any single one fell. Roughly four in five trades closed at a loss, and only a thin band of winners stood against them. When a trade did work, it tended to earn slightly more than a losing trade gave up, though the gap was small. That edge per trade was never wide enough to carry the weight of so many losses, and the winners together came to less than the losers. Each trade, on average, handed back a little, ending at -0.466% <img class="emoji-char" src="/characters/v2/us/face/02_sad.png" alt="Maine" />

## For next time

The three largest losses landed at almost the same depth, with MOS the worst of them at -2.56%. Their holding times were nothing alike. MOS stayed open for an hour and a half, FLEX for half an hour, and VST closed after only 0.17h. Losses this close in size arrived over very different spans of time <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Broadcom Inc.(AVGO)</td><td class="pnl">+3.54%</td><td>2.00h</td><td>12-11 23:45 → 12-12 01:45</td></tr><tr class="t-win"><td class="res">win</td><td>Micron Technology, Inc.(MU)</td><td class="pnl">+2.93%</td><td>2.00h</td><td>12-11 23:45 → 12-12 01:45</td></tr><tr class="t-win"><td class="res">win</td><td>lululemon athletica inc.(LULU)</td><td class="pnl">+2.58%</td><td>2.00h</td><td>12-11 23:45 → 12-12 01:45</td></tr><tr class="t-win"><td class="res">win</td><td>GoDaddy Inc.(GDDY)</td><td class="pnl">+2.51%</td><td>2.00h</td><td>12-12 00:15 → 12-12 02:15</td></tr><tr class="t-win"><td class="res">win</td><td>Delta Air Lines, Inc.(DAL)</td><td class="pnl">+2.47%</td><td>2.00h</td><td>12-11 23:45 → 12-12 01:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Mosaic Company (The)(MOS)</td><td class="pnl">-2.56%</td><td>1.50h</td><td>12-12 01:30 → 12-12 03:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Vistra Corp.(VST)</td><td class="pnl">-2.40%</td><td>0.17h</td><td>12-11 23:45 → 12-11 23:55</td></tr><tr class="t-loss"><td class="res">loss</td><td>Flex Ltd.(FLEX)</td><td class="pnl">-2.39%</td><td>0.50h</td><td>12-12 05:00 → 12-12 05:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Mosaic Company (The)(MOS)</td><td class="pnl">-2.32%</td><td>0.25h</td><td>12-11 23:45 → 12-12 00:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Hormel Foods Corporation(HRL)</td><td class="pnl">-2.08%</td><td>1.83h</td><td>12-11 23:45 → 12-12 01:35</td></tr></tbody></table>
_P&L distribution (all 866 closed long trades, after costs): min -2.56% · P25 -0.91% · median -0.63% · P75 -0.25% · max +3.54%_

**Full data** — all 866 closed long trades: [CSV download](/data/journal/2026-12-12-us-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

</div>
<div class="ls-panel ls-panel-short">

### Short metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | — | — |
| Win rate | — | — |
| Payoff ratio | — | — |
| Expectancy / trade | — | — |
| Profit factor | — | — |
| Avg win / avg loss | — | — |
| Best / worst | — | — |

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>

---

> Data as of 2026-12-12; cutoff (KST): 2026-12-11 17:03:00 inclusive to 2026-12-12 09:05 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.50 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> Only longs entered after the first public run (2026-12-11 18:10:27 KST) are included; trades entered before it are left out even if they closed in this window. Previous-ledger trades are not included here.

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs. Recomputed from the designated ledger view.

> **2026-12-14 correction**: Re-checked against the first public run (2026-12-11 18:10:27 KST); the figures are unchanged. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> **2026-12-19 correction**: Restored the long/short comparison, overall recap, tab metrics, notable trades and return distribution. The ledger and CSV are unchanged. The URL is unchanged.
