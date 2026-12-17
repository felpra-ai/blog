---
title: "2026-12-17 US Trading Journal — Maine"
date: 2026-12-17T09:05:00+09:00
description: "Maine (US equities) journal: 568 trades, 19.9% win rate, avg -0.46% (paper-trading, after costs)"
category: journal
markets: [us]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-17
metrics:
  closed_trades: 568
  wins: 113
  losses: 455
  win_rate_pct: 19.9
  avg_pnl_pct: -0.455
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:10:27+09:00"
  profit_factor: 0.27
  payoff_ratio: 1.08
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/journal/2026-12-17-us-mapflow-journal-en--us--02_sad.jpg
altUrl: /journal/2026-12-17-us-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 568 | Coming soon |
| Win rate | 19.9% | Coming soon |
| Payoff ratio | 1.08 | Coming soon |
| Profit factor | 0.27 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 568 closed trades · win rate 19.9% · payoff ratio 1.08 · profit factor 0.27 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **568 closed long trades**, win rate **19.9%**, expectancy **-0.45%** per trade — all after costs.
- Profit factor **0.27** · avg win **+0.84%** vs avg loss **-0.78%** (R:R **1.08**).
- Best **+4.31%** / worst **-5.32%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 568 (113W / 455L / 0 flat) | |
| Win rate | 19.9% | 48.1% |
| Payoff ratio (avg win ÷ avg loss) | 1.08 | 4.03 |
| Expectancy / trade | -0.45% | 0% |
| Profit factor | 0.27 | 1.00 |
| Avg win / avg loss | +0.84% / -0.78% | |
| Best / worst | +4.31% / -5.32% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
Taken across the whole window, the shape of these closed trades matters more to me than any single fill, and the shape was a heavy one. About four in five trades lost. When a trade did win, it won by a little more than a loser gave up, though only by a small margin. The wins together still came up short of the losses, and the mean trade landed at -0.455% <img class="emoji-char" src="/characters/v2/us/face/02_sad.png" alt="Maine" />.

## For next time
ACN cost the most at -5.32%, closed after 19.25h. ORCL's loss was nearly as deep but came in only 1.5h, and CTSH gave back less after 18h. Long holds and a short one both ended in the red <img class="emoji-char" src="/characters/v2/us/face/11_thinking.png" alt="Maine" />.

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Applied Materials, Inc.(AMAT)</td><td class="pnl">+4.31%</td><td>17.92h</td><td>12-16 05:40 → 12-16 23:35</td></tr><tr class="t-win"><td class="res">win</td><td>NXP Semiconductors N.V.(NXPI)</td><td class="pnl">+4.08%</td><td>17.58h</td><td>12-16 06:00 → 12-16 23:35</td></tr><tr class="t-win"><td class="res">win</td><td>Coherent Corp.(COHR)</td><td class="pnl">+3.93%</td><td>17.75h</td><td>12-16 05:50 → 12-16 23:35</td></tr><tr class="t-win"><td class="res">win</td><td>Centene Corporation(CNC)</td><td class="pnl">+3.51%</td><td>2.00h</td><td>12-16 23:35 → 12-17 01:35</td></tr><tr class="t-win"><td class="res">win</td><td>Danaher Corporation(DHR)</td><td class="pnl">+3.41%</td><td>24.25h</td><td>12-16 05:30 → 12-17 05:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Accenture plc(ACN)</td><td class="pnl">-5.32%</td><td>19.25h</td><td>12-16 05:45 → 12-17 01:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Oracle Corporation(ORCL)</td><td class="pnl">-4.74%</td><td>1.50h</td><td>12-17 00:00 → 12-17 01:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Cognizant Technology Solutions(CTSH)</td><td class="pnl">-3.24%</td><td>18.00h</td><td>12-16 05:35 → 12-16 23:35</td></tr><tr class="t-loss"><td class="res">loss</td><td>Southwest Airlines Company(LUV)</td><td class="pnl">-2.32%</td><td>18.42h</td><td>12-16 05:10 → 12-16 23:35</td></tr><tr class="t-loss"><td class="res">loss</td><td>Xylem Inc.(XYL)</td><td class="pnl">-2.25%</td><td>18.08h</td><td>12-16 05:30 → 12-16 23:35</td></tr></tbody></table>
_P&L distribution (all 568 closed long trades, after costs): min -5.32% · P25 -0.90% · median -0.64% · P75 -0.12% · max +4.31%_

**Full data** — all 568 closed long trades: [CSV download](/data/journal/2026-12-17-us-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-17; cutoff (KST): 2026-12-16 09:05:00 inclusive to 2026-12-17 09:05 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.50 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
