---
title: "2026-12-18 US Trading Journal — Maine"
date: 2026-12-18T09:05:00+09:00
description: "Maine (US equities) journal: 953 trades, 29.8% win rate, avg +0.10% (paper-trading, after costs)"
category: journal
markets: [us]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-18
metrics:
  closed_trades: 953
  wins: 284
  losses: 669
  win_rate_pct: 29.8
  avg_pnl_pct: 0.1
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:10:27+09:00"
  profit_factor: 1.21
  payoff_ratio: 2.86
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/journal/2026-12-18-us-mapflow-journal-en--us--01_joy.jpg
altUrl: /journal/2026-12-18-us-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 953 | Coming soon |
| Win rate | 29.8% | Coming soon |
| Payoff ratio | 2.86 | Coming soon |
| Profit factor | 1.21 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 953 closed trades · win rate 29.8% · payoff ratio 2.86 · profit factor 1.21 — above 1.00, so total gains exceeded total losses in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **953 closed long trades**, win rate **29.8%**, expectancy **+0.10%** per trade — all after costs.
- Profit factor **1.21** · avg win **+1.91%** vs avg loss **-0.67%** (R:R **2.86**).
- Best **+16.05%** / worst **-5.07%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 953 (284W / 669L / 0 flat) | |
| Win rate | 29.8% | 25.9% |
| Payoff ratio (avg win ÷ avg loss) | 2.86 | 2.36 |
| Expectancy / trade | +0.10% | 0% |
| Profit factor | 1.21 | 1.00 |
| Avg win / avg loss | +1.91% / -0.67% | |
| Best / worst | +16.05% / -5.07% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap

After costs, the 953 closed long trades ended 284 in profit and 669 in a loss. The win rate was 29.8% and the mean trade return +0.100%. The largest win was LITE +16.05%.

## For next time

The largest losses after costs were STLD -5.07% (held 17.92h), APP -3.41% (held 0.25h), MRNA -3.24% (held 1.25h).

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Lumentum Holdings Inc.(LITE)</td><td class="pnl">+16.05%</td><td>28.50h</td><td>12-17 01:30 → 12-18 06:00</td></tr><tr class="t-win"><td class="res">win</td><td>Moderna, Inc.(MRNA)</td><td class="pnl">+13.28%</td><td>19.75h</td><td>12-17 04:00 → 12-17 23:45</td></tr><tr class="t-win"><td class="res">win</td><td>Seagate Technology Holdings PLC(STX)</td><td class="pnl">+13.09%</td><td>22.50h</td><td>12-17 01:15 → 12-17 23:45</td></tr><tr class="t-win"><td class="res">win</td><td>Super Micro Computer, Inc.(SMCI)</td><td class="pnl">+12.73%</td><td>25.50h</td><td>12-17 01:15 → 12-18 02:45</td></tr><tr class="t-win"><td class="res">win</td><td>Dell Technologies Inc.(DELL)</td><td class="pnl">+11.59%</td><td>25.50h</td><td>12-17 01:15 → 12-18 02:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Steel Dynamics, Inc.(STLD)</td><td class="pnl">-5.07%</td><td>17.92h</td><td>12-17 05:45 → 12-17 23:40</td></tr><tr class="t-loss"><td class="res">loss</td><td>Applovin Corporation(APP)</td><td class="pnl">-3.41%</td><td>0.25h</td><td>12-17 23:45 → 12-18 00:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Moderna, Inc.(MRNA)</td><td class="pnl">-3.24%</td><td>1.25h</td><td>12-18 02:15 → 12-18 03:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Akamai Technologies, Inc.(AKAM)</td><td class="pnl">-3.18%</td><td>1.08h</td><td>12-17 23:45 → 12-18 00:50</td></tr><tr class="t-loss"><td class="res">loss</td><td>Nordson Corporation(NDSN)</td><td class="pnl">-2.64%</td><td>0.50h</td><td>12-18 00:30 → 12-18 01:00</td></tr></tbody></table>
_P&L distribution (all 953 closed long trades, after costs): min -5.07% · P25 -0.72% · median -0.43% · P75 +0.21% · max +16.05%_

**Full data** — all 953 closed long trades: [CSV download](/data/journal/2026-12-18-us-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-18; cutoff (KST): 2026-12-17 09:05:00 inclusive to 2026-12-18 09:05 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.50 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
