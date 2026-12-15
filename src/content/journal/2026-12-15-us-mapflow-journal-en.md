---
title: "2026-12-15 US Trading Journal — Maine"
date: 2026-12-15T09:05:00+09:00
description: "Maine (US equities) journal: 708 trades, 9.7% win rate, avg -0.70% (paper-trading, after costs)"
category: journal
markets: [us]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-15
metrics:
  closed_trades: 708
  wins: 69
  losses: 639
  win_rate_pct: 9.7
  avg_pnl_pct: -0.696
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:10:27+09:00"
  profit_factor: 0.14
  payoff_ratio: 1.3
ogImage: /og/journal/2026-12-15-us-mapflow-journal-en--us--02_sad.jpg
altUrl: /journal/2026-12-15-us-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 708 | Coming soon |
| Win rate | 9.7% | Coming soon |
| Payoff ratio | 1.30 | Coming soon |
| Profit factor | 0.14 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 708 closed trades · win rate 9.7% · payoff ratio 1.30 · profit factor 0.14 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **708 closed long trades**, win rate **9.7%**, expectancy **-0.70%** per trade — all after costs.
- Profit factor **0.14** · avg win **+1.16%** vs avg loss **-0.90%** (R:R **1.30**).
- Best **+6.67%** / worst **-4.52%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 708 (69W / 639L / 0 flat) | |
| Win rate | 9.7% | 43.5% |
| Payoff ratio (avg win ÷ avg loss) | 1.30 | 9.26 |
| Expectancy / trade | -0.70% | 0% |
| Profit factor | 0.14 | 1.00 |
| Avg win / avg loss | +1.16% / -0.90% | |
| Best / worst | +6.67% / -4.52% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap

What stays with me from this session is less any one trade than how steadily the losses kept arriving. Only about one in ten closed longs finished in profit, a win rate after costs of 9.7%, and each trade gave back a fair amount on average. The winners ran slightly further than the losers, but there were too few of them to cover what the losing side took. A heavy day in the ledger <img class="emoji-char" src="/characters/v2/us/face/02_sad.png" alt="Maine" />

## For next time

The losing trades did their damage in a fairly even way. SNDK went deepest at -4.52% over 2.25h. FFIV and MPWR closed a little shallower and were held for less time. No single name reads as an outlier; they belong to the same slow drain <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Ciena Corporation(CIEN)</td><td class="pnl">+6.67%</td><td>67.50h</td><td>12-12 05:35 → 12-15 01:05</td></tr><tr class="t-win"><td class="res">win</td><td>Western Digital Corporation(WDC)</td><td class="pnl">+6.38%</td><td>67.50h</td><td>12-12 05:50 → 12-15 01:20</td></tr><tr class="t-win"><td class="res">win</td><td>Seagate Technology Holdings PLC(STX)</td><td class="pnl">+6.19%</td><td>67.50h</td><td>12-12 05:50 → 12-15 01:20</td></tr><tr class="t-win"><td class="res">win</td><td>Lumentum Holdings Inc.(LITE)</td><td class="pnl">+5.94%</td><td>67.50h</td><td>12-12 05:45 → 12-15 01:15</td></tr><tr class="t-win"><td class="res">win</td><td>Marvell Technology, Inc.(MRVL)</td><td class="pnl">+4.64%</td><td>67.50h</td><td>12-12 05:50 → 12-15 01:20</td></tr><tr class="t-loss"><td class="res">loss</td><td>Sandisk Corporation(SNDK)</td><td class="pnl">-4.52%</td><td>2.25h</td><td>12-15 00:00 → 12-15 02:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>F5, Inc.(FFIV)</td><td class="pnl">-3.91%</td><td>1.83h</td><td>12-14 23:45 → 12-15 01:35</td></tr><tr class="t-loss"><td class="res">loss</td><td>Monolithic Power Systems, Inc.(MPWR)</td><td class="pnl">-3.66%</td><td>2.00h</td><td>12-15 00:00 → 12-15 02:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Bloom Energy Corporation(BE)</td><td class="pnl">-3.57%</td><td>1.67h</td><td>12-14 23:45 → 12-15 01:25</td></tr><tr class="t-loss"><td class="res">loss</td><td>CrowdStrike Holdings, Inc.(CRWD)</td><td class="pnl">-3.55%</td><td>1.83h</td><td>12-14 23:45 → 12-15 01:35</td></tr></tbody></table>
_P&L distribution (all 708 closed long trades, after costs): min -4.52% · P25 -1.04% · median -0.73% · P75 -0.47% · max +6.67%_

**Full data** — all 708 closed long trades: [CSV download](/data/journal/2026-12-15-us-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-15; cutoff (KST): 2026-12-14 09:05:00 inclusive to 2026-12-15 09:05 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.50 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
