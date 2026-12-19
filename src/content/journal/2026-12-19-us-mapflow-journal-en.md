---
title: "2026-12-19 US Trading Journal — Maine"
date: 2026-12-19T09:05:00+09:00
description: "Maine (US equities) journal: 1287 trades, 29.0% win rate, avg -0.21% (paper-trading, after costs)"
category: journal
markets: [us]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-19
metrics:
  closed_trades: 1287
  wins: 373
  losses: 914
  win_rate_pct: 29.0
  avg_pnl_pct: -0.215
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:10:27+09:00"
  profit_factor: 0.59
  payoff_ratio: 1.44
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/journal/2026-12-19-us-mapflow-journal-en--us--02_sad.jpg
altUrl: /journal/2026-12-19-us-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 1287 | Coming soon |
| Win rate | 29.0% | Coming soon |
| Payoff ratio | 1.44 | Coming soon |
| Profit factor | 0.59 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 1287 closed trades · win rate 29.0% · payoff ratio 1.44 · profit factor 0.59 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **1287 closed long trades**, win rate **29.0%**, expectancy **-0.21%** per trade — all after costs.
- Profit factor **0.59** · avg win **+1.06%** vs avg loss **-0.74%** (R:R **1.44**).
- Best **+9.91%** / worst **-5.89%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 1287 (373W / 914L / 0 flat) | |
| Win rate | 29.0% | 40.9% |
| Payoff ratio (avg win ÷ avg loss) | 1.44 | 2.45 |
| Expectancy / trade | -0.21% | 0% |
| Profit factor | 0.59 | 1.00 |
| Avg win / avg loss | +1.06% / -0.74% | |
| Best / worst | +9.91% / -5.89% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
Seen as one ledger rather than a string of single trades, this one leaned toward its losers. About seven in ten trades lost, and per trade it gave back a little. <img class="emoji-char" src="/characters/v2/us/face/02_sad.png" alt="Maine" /> The winners ran somewhat larger than the losers, though the gap is small, and AXON stood at the head of them. Still, the sum of wins sat below the sum of losses.

## For next time
NKE was the deepest of the notable losses at -5.89%, held for 17.67 hours. STX and WDC sat beside it with lighter losses, each closed after 0.25 hours. Both very long and very short holds appear on this short list. <img class="emoji-char" src="/characters/v2/us/face/11_thinking.png" alt="Maine" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Axon Enterprise, Inc.(AXON)</td><td class="pnl">+9.91%</td><td>28.00h</td><td>12-18 00:30 → 12-19 04:30</td></tr><tr class="t-win"><td class="res">win</td><td>Norwegian Cruise Line Holdings(NCLH)</td><td class="pnl">+7.53%</td><td>19.50h</td><td>12-18 04:50 → 12-19 00:20</td></tr><tr class="t-win"><td class="res">win</td><td>Carnival Corporation Ltd.(CCL)</td><td class="pnl">+7.49%</td><td>23.00h</td><td>12-18 06:00 → 12-19 05:00</td></tr><tr class="t-win"><td class="res">win</td><td>Palantir Technologies Inc.(PLTR)</td><td class="pnl">+6.76%</td><td>27.00h</td><td>12-18 00:00 → 12-19 03:00</td></tr><tr class="t-win"><td class="res">win</td><td>Robinhood Markets, Inc.(HOOD)</td><td class="pnl">+6.10%</td><td>25.50h</td><td>12-17 23:45 → 12-19 01:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>Nike, Inc.(NKE)</td><td class="pnl">-5.89%</td><td>17.67h</td><td>12-18 06:00 → 12-18 23:40</td></tr><tr class="t-loss"><td class="res">loss</td><td>Seagate Technology Holdings PLC(STX)</td><td class="pnl">-4.44%</td><td>0.25h</td><td>12-18 23:45 → 12-19 00:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Western Digital Corporation(WDC)</td><td class="pnl">-4.12%</td><td>0.25h</td><td>12-18 23:45 → 12-19 00:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Coherent Corp.(COHR)</td><td class="pnl">-3.06%</td><td>0.50h</td><td>12-18 23:45 → 12-19 00:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>KLA Corporation(KLAC)</td><td class="pnl">-2.69%</td><td>18.00h</td><td>12-18 06:00 → 12-19 00:00</td></tr></tbody></table>
_P&L distribution (all 1287 closed long trades, after costs): min -5.89% · P25 -0.82% · median -0.51% · P75 +0.21% · max +9.91%_

**Full data** — all 1287 closed long trades: [CSV download](/data/journal/2026-12-19-us-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-19; cutoff (KST): 2026-12-18 09:05:00 inclusive to 2026-12-19 09:05 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.50 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
