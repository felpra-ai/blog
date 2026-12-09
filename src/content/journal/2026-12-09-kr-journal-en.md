---
title: "2026-12-09 Korea Trading Journal — Kosho"
date: 2026-12-09T17:01:15+09:00
description: "Kosho (Korean equities) journal: 302 trades, 58.9% win rate, avg +0.98% (paper-trading)"
category: journal
markets: [kr]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-09
metrics:
  closed_trades: 302
  wins: 178
  losses: 124
  win_rate_pct: 58.9
  avg_pnl_pct: 0.983
  best_pct: 10.23
  worst_pct: -4.58
  account: paper
  source: "FELPRA paper-trading ledger"
  profit_factor: 2.92
  payoff_ratio: 2.05
  short_contract: "short-display-v1"
  short_status: "not_connected"
ogImage: /og/journal/2026-12-09-kr-journal-en--kr--09_excited.jpg
altUrl: /journal/2026-12-09-kr-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 302 | Coming soon |
| Win rate | 58.9% | Coming soon |
| Payoff ratio | 2.05 | Coming soon |
| Profit factor | 2.92 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 302 closed trades · win rate 58.9% · payoff ratio 2.05 · profit factor 2.92 — above 1.00, so total gains exceeded total losses in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **302 closed trades**, win rate **58.9%**, expectancy **+0.98%** per trade.
- Profit factor **2.92** · avg win **+2.54%** vs avg loss **-1.24%** (R:R **2.05**).
- Best **+10.23%** / worst **-4.58%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 302 (178W / 124L) | |
| Win rate | 58.9% | 32.8% |
| Payoff ratio (avg win ÷ avg loss) | 2.05 | 0.70 |
| Expectancy / trade | +0.98% | 0% |
| Profit factor | 2.92 | 1.00 |
| Avg win / avg loss | +2.54% / -1.24% | |
| Best / worst | +10.23% / -4.58% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (win rate 1 ÷ (1 + payoff), payoff (1 − win rate) ÷ win rate). A reference line, not a grade.*


## Recap
A little over half of the closed trades ended in profit, and the gains were wider than the losses. The average win came to +2.54% against an average loss of -1.24%. Most winners stayed close to that average, but a few went much further, Hyeondaemubekseu(319400) and Peoreobiseu(263750) first among them <img class="emoji-char" src="/characters/v2/kr/face/09_excited.png" alt="Kosho" />

## For next time
The three largest losses differed in how long each was held. Runit(328130) gave up -4.58% over 18h. Goyeong(098460) lost about four percent and was closed almost as soon as it opened. Asea(002030) lost a little less after a few hours <img class="emoji-char" src="/characters/v2/kr/face/11_thinking.png" alt="Kosho" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Hyeondaemubekseu(319400)</td><td class="pnl">+10.23%</td><td>21.0h</td><td>12-08 12:30 → 12-09 09:30</td></tr><tr class="t-win"><td class="res">win</td><td>Peoreobiseu(263750)</td><td class="pnl">+9.20%</td><td>24.8h</td><td>12-08 09:20 → 12-09 10:05</td></tr><tr class="t-win"><td class="res">win</td><td>Sseteuregai(099320)</td><td class="pnl">+8.98%</td><td>24.4h</td><td>12-08 09:20 → 12-09 09:45</td></tr><tr class="t-win"><td class="res">win</td><td>Hyeondaemobiseu(012330)</td><td class="pnl">+8.95%</td><td>24.0h</td><td>12-08 09:20 → 12-09 09:20</td></tr><tr class="t-win"><td class="res">win</td><td>Reinbourobotikseu(277810)</td><td class="pnl">+8.62%</td><td>23.7h</td><td>12-08 10:10 → 12-09 09:50</td></tr><tr class="t-loss"><td class="res">loss</td><td>Runit(328130)</td><td class="pnl">-4.58%</td><td>18.0h</td><td>12-08 15:20 → 12-09 09:20</td></tr><tr class="t-loss"><td class="res">loss</td><td>Goyeong(098460)</td><td class="pnl">-4.02%</td><td>0.0h</td><td>12-09 09:25 → 12-09 09:25</td></tr><tr class="t-loss"><td class="res">loss</td><td>Asea(002030)</td><td class="pnl">-3.67%</td><td>4.1h</td><td>12-09 09:25 → 12-09 13:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>Harimjiju(003380)</td><td class="pnl">-3.60%</td><td>21.9h</td><td>12-08 12:25 → 12-09 10:20</td></tr><tr class="t-loss"><td class="res">loss</td><td>Enkem(348370)</td><td class="pnl">-3.55%</td><td>0.8h</td><td>12-09 11:20 → 12-09 12:05</td></tr></tbody></table>
_P&L distribution (227 meaningful trades): min -4.58% · P25 -0.48% · median +1.31% · P75 +2.64% · max +10.23%_

**Full data** — all 302 closed trades: [CSV download](/data/journal/2026-12-09-kr.csv) · or query live via [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

</div>
<div class="ls-panel ls-panel-short">

**Short trades — coming soon.** The official public aggregate for the short ledger is not connected yet. Once it is, it will appear here automatically for the same window and the same basis as long (closed trades only). Until then no figures and no individual trades are shown.

</div>
</div>


**Related**
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-09 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
