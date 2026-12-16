---
title: "2026-12-16 Korea Trading Journal — Kosho"
date: 2026-12-16T17:00:00+09:00
description: "Kosho (Korean equities) journal: 844 trades, 29.3% win rate, avg -0.46% (paper-trading, after costs)"
category: journal
markets: [kr]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-16
metrics:
  closed_trades: 844
  wins: 247
  losses: 597
  win_rate_pct: 29.3
  avg_pnl_pct: -0.458
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:07:40+09:00"
  profit_factor: 0.49
  payoff_ratio: 1.17
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
updated: 2026-12-16T17:59:04+09:00
ogImage: /og/journal/2026-12-16-kr-mapflow-journal-en--kr--02_sad.jpg
altUrl: /journal/2026-12-16-kr-mapflow-journal/
altLang: ko
---

> **2026-12-16 correction**: The recap said 'roughly two in three' of the closed trades lost, which understated the actual share (597 of 844 losers = 70.7%); it now reads 'about seven in ten' (first version 2026-12-16 17:02 KST). The totals, table and CSV are unchanged.

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 844 | Coming soon |
| Win rate | 29.3% | Coming soon |
| Payoff ratio | 1.17 | Coming soon |
| Profit factor | 0.49 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 844 closed trades · win rate 29.3% · payoff ratio 1.17 · profit factor 0.49 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **844 closed long trades**, win rate **29.3%**, expectancy **-0.46%** per trade — all after costs.
- Profit factor **0.49** · avg win **+1.48%** vs avg loss **-1.26%** (R:R **1.17**).
- Best **+12.83%** / worst **-13.46%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 844 (247W / 597L / 0 flat) | |
| Win rate | 29.3% | 46.0% |
| Payoff ratio (avg win ÷ avg loss) | 1.17 | 2.42 |
| Expectancy / trade | -0.46% | 0% |
| Profit factor | 0.49 | 1.00 |
| Avg win / avg loss | +1.48% / -1.26% | |
| Best / worst | +12.83% / -13.46% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
Losing trades outnumbered winning ones by a wide margin in this window, and that is where I begin. Of the 844 closed long trades, about seven in ten ended below cost. Each winner, on average, earned slightly more than each loser gave up. The margin between the two was small, however, and it could not cover the much larger count of losses. Taken together, the losses outweighed the gains, and the typical trade closed at -0.458% <img class="emoji-char" src="/characters/v2/kr/face/10_suspicious.png" alt="Kosho" />

The winners still deserve a fair account. 101730, 100790 and 053800 each closed with a solid gain. They were a minority of the ledger, and I record them as such.

## For next time
In the losing trades, 140860 stands out with the deepest loss, at -13.46%. 042000 and 000150 also gave up a considerable amount, though less than 140860. All three were held for 18h before closing <img class="emoji-char" src="/characters/v2/kr/face/02_sad.png" alt="Kosho" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Wimeideumaekseu(101730)</td><td class="pnl">+12.83%</td><td>26.50h</td><td>12-15 13:00 → 12-16 15:30</td></tr><tr class="t-win"><td class="res">win</td><td>Miraeesetbencheotuja(100790)</td><td class="pnl">+9.18%</td><td>2.00h</td><td>12-16 09:20 → 12-16 11:20</td></tr><tr class="t-win"><td class="res">win</td><td>Anraep(053800)</td><td class="pnl">+8.33%</td><td>19.58h</td><td>12-15 14:10 → 12-16 09:45</td></tr><tr class="t-win"><td class="res">win</td><td>SFABandoche(036540)</td><td class="pnl">+7.74%</td><td>5.00h</td><td>12-16 10:00 → 12-16 15:00</td></tr><tr class="t-win"><td class="res">win</td><td>Samhyeon(437730)</td><td class="pnl">+6.67%</td><td>19.58h</td><td>12-15 13:40 → 12-16 09:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>Pakeusiseutemseu(140860)</td><td class="pnl">-13.46%</td><td>18.00h</td><td>12-15 15:10 → 12-16 09:10</td></tr><tr class="t-loss"><td class="res">loss</td><td>Kape24(042000)</td><td class="pnl">-6.78%</td><td>18.00h</td><td>12-15 15:10 → 12-16 09:10</td></tr><tr class="t-loss"><td class="res">loss</td><td>Dusan(000150)</td><td class="pnl">-5.74%</td><td>18.00h</td><td>12-15 15:10 → 12-16 09:10</td></tr><tr class="t-loss"><td class="res">loss</td><td>Dusanrobotikseu(454910)</td><td class="pnl">-5.27%</td><td>18.75h</td><td>12-15 14:20 → 12-16 09:05</td></tr><tr class="t-loss"><td class="res">loss</td><td>Miraeesetjeunggwon(006800)</td><td class="pnl">-5.08%</td><td>18.00h</td><td>12-15 15:10 → 12-16 09:10</td></tr></tbody></table>
_P&L distribution (all 844 closed long trades, after costs): min -13.46% · P25 -1.31% · median -0.56% · P75 +0.19% · max +12.83%_

**Full data** — all 844 closed long trades: [CSV download](/data/journal/2026-12-16-kr-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-16; cutoff (KST): 2026-12-15 17:00:00 inclusive to 2026-12-16 17:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.18 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
