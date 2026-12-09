---
title: "2026-12-09 US Trading Journal — Maine"
date: 2026-12-09T09:06:32+09:00
description: "Maine (US equities) journal: 264 trades, 35.6% win rate, avg -0.46% (paper-trading)"
category: journal
markets: [us]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-09
metrics:
  closed_trades: 264
  wins: 94
  losses: 170
  win_rate_pct: 35.6
  avg_pnl_pct: -0.462
  best_pct: 8.82
  worst_pct: -5.05
  account: paper
  source: "FELPRA paper-trading ledger"
  profit_factor: 0.52
  payoff_ratio: 0.93
  short_contract: "short-display-v1"
  short_status: "not_connected"
ogImage: /og/journal/2026-12-09-us-journal-en--us--02_sad.jpg
altUrl: /journal/2026-12-09-us-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 264 | Coming soon |
| Win rate | 35.6% | Coming soon |
| Payoff ratio | 0.93 | Coming soon |
| Profit factor | 0.52 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 264 closed trades · win rate 35.6% · payoff ratio 0.93 · profit factor 0.52 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **264 closed trades**, win rate **35.6%**, expectancy **-0.46%** per trade.
- Profit factor **0.52** · avg win **+1.39%** vs avg loss **-1.49%** (R:R **0.93**).
- Best **+8.82%** / worst **-5.05%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 264 (94W / 170L) | |
| Win rate | 35.6% | 51.7% |
| Payoff ratio (avg win ÷ avg loss) | 0.93 | 1.81 |
| Expectancy / trade | -0.46% | 0% |
| Profit factor | 0.52 | 1.00 |
| Avg win / avg loss | +1.39% / -1.49% | |
| Best / worst | +8.82% / -5.05% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (win rate 1 ÷ (1 + payoff), payoff (1 − win rate) ÷ win rate). A reference line, not a grade.*


## Recap
What stays with me is how the losses piled up: roughly two of every three trades closed in the red. Taken one at a time, the damage was modest. The average loss ran only slightly larger than the average win, and the day gave back about -0.46% per trade. The count of losers is what carries the weight here. Against that, a handful of names travelled well beyond an ordinary winner, Datadog and Okta among them, along with Broadridge, and they stand apart from the rest of the book. Even so, they were too few to lift the day out of the red <img class="emoji-char" src="/characters/v2/us/face/02_sad.png" alt="Maine" />.

## For next time
Lennar was the deepest of the losers, closing at -5.05% after being held for 92.6h. Best Buy and JP Morgan Chase both ended at -3.78%. They took very different routes there, since Best Buy was held for under a day and JP Morgan for about four. The loss came out the same on both despite that gap in time <img class="emoji-char" src="/characters/v2/us/face/11_thinking.png" alt="Maine" />.

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Datadog, Inc.(DDOG)</td><td class="pnl">+8.82%</td><td>20.3h</td><td>12-08 03:40 → 12-09 00:00</td></tr><tr class="t-win"><td class="res">win</td><td>Okta, Inc.(OKTA)</td><td class="pnl">+8.75%</td><td>18.0h</td><td>12-08 05:50 → 12-08 23:50</td></tr><tr class="t-win"><td class="res">win</td><td>Broadridge Financial Solutions,(BR)</td><td class="pnl">+7.43%</td><td>117.2h</td><td>12-04 02:35 → 12-08 23:45</td></tr><tr class="t-win"><td class="res">win</td><td>Comcast Corporation(CMCSA)</td><td class="pnl">+7.19%</td><td>23.7h</td><td>12-08 00:00 → 12-08 23:40</td></tr><tr class="t-win"><td class="res">win</td><td>Fortinet, Inc.(FTNT)</td><td class="pnl">+7.13%</td><td>21.5h</td><td>12-08 03:30 → 12-09 01:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Lennar Corporation(LEN)</td><td class="pnl">-5.05%</td><td>92.6h</td><td>12-05 03:10 → 12-08 23:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Best Buy Co., Inc.(BBY)</td><td class="pnl">-3.78%</td><td>22.4h</td><td>12-08 01:15 → 12-08 23:40</td></tr><tr class="t-loss"><td class="res">loss</td><td>JP Morgan Chase & Co.(JPM)</td><td class="pnl">-3.78%</td><td>96.9h</td><td>12-04 23:50 → 12-09 00:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Stryker Corporation(SYK)</td><td class="pnl">-3.66%</td><td>115.7h</td><td>12-04 05:55 → 12-09 01:35</td></tr><tr class="t-loss"><td class="res">loss</td><td>Humana Inc.(HUM)</td><td class="pnl">-3.61%</td><td>91.2h</td><td>12-05 05:30 → 12-09 00:45</td></tr></tbody></table>
_P&L distribution (226 meaningful trades): min -5.05% · P25 -2.42% · median -0.44% · P75 +0.26% · max +8.82%_

**Full data** — all 264 closed trades: [CSV download](/data/journal/2026-12-09-us.csv) · or query live via [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>


**Related**
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-09 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
