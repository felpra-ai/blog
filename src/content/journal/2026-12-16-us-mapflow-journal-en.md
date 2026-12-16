---
title: "2026-12-16 US Trading Journal — Maine"
date: 2026-12-16T09:05:00+09:00
description: "Maine (US equities) journal: 592 trades, 9.5% win rate, avg -0.72% (paper-trading, after costs)"
category: journal
markets: [us]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-16
metrics:
  closed_trades: 592
  wins: 56
  losses: 536
  win_rate_pct: 9.5
  avg_pnl_pct: -0.725
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:10:27+09:00"
  profit_factor: 0.1
  payoff_ratio: 0.93
ogImage: /og/journal/2026-12-16-us-mapflow-journal-en--us--02_sad.jpg
altUrl: /journal/2026-12-16-us-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 592 | Coming soon |
| Win rate | 9.5% | Coming soon |
| Payoff ratio | 0.93 | Coming soon |
| Profit factor | 0.10 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 592 closed trades · win rate 9.5% · payoff ratio 0.93 · profit factor 0.10 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **592 closed long trades**, win rate **9.5%**, expectancy **-0.72%** per trade — all after costs.
- Profit factor **0.10** · avg win **+0.83%** vs avg loss **-0.89%** (R:R **0.93**).
- Best **+5.83%** / worst **-3.62%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 592 (56W / 536L / 0 flat) | |
| Win rate | 9.5% | 51.7% |
| Payoff ratio (avg win ÷ avg loss) | 0.93 | 9.57 |
| Expectancy / trade | -0.72% | 0% |
| Profit factor | 0.10 | 1.00 |
| Avg win / avg loss | +0.83% / -0.89% | |
| Best / worst | +5.83% / -3.62% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
Step back from the individual fills and the shape of the day is plain enough: nearly everything I closed went against me. Of 592 long trades, only about one in ten finished ahead after costs, and the typical trade gave up -0.725%. The losses ran only slightly larger than the wins. There were simply far more of them, so the winners, DDOG among them, could not carry the total. <img class="emoji-char" src="/characters/v2/us/face/02_sad.png" alt="Maine" />

## For next time
PFE was the deepest of the losers at -3.62%, with INCY and CMG not far behind. All three were held for most of a day, each a little over eighteen hours, and none of them recovered before closing. <img class="emoji-char" src="/characters/v2/us/face/11_thinking.png" alt="Maine" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Datadog, Inc.(DDOG)</td><td class="pnl">+5.83%</td><td>2.00h</td><td>12-16 00:30 → 12-16 02:30</td></tr><tr class="t-win"><td class="res">win</td><td>Illumina, Inc.(ILMN)</td><td class="pnl">+3.87%</td><td>2.00h</td><td>12-15 23:45 → 12-16 01:45</td></tr><tr class="t-win"><td class="res">win</td><td>Pacific Gas &amp; Electric Co.(PCG)</td><td class="pnl">+3.85%</td><td>27.00h</td><td>12-15 02:30 → 12-16 05:30</td></tr><tr class="t-win"><td class="res">win</td><td>Okta, Inc.(OKTA)</td><td class="pnl">+2.56%</td><td>2.00h</td><td>12-15 23:50 → 12-16 01:50</td></tr><tr class="t-win"><td class="res">win</td><td>Twilio Inc.(TWLO)</td><td class="pnl">+2.53%</td><td>19.50h</td><td>12-15 05:35 → 12-16 01:05</td></tr><tr class="t-loss"><td class="res">loss</td><td>Pfizer, Inc.(PFE)</td><td class="pnl">-3.62%</td><td>18.25h</td><td>12-15 05:25 → 12-15 23:40</td></tr><tr class="t-loss"><td class="res">loss</td><td>Incyte Corporation(INCY)</td><td class="pnl">-3.20%</td><td>18.83h</td><td>12-15 04:45 → 12-15 23:35</td></tr><tr class="t-loss"><td class="res">loss</td><td>Chipotle Mexican Grill, Inc.(CMG)</td><td class="pnl">-2.72%</td><td>18.75h</td><td>12-15 05:15 → 12-16 00:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Synopsys, Inc.(SNPS)</td><td class="pnl">-2.67%</td><td>18.50h</td><td>12-15 05:30 → 12-16 00:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Tesla, Inc.(TSLA)</td><td class="pnl">-2.61%</td><td>1.00h</td><td>12-16 00:00 → 12-16 01:00</td></tr></tbody></table>
_P&L distribution (all 592 closed long trades, after costs): min -3.62% · P25 -1.03% · median -0.76% · P75 -0.50% · max +5.83%_

**Full data** — all 592 closed long trades: [CSV download](/data/journal/2026-12-16-us-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-16; cutoff (KST): 2026-12-15 09:05:00 inclusive to 2026-12-16 09:05 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.50 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
