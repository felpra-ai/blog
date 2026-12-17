---
title: "2026-12-17 Korea Trading Journal — Kosho"
date: 2026-12-17T17:00:00+09:00
description: "Kosho (Korean equities) journal: 659 trades, 28.8% win rate, avg -0.10% (paper-trading, after costs)"
category: journal
markets: [kr]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-17
metrics:
  closed_trades: 659
  wins: 190
  losses: 469
  win_rate_pct: 28.8
  avg_pnl_pct: -0.101
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:07:40+09:00"
  profit_factor: 0.82
  payoff_ratio: 2.02
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/journal/2026-12-17-kr-mapflow-journal-en--kr--02_sad.jpg
altUrl: /journal/2026-12-17-kr-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 659 | Coming soon |
| Win rate | 28.8% | Coming soon |
| Payoff ratio | 2.02 | Coming soon |
| Profit factor | 0.82 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 659 closed trades · win rate 28.8% · payoff ratio 2.02 · profit factor 0.82 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **659 closed long trades**, win rate **28.8%**, expectancy **-0.10%** per trade — all after costs.
- Profit factor **0.82** · avg win **+1.60%** vs avg loss **-0.79%** (R:R **2.02**).
- Best **+19.08%** / worst **-4.10%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 659 (190W / 469L / 0 flat) | |
| Win rate | 28.8% | 33.1% |
| Payoff ratio (avg win ÷ avg loss) | 2.02 | 2.47 |
| Expectancy / trade | -0.10% | 0% |
| Profit factor | 0.82 | 1.00 |
| Avg win / avg loss | +1.60% / -0.79% | |
| Best / worst | +19.08% / -4.10% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
The frequency of losing positions outpaced the successful ones during this period. I observed that a little over seven in ten trades lost, and while the average win was larger than the average loss, the sum of wins remained smaller than the sum of losses. The mean trade return was -0.101% <img class="emoji-char" src="/characters/v2/kr/face/10_suspicious.png" alt="Kosho" />

## For next time
The data shows 475830 lost 4.10% over a 2h duration. 052400 lost 4.07% in 0.5h, and 445680 lost 3.89% in 0.25h. <img class="emoji-char" src="/characters/v2/kr/face/02_sad.png" alt="Kosho" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Hyeondaehaesang(001450)</td><td class="pnl">+19.08%</td><td>26.00h</td><td>12-16 12:00 → 12-17 14:00</td></tr><tr class="t-win"><td class="res">win</td><td>Teseu(095610)</td><td class="pnl">+14.65%</td><td>25.50h</td><td>12-16 13:45 → 12-17 15:15</td></tr><tr class="t-win"><td class="res">win</td><td>Pieseukei(319660)</td><td class="pnl">+13.95%</td><td>25.50h</td><td>12-16 09:45 → 12-17 11:15</td></tr><tr class="t-win"><td class="res">win</td><td>Hanhwasaengmyeong(088350)</td><td class="pnl">+11.58%</td><td>25.50h</td><td>12-16 09:45 → 12-17 11:15</td></tr><tr class="t-win"><td class="res">win</td><td>WonikIPS(240810)</td><td class="pnl">+11.37%</td><td>25.50h</td><td>12-16 10:00 → 12-17 11:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Oreumterapyutik(475830)</td><td class="pnl">-4.10%</td><td>2.00h</td><td>12-17 09:15 → 12-17 11:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>Konaai(052400)</td><td class="pnl">-4.07%</td><td>0.50h</td><td>12-17 09:30 → 12-17 10:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Kyuriokseubaiosiseutemjeu(445680)</td><td class="pnl">-3.89%</td><td>0.25h</td><td>12-17 09:15 → 12-17 09:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>HKInoen(195940)</td><td class="pnl">-3.47%</td><td>1.50h</td><td>12-17 10:15 → 12-17 11:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>Ollikseu(226950)</td><td class="pnl">-3.45%</td><td>0.17h</td><td>12-17 09:15 → 12-17 09:25</td></tr></tbody></table>
_P&L distribution (all 659 closed long trades, after costs): min -4.10% · P25 -0.88% · median -0.41% · P75 +0.13% · max +19.08%_

**Full data** — all 659 closed long trades: [CSV download](/data/journal/2026-12-17-kr-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-17; cutoff (KST): 2026-12-16 17:00:00 inclusive to 2026-12-17 17:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.18 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.
