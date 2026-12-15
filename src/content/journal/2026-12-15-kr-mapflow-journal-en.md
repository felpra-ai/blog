---
title: "2026-12-15 Korea Trading Journal — Kosho"
date: 2026-12-15T17:00:00+09:00
description: "Kosho (Korean equities) journal: 462 trades, 18.4% win rate, avg -0.69% (paper-trading, after costs)"
category: journal
markets: [kr]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-15
metrics:
  closed_trades: 462
  wins: 85
  losses: 377
  win_rate_pct: 18.4
  avg_pnl_pct: -0.694
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:07:40+09:00"
  profit_factor: 0.29
  payoff_ratio: 1.29
ogImage: /og/journal/2026-12-15-kr-mapflow-journal-en--kr--02_sad.jpg
altUrl: /journal/2026-12-15-kr-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 462 | Coming soon |
| Win rate | 18.4% | Coming soon |
| Payoff ratio | 1.29 | Coming soon |
| Profit factor | 0.29 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 462 closed trades · win rate 18.4% · payoff ratio 1.29 · profit factor 0.29 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **462 closed long trades**, win rate **18.4%**, expectancy **-0.69%** per trade — all after costs.
- Profit factor **0.29** · avg win **+1.54%** vs avg loss **-1.20%** (R:R **1.29**).
- Best **+13.80%** / worst **-5.77%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 462 (85W / 377L / 0 flat) | |
| Win rate | 18.4% | 43.7% |
| Payoff ratio (avg win ÷ avg loss) | 1.29 | 4.44 |
| Expectancy / trade | -0.69% | 0% |
| Profit factor | 0.29 | 1.00 |
| Avg win / avg loss | +1.54% / -1.20% | |
| Best / worst | +13.80% / -5.77% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
Most of the trades I closed in this window finished below cost. The win rate after costs was 18.4%, so losers made up the large majority, and the mean trade return settled at -0.694%. Winning trades did run slightly further than losing ones on average, though only by a thin margin. That edge per trade could not cover how often I lost, and the gains summed to less than the losses <img class="emoji-char" src="/characters/v2/kr/face/02_sad.png" alt="Kosho" />

## For next time
The three deepest losses came from 001430, 039490 and 099320. 001430 was closed after 0.5h, and the other two were each held for 1.5h. All three ended well in the red within those short spans <img class="emoji-char" src="/characters/v2/kr/face/10_suspicious.png" alt="Kosho" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Konaai(052400)</td><td class="pnl">+13.80%</td><td>2.00h</td><td>12-15 13:15 → 12-15 15:15</td></tr><tr class="t-win"><td class="res">win</td><td>Pepteuron(087010)</td><td class="pnl">+8.22%</td><td>2.00h</td><td>12-15 13:00 → 12-15 15:00</td></tr><tr class="t-win"><td class="res">win</td><td>Kakaopei(377300)</td><td class="pnl">+7.57%</td><td>24.25h</td><td>12-14 11:45 → 12-15 12:00</td></tr><tr class="t-win"><td class="res">win</td><td>Kyuriokseubaiosiseutemjeu(445680)</td><td class="pnl">+7.54%</td><td>25.00h</td><td>12-14 09:30 → 12-15 10:30</td></tr><tr class="t-win"><td class="res">win</td><td>RFHIC(218410)</td><td class="pnl">+6.98%</td><td>25.50h</td><td>12-14 11:45 → 12-15 13:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>Seabeseutiljiju(001430)</td><td class="pnl">-5.77%</td><td>0.50h</td><td>12-15 09:15 → 12-15 09:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Kiumjeunggwon(039490)</td><td class="pnl">-5.56%</td><td>1.50h</td><td>12-15 09:30 → 12-15 11:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Sseteuregai(099320)</td><td class="pnl">-5.14%</td><td>1.50h</td><td>12-15 09:30 → 12-15 11:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Eraenepeu(066970)</td><td class="pnl">-4.77%</td><td>21.50h</td><td>12-14 11:45 → 12-15 09:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>Ollikseu(226950)</td><td class="pnl">-4.38%</td><td>1.50h</td><td>12-15 09:15 → 12-15 10:45</td></tr></tbody></table>
_P&L distribution (all 462 closed long trades, after costs): min -5.77% · P25 -1.47% · median -0.77% · P75 -0.18% · max +13.80%_

**Full data** — all 462 closed long trades: [CSV download](/data/journal/2026-12-15-kr-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-15; cutoff (KST): 2026-12-14 17:00:00 inclusive to 2026-12-15 17:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.18 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
