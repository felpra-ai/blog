---
title: "2026-12-18 Korea Trading Journal — Kosho"
date: 2026-12-18T17:00:00+09:00
description: "Kosho (Korean equities) journal: 905 trades, 34.4% win rate, avg +0.03% (paper-trading, after costs)"
category: journal
markets: [kr]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-18
metrics:
  closed_trades: 905
  wins: 311
  losses: 594
  win_rate_pct: 34.4
  avg_pnl_pct: 0.031
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:07:40+09:00"
  profit_factor: 1.06
  payoff_ratio: 2.03
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/journal/2026-12-18-kr-mapflow-journal-en--kr--01_joy.jpg
altUrl: /journal/2026-12-18-kr-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 905 | Coming soon |
| Win rate | 34.4% | Coming soon |
| Payoff ratio | 2.03 | Coming soon |
| Profit factor | 1.06 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 905 closed trades · win rate 34.4% · payoff ratio 2.03 · profit factor 1.06 — above 1.00, so total gains exceeded total losses in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **905 closed long trades**, win rate **34.4%**, expectancy **+0.03%** per trade — all after costs.
- Profit factor **1.06** · avg win **+1.48%** vs avg loss **-0.73%** (R:R **2.03**).
- Best **+26.13%** / worst **-3.82%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 905 (311W / 594L / 0 flat) | |
| Win rate | 34.4% | 33.0% |
| Payoff ratio (avg win ÷ avg loss) | 2.03 | 1.91 |
| Expectancy / trade | +0.03% | 0% |
| Profit factor | 1.06 | 1.00 |
| Avg win / avg loss | +1.48% / -0.73% | |
| Best / worst | +26.13% / -3.82% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
The losing trades came up far more often than the winning ones in this ledger. Nearly two in three trades lost. Even so, the mean trade return settled at +0.031%, close to break-even per trade. The average win was larger than the average loss, and the sum of wins was larger than the sum of losses, so the winners carried more weight than their number alone would show.

## For next time
445680 had the deepest loss at -3.82%, held for 0.33h. 060250 and 281740 lost by similar amounts. Among the three, 060250 was held the longest, at 1.42h, while 281740 sat between the other two in holding time. <img class="emoji-char" src="/characters/v2/kr/face/11_thinking.png" alt="Kosho" /> The losses sit close together in size, though the holding hours vary. <img class="emoji-char" src="/characters/v2/kr/face/10_suspicious.png" alt="Kosho" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Daudeita(032190)</td><td class="pnl">+26.13%</td><td>19.58h</td><td>12-17 15:05 → 12-18 10:40</td></tr><tr class="t-win"><td class="res">win</td><td>Runit(328130)</td><td class="pnl">+9.01%</td><td>21.00h</td><td>12-17 12:15 → 12-18 09:15</td></tr><tr class="t-win"><td class="res">win</td><td>Hansaem(009240)</td><td class="pnl">+8.46%</td><td>2.00h</td><td>12-18 09:05 → 12-18 11:05</td></tr><tr class="t-win"><td class="res">win</td><td>Samseonghwajae(000810)</td><td class="pnl">+8.14%</td><td>42.50h</td><td>12-16 15:30 → 12-18 10:00</td></tr><tr class="t-win"><td class="res">win</td><td>Boronoi(310210)</td><td class="pnl">+7.97%</td><td>2.00h</td><td>12-18 09:15 → 12-18 11:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>Kyuriokseubaiosiseutemjeu(445680)</td><td class="pnl">-3.82%</td><td>0.33h</td><td>12-18 10:20 → 12-18 10:40</td></tr><tr class="t-loss"><td class="res">loss</td><td>NHN KCP(060250)</td><td class="pnl">-3.79%</td><td>1.42h</td><td>12-18 09:15 → 12-18 10:40</td></tr><tr class="t-loss"><td class="res">loss</td><td>Reikeumeotirieoljeu(281740)</td><td class="pnl">-3.44%</td><td>0.75h</td><td>12-18 09:45 → 12-18 10:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Samseongeseudieseu(018260)</td><td class="pnl">-3.25%</td><td>18.50h</td><td>12-17 15:00 → 12-18 09:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Yujintekeu(084370)</td><td class="pnl">-3.17%</td><td>0.50h</td><td>12-18 10:00 → 12-18 10:30</td></tr></tbody></table>
_P&L distribution (all 905 closed long trades, after costs): min -3.82% · P25 -0.74% · median -0.31% · P75 +0.28% · max +26.13%_

**Full data** — all 905 closed long trades: [CSV download](/data/journal/2026-12-18-kr-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-18; cutoff (KST): 2026-12-17 17:00:00 inclusive to 2026-12-18 17:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.18 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
