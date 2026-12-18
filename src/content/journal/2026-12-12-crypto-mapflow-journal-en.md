---
title: "2026-12-12 Crypto Trading Journal — Bengal"
date: 2026-12-12T21:00:00+09:00
description: "Bengal (crypto) journal: 508 trades, 30.5% win rate, avg -0.65% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-12
metrics:
  closed_trades: 508
  wins: 155
  losses: 353
  win_rate_pct: 30.5
  avg_pnl_pct: -0.654
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:02:46+09:00"
  pre_public: 22
  held_for_check: 28
  profit_factor: 0.44
  payoff_ratio: 1.01
updated: 2026-12-19T01:03:39+09:00
ogImage: /og/journal/2026-12-12-crypto-mapflow-journal-en--crypto--02_sad.jpg
altUrl: /journal/2026-12-12-crypto-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 508 | Coming soon |
| Win rate | 30.5% | Coming soon |
| Payoff ratio | 1.01 | Coming soon |
| Profit factor | 0.44 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 508 closed trades · win rate 30.5% · payoff ratio 1.01 · profit factor 0.44 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **508 closed long trades**, win rate **30.5%**, expectancy **-0.65%** per trade — all after costs.
- Profit factor **0.44** · avg win **+1.71%** vs avg loss **-1.69%** (R:R **1.01**).
- Best **+29.75%** / worst **-19.13%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 508 (155W / 353L / 0 flat) | |
| Win rate | 30.5% | 49.7% |
| Payoff ratio (avg win ÷ avg loss) | 1.01 | 2.28 |
| Expectancy / trade | -0.65% | 0% |
| Profit factor | 0.44 | 1.00 |
| Avg win / avg loss | +1.71% / -1.69% | |
| Best / worst | +29.75% / -19.13% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap

After costs, the 508 closed long trades ended 155 in profit and 353 in a loss. The win rate was 30.5% and the mean trade return -0.654%. The largest win was TFUEL +29.75%.

## For next time

The largest losses after costs were STRAX -19.13% (held 2h), BTW -19.00% (held 0.75h), TRUST -13.30% (held 2h).

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>TFUEL</td><td class="pnl">+29.75%</td><td>11.50h</td><td>12-12 02:00 → 12-12 13:30</td></tr><tr class="t-win"><td class="res">win</td><td>Boundless(ZKC)</td><td class="pnl">+13.22%</td><td>8.00h</td><td>12-11 21:30 → 12-12 05:30</td></tr><tr class="t-win"><td class="res">win</td><td>PONS</td><td class="pnl">+9.92%</td><td>8.00h</td><td>12-12 09:30 → 12-12 17:30</td></tr><tr class="t-win"><td class="res">win</td><td>Intuition(TRUST)</td><td class="pnl">+9.54%</td><td>2.00h</td><td>12-11 19:00 → 12-11 21:00</td></tr><tr class="t-win"><td class="res">win</td><td>CAP</td><td class="pnl">+6.75%</td><td>8.00h</td><td>12-12 00:00 → 12-12 08:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Xertra(STRAX)</td><td class="pnl">-19.13%</td><td>2.00h</td><td>12-12 05:45 → 12-12 07:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Bitway(BTW)</td><td class="pnl">-19.00%</td><td>0.75h</td><td>12-12 12:30 → 12-12 13:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>Intuition(TRUST)</td><td class="pnl">-13.30%</td><td>2.00h</td><td>12-11 21:30 → 12-11 23:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>PONKE</td><td class="pnl">-11.31%</td><td>4.00h</td><td>12-12 16:00 → 12-12 20:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>PONKE</td><td class="pnl">-11.03%</td><td>2.00h</td><td>12-12 00:30 → 12-12 02:30</td></tr></tbody></table>
_P&L distribution (all 508 closed long trades, after costs): min -19.13% · P25 -1.64% · median -0.64% · P75 +0.24% · max +29.75%_

**Full data** — all 508 closed long trades: [CSV download](/data/journal/2026-12-12-crypto-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-12; cutoff (KST): 2026-12-11 21:00:00 inclusive to 2026-12-12 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> Only longs entered after the first public run (2026-12-11 18:02:46 KST) are included; trades entered before it are left out even if they closed in this window. Previous-ledger trades are not included here.

> 28 trades entered right after the first public run are held back while their decision time is checked against the main ledger; they will be added by a correction if confirmed.

> **2026-12-14 correction**: The first version (2026-12-13 23:46 KST) showed returns before costs and only 508 of the closed trades. Recomputed from the designated ledger view.

> **2026-12-14 correction**: Scope aligned to longs entered after the first public run (2026-12-11 18:02:46 KST) whose check is complete. The previous version (2026-12-14 00:05 KST, 558 trades) included 22 trades entered before that time and closed in this window. 28 trades whose decision time is still being checked are held back; this version has 508. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> **2026-12-19 correction**: Restored the long/short comparison, overall recap, tab metrics, notable trades and return distribution. The ledger and CSV are unchanged. The URL is unchanged.
