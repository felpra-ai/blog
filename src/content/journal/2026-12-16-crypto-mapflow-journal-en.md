---
title: "2026-12-16 Crypto Trading Journal — Bengal"
date: 2026-12-16T21:00:00+09:00
description: "Bengal (crypto) journal: 414 trades, 34.8% win rate, avg -0.25% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-16
metrics:
  closed_trades: 414
  wins: 144
  losses: 270
  win_rate_pct: 34.8
  avg_pnl_pct: -0.252
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:02:46+09:00"
  policy_other: 355
  profit_factor: 0.75
  payoff_ratio: 1.41
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
updated: 2026-12-19T11:22:35+09:00
ogImage: /og/journal/2026-12-16-crypto-mapflow-journal-en--crypto--02_sad.jpg
altUrl: /journal/2026-12-16-crypto-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 414 | Coming soon |
| Win rate | 34.8% | Coming soon |
| Payoff ratio | 1.41 | Coming soon |
| Profit factor | 0.75 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 414 closed trades · win rate 34.8% · payoff ratio 1.41 · profit factor 0.75 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **414 closed long trades**, win rate **34.8%**, expectancy **-0.25%** per trade — all after costs.
- Profit factor **0.75** · avg win **+2.23%** vs avg loss **-1.58%** (R:R **1.41**).
- Best **+40.86%** / worst **-14.88%** — every closed trade counted, losses included.
- **355** long trades closed in this window belong to a different operating setting (policy version) and are not in the figures above (see the note at the end).

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 414 (144W / 270L / 0 flat) | |
| Win rate | 34.8% | 41.4% |
| Payoff ratio (avg win ÷ avg loss) | 1.41 | 1.88 |
| Expectancy / trade | -0.25% | 0% |
| Profit factor | 0.75 | 1.00 |
| Avg win / avg loss | +2.23% / -1.58% | |
| Best / worst | +40.86% / -14.88% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
The losses outpaced the wins today. <img class="emoji-char" src="/characters/v2/crypto/face/02_sad.png" alt="Bengal" /> I saw 270 losers against 144 winners. The average win was larger than the average loss, but the gap is small. The sum of wins was smaller than the sum of losses.

## For next time
EDEN lost 14.88% after 4h. MIRA hit -12.90% over 8h. BOUNTY dropped 12.18% in 2h. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>ARK</td><td class="pnl">+40.86%</td><td>2.00h</td><td>12-15 21:30 → 12-15 23:30</td></tr><tr class="t-win"><td class="res">win</td><td>Zircuit(ZRC)</td><td class="pnl">+26.76%</td><td>2.00h</td><td>12-15 22:30 → 12-16 00:30</td></tr><tr class="t-win"><td class="res">win</td><td>Lisk(LSK)</td><td class="pnl">+20.04%</td><td>2.00h</td><td>12-16 00:00 → 12-16 02:00</td></tr><tr class="t-win"><td class="res">win</td><td>ARK</td><td class="pnl">+17.81%</td><td>2.00h</td><td>12-16 00:00 → 12-16 02:00</td></tr><tr class="t-win"><td class="res">win</td><td>OriginTrail(TRAC)</td><td class="pnl">+11.32%</td><td>16.00h</td><td>12-15 08:00 → 12-16 00:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>OpenEden(EDEN)</td><td class="pnl">-14.88%</td><td>4.00h</td><td>12-15 20:00 → 12-16 00:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>MIRA</td><td class="pnl">-12.90%</td><td>8.00h</td><td>12-15 16:00 → 12-16 00:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Chainbounty(BOUNTY)</td><td class="pnl">-12.18%</td><td>2.00h</td><td>12-16 00:30 → 12-16 02:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>MyShell(SHELL)</td><td class="pnl">-11.01%</td><td>0.50h</td><td>12-16 00:30 → 12-16 01:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>PEAQ</td><td class="pnl">-8.19%</td><td>1.25h</td><td>12-16 04:45 → 12-16 06:00</td></tr></tbody></table>
_P&L distribution (all 414 closed long trades, after costs): min -14.88% · P25 -1.41% · median -0.34% · P75 +0.45% · max +40.86%_

**Full data** — all 414 closed long trades: [CSV download](/data/journal/2026-12-16-crypto-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-16; cutoff (KST): 2026-12-15 21:00:00 inclusive to 2026-12-16 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> 355 long trades closed in this window (closes 12-16 11:15~20:45 KST) were recorded under the new crypto operating setting that took effect from the 2026-12-16 11:25 KST run (paper shorts added; a new policy version). Each post carries one policy version only, so they are not in this post's figures, tables or CSV and will not be added to it. Journals for the new setting start with the post covering from 2026-12-16 21:00 KST, so these 355 trades are not currently in any journal.

> **2026-12-19 correction**: Corrected the note at the end. The 355 long trades left out of the figures were not awaiting confirmation: they are confirmed as trades under the new operating setting from the 12-16 11:25 KST run (a new policy version). Each post carries one policy version, so they will not be added to this post. Figures, tables, CSV and recap are unchanged, and so is the URL.
