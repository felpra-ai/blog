---
title: "2026-12-15 Crypto Trading Journal — Bengal"
date: 2026-12-15T21:00:00+09:00
description: "Bengal (crypto) journal: 473 trades, 26.0% win rate, avg -1.01% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-15
metrics:
  closed_trades: 473
  wins: 123
  losses: 350
  win_rate_pct: 26.0
  avg_pnl_pct: -1.009
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:02:46+09:00"
  profit_factor: 0.37
  payoff_ratio: 1.07
ogImage: /og/journal/2026-12-15-crypto-mapflow-journal-en--crypto--02_sad.jpg
altUrl: /journal/2026-12-15-crypto-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 473 | Coming soon |
| Win rate | 26.0% | Coming soon |
| Payoff ratio | 1.07 | Coming soon |
| Profit factor | 0.37 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 473 closed trades · win rate 26.0% · payoff ratio 1.07 · profit factor 0.37 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **473 closed long trades**, win rate **26.0%**, expectancy **-1.01%** per trade — all after costs.
- Profit factor **0.37** · avg win **+2.33%** vs avg loss **-2.18%** (R:R **1.07**).
- Best **+34.02%** / worst **-14.80%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 473 (123W / 350L / 0 flat) | |
| Win rate | 26.0% | 48.4% |
| Payoff ratio (avg win ÷ avg loss) | 1.07 | 2.85 |
| Expectancy / trade | -1.01% | 0% |
| Profit factor | 0.37 | 1.00 |
| Avg win / avg loss | +2.33% / -2.18% | |
| Best / worst | +34.02% / -14.80% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
The losers came fast and kept coming. Roughly four in five trades closed red. The average trade gave back -1.009%. <img class="emoji-char" src="/characters/v2/crypto/face/02_sad.png" alt="Bengal" /> The winners did run a touch bigger than the losers, but only just. Added up, the wins still fell short of the losses.

## For next time
CFX cut deepest, down -14.80% after 8h. CHECK took a -10.51% hit inside 4h. TOWNS slid -9.71% over 5h. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Bedrock(BR)</td><td class="pnl">+34.02%</td><td>8.00h</td><td>12-15 00:30 → 12-15 08:30</td></tr><tr class="t-win"><td class="res">win</td><td>o1.exchange(O)</td><td class="pnl">+21.35%</td><td>8.00h</td><td>12-14 19:00 → 12-15 03:00</td></tr><tr class="t-win"><td class="res">win</td><td>DeAgentAI(AIA)</td><td class="pnl">+20.80%</td><td>8.00h</td><td>12-14 17:00 → 12-15 01:00</td></tr><tr class="t-win"><td class="res">win</td><td>o1.exchange(O)</td><td class="pnl">+15.92%</td><td>8.00h</td><td>12-15 04:00 → 12-15 12:00</td></tr><tr class="t-win"><td class="res">win</td><td>Checkmate(CHECK)</td><td class="pnl">+13.64%</td><td>2.00h</td><td>12-15 00:45 → 12-15 02:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Conflux Network(CFX)</td><td class="pnl">-14.80%</td><td>8.00h</td><td>12-14 20:00 → 12-15 04:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Checkmate(CHECK)</td><td class="pnl">-10.51%</td><td>4.00h</td><td>12-15 08:00 → 12-15 12:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>TOWNS</td><td class="pnl">-9.71%</td><td>5.00h</td><td>12-15 01:00 → 12-15 06:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>TOWNS</td><td class="pnl">-9.37%</td><td>8.00h</td><td>12-15 12:00 → 12-15 20:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Lorenzo Protocol(BANK)</td><td class="pnl">-9.27%</td><td>2.00h</td><td>12-15 14:15 → 12-15 16:15</td></tr></tbody></table>
_P&L distribution (all 473 closed long trades, after costs): min -14.80% · P25 -2.25% · median -0.99% · P75 +0.05% · max +34.02%_

**Full data** — all 473 closed long trades: [CSV download](/data/journal/2026-12-15-crypto-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-15; cutoff (KST): 2026-12-14 21:00:00 inclusive to 2026-12-15 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
