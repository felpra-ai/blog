---
title: "2026-12-14 Crypto Trading Journal — Bengal"
date: 2026-12-14T21:00:00+09:00
description: "Bengal (crypto) journal: 471 trades, 29.5% win rate, avg -0.48% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-14
metrics:
  closed_trades: 471
  wins: 139
  losses: 332
  win_rate_pct: 29.5
  avg_pnl_pct: -0.479
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:02:46+09:00"
  held_for_check: 4
  profit_factor: 0.59
  payoff_ratio: 1.41
ogImage: /og/journal/2026-12-14-crypto-mapflow-journal-en--crypto--02_sad.jpg
altUrl: /journal/2026-12-14-crypto-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 471 | Coming soon |
| Win rate | 29.5% | Coming soon |
| Payoff ratio | 1.41 | Coming soon |
| Profit factor | 0.59 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 471 closed trades · win rate 29.5% · payoff ratio 1.41 · profit factor 0.59 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **471 closed long trades**, win rate **29.5%**, expectancy **-0.48%** per trade — all after costs.
- Profit factor **0.59** · avg win **+2.33%** vs avg loss **-1.66%** (R:R **1.41**).
- Best **+44.36%** / worst **-17.84%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 471 (139W / 332L / 0 flat) | |
| Win rate | 29.5% | 41.5% |
| Payoff ratio (avg win ÷ avg loss) | 1.41 | 2.39 |
| Expectancy / trade | -0.48% | 0% |
| Profit factor | 0.59 | 1.00 |
| Avg win / avg loss | +2.33% / -1.66% | |
| Best / worst | +44.36% / -17.84% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
Losers came fast and kept coming. I counted 332 of them against 139 winners. Checked the other side before anything else: the average win did beat the average loss, though only by a little. Not enough. Losses still outweighed wins in total. <img class="emoji-char" src="/characters/v2/crypto/face/11_thinking.png" alt="Bengal" />

## For next time
TAIKO fell 17.84% across 8h. PROMPT slid 11.74% over the same span. UP was quicker, down 9.96% in half an hour. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>OpenEden(EDEN)</td><td class="pnl">+44.36%</td><td>8.00h</td><td>12-13 19:00 → 12-14 03:00</td></tr><tr class="t-win"><td class="res">win</td><td>SAPIEN</td><td class="pnl">+23.63%</td><td>8.00h</td><td>12-14 10:30 → 12-14 18:30</td></tr><tr class="t-win"><td class="res">win</td><td>MyShell(SHELL)</td><td class="pnl">+14.37%</td><td>8.00h</td><td>12-13 17:00 → 12-14 01:00</td></tr><tr class="t-win"><td class="res">win</td><td>Moonbirds(BIRB)</td><td class="pnl">+11.40%</td><td>24.00h</td><td>12-13 12:00 → 12-14 12:00</td></tr><tr class="t-win"><td class="res">win</td><td>MIRA</td><td class="pnl">+11.17%</td><td>8.00h</td><td>12-14 12:30 → 12-14 20:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>TAIKO</td><td class="pnl">-17.84%</td><td>8.00h</td><td>12-14 10:00 → 12-14 18:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Wayfinder(PROMPT)</td><td class="pnl">-11.74%</td><td>8.00h</td><td>12-14 04:00 → 12-14 12:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Superform(UP)</td><td class="pnl">-9.96%</td><td>0.50h</td><td>12-14 09:00 → 12-14 09:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>LeisureMeta(LM)</td><td class="pnl">-9.59%</td><td>5.00h</td><td>12-14 01:00 → 12-14 06:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Euler(EUL)</td><td class="pnl">-8.97%</td><td>6.00h</td><td>12-13 19:30 → 12-14 01:30</td></tr></tbody></table>
_P&L distribution (all 471 closed long trades, after costs): min -17.84% · P25 -1.69% · median -0.62% · P75 +0.28% · max +44.36%_

**Full data** — all 471 closed long trades: [CSV download](/data/journal/2026-12-14-crypto-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-14; cutoff (KST): 2026-12-13 21:00:00 inclusive to 2026-12-14 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> 4 trades entered right after the first public run are held back while their decision time is checked against the main ledger; they will be added by a correction if confirmed.
