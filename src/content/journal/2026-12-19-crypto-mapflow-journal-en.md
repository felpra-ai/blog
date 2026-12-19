---
title: "2026-12-19 Crypto Trading Journal — Bengal"
date: 2026-12-19T21:00:00+09:00
description: "Bengal (crypto) journal: 846 trades, 52.1% win rate, avg +0.46% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-19
metrics:
  closed_trades: 846
  wins: 441
  losses: 405
  win_rate_pct: 52.1
  avg_pnl_pct: 0.462
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered+coin-short"
  public_from: "2026-12-11T18:02:46+09:00"
  profit_factor: 1.86
  payoff_ratio: 1.71
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/journal/2026-12-19-crypto-mapflow-journal-en--crypto--07_confident.jpg
altUrl: /journal/2026-12-19-crypto-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 846 | Coming soon |
| Win rate | 52.1% | Coming soon |
| Payoff ratio | 1.71 | Coming soon |
| Profit factor | 1.86 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 846 closed trades · win rate 52.1% · payoff ratio 1.71 · profit factor 1.86 — above 1.00, so total gains exceeded total losses in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **846 closed long trades**, win rate **52.1%**, expectancy **+0.46%** per trade — all after costs.
- Profit factor **1.86** · avg win **+1.92%** vs avg loss **-1.13%** (R:R **1.71**).
- Best **+45.71%** / worst **-20.76%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 846 (441W / 405L / 0 flat) | |
| Win rate | 52.1% | 37.0% |
| Payoff ratio (avg win ÷ avg loss) | 1.71 | 0.92 |
| Expectancy / trade | +0.46% | 0% |
| Profit factor | 1.86 | 1.00 |
| Avg win / avg loss | +1.92% / -1.13% | |
| Best / worst | +45.71% / -20.76% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
A bit more than half the trades won, and the winners ran bigger than the losers. That's the part I see first. Per trade, the book kept a little. The wins added up past the losses too. Small edge, but it's there.

## For next time
MMT stings most, at -20.76% with a 2h hold. CP gave up -11.49% over 6h. EDEN slipped -6.98% in 3h. Three different holds, all three in the red. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="Bengal" /> <img class="emoji-char" src="/characters/v2/crypto/face/11_thinking.png" alt="Bengal" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Lista DAO(LISTA)</td><td class="pnl">+45.71%</td><td>56.00h</td><td>12-17 00:00 → 12-19 08:00</td></tr><tr class="t-win"><td class="res">win</td><td>IQ</td><td class="pnl">+31.56%</td><td>36.00h</td><td>12-18 00:00 → 12-19 12:00</td></tr><tr class="t-win"><td class="res">win</td><td>Momentum(MMT)</td><td class="pnl">+18.24%</td><td>2.00h</td><td>12-19 01:30 → 12-19 03:30</td></tr><tr class="t-win"><td class="res">win</td><td>OpenEden(EDEN)</td><td class="pnl">+16.20%</td><td>2.00h</td><td>12-18 21:30 → 12-18 23:30</td></tr><tr class="t-win"><td class="res">win</td><td>Siacoin(SC)</td><td class="pnl">+11.70%</td><td>11.00h</td><td>12-19 03:00 → 12-19 14:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Momentum(MMT)</td><td class="pnl">-20.76%</td><td>2.00h</td><td>12-19 04:00 → 12-19 06:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Cluster Protocol(CP)</td><td class="pnl">-11.49%</td><td>6.00h</td><td>12-18 15:00 → 12-18 21:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>OpenEden(EDEN)</td><td class="pnl">-6.98%</td><td>3.00h</td><td>12-19 03:00 → 12-19 06:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Adappter Token(ADP)</td><td class="pnl">-6.02%</td><td>2.00h</td><td>12-19 00:30 → 12-19 02:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Kinetiq(KNTQ)</td><td class="pnl">-5.92%</td><td>5.50h</td><td>12-18 19:00 → 12-19 00:30</td></tr></tbody></table>
_P&L distribution (all 846 closed long trades, after costs): min -20.76% · P25 -0.74% · median +0.07% · P75 +1.19% · max +45.71%_

**Full data** — all 846 closed long trades: [CSV download](/data/journal/2026-12-19-crypto-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-19; cutoff (KST): 2026-12-18 21:00:00 inclusive to 2026-12-19 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> The crypto operating setting changed from the 2026-12-16 11:25 KST run (paper shorts added; a new policy version, still for validation and unregistered). Every long in this post closed under the new setting; it is not combined with posts from the previous setting.
