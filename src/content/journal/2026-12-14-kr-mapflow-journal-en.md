---
title: "2026-12-14 Korea Trading Journal — Kosho"
date: 2026-12-14T17:00:00+09:00
description: "Kosho (Korean equities) journal: 501 trades, 26.1% win rate, avg -0.39% (paper-trading, after costs)"
category: journal
markets: [kr]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-14
metrics:
  closed_trades: 501
  wins: 131
  losses: 370
  win_rate_pct: 26.1
  avg_pnl_pct: -0.394
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:07:40+09:00"
  profit_factor: 0.46
  payoff_ratio: 1.31
updated: 2026-12-14T20:16:59+09:00
ogImage: /og/journal/2026-12-14-kr-mapflow-journal-en--kr--02_sad.jpg
altUrl: /journal/2026-12-14-kr-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 501 | Coming soon |
| Win rate | 26.1% | Coming soon |
| Payoff ratio | 1.31 | Coming soon |
| Profit factor | 0.46 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 501 closed trades · win rate 26.1% · payoff ratio 1.31 · profit factor 0.46 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **501 closed long trades**, win rate **26.1%**, expectancy **-0.39%** per trade — all after costs.
- Profit factor **0.46** · avg win **+1.30%** vs avg loss **-0.99%** (R:R **1.31**).
- Best **+16.38%** / worst **-10.24%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 501 (131W / 370L / 0 flat) | |
| Win rate | 26.1% | 43.3% |
| Payoff ratio (avg win ÷ avg loss) | 1.31 | 2.82 |
| Expectancy / trade | -0.39% | 0% |
| Profit factor | 0.46 | 1.00 |
| Avg win / avg loss | +1.30% / -0.99% | |
| Best / worst | +16.38% / -10.24% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
Most of the closed trades lost, and the ledger records that plainly. The average win did come out a little larger than the average loss, though only by a small margin. That margin was not enough in aggregate: the wins summed to less than the losses, and each trade gave back a little on average. After costs, 26.1% of the longs closed as winners. <img class="emoji-char" src="/characters/v2/kr/face/10_suspicious.png" alt="Kosho" />

## For next time
The deepest loss was 124500 at -10.24%, closed after 2h. 090710 lost less but closed within 0.25h. 000240 posted a loss close to that one, held for a somewhat longer stretch. <img class="emoji-char" src="/characters/v2/kr/face/02_sad.png" alt="Kosho" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>Anraep(053800)</td><td class="pnl">+16.38%</td><td>2.00h</td><td>12-14 09:25 → 12-14 11:25</td></tr><tr class="t-win"><td class="res">win</td><td>Eibielbaio(298380)</td><td class="pnl">+14.33%</td><td>2.00h</td><td>12-14 09:25 → 12-14 11:25</td></tr><tr class="t-win"><td class="res">win</td><td>Oreumterapyutik(475830)</td><td class="pnl">+9.61%</td><td>5.25h</td><td>12-14 09:15 → 12-14 14:30</td></tr><tr class="t-win"><td class="res">win</td><td>Rigakembaio(141080)</td><td class="pnl">+8.33%</td><td>2.00h</td><td>12-14 09:25 → 12-14 11:25</td></tr><tr class="t-win"><td class="res">win</td><td>Aisseurisiseutem(214430)</td><td class="pnl">+5.80%</td><td>5.75h</td><td>12-14 09:15 → 12-14 15:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Aitisengeullobeol(124500)</td><td class="pnl">-10.24%</td><td>2.00h</td><td>12-14 10:00 → 12-14 12:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Hyurimrobot(090710)</td><td class="pnl">-5.96%</td><td>0.25h</td><td>12-14 09:05 → 12-14 09:20</td></tr><tr class="t-loss"><td class="res">loss</td><td>Hangugaenkeompeoni(000240)</td><td class="pnl">-5.11%</td><td>1.83h</td><td>12-14 09:05 → 12-14 10:55</td></tr><tr class="t-loss"><td class="res">loss</td><td>Daehanyuhwa(006650)</td><td class="pnl">-4.70%</td><td>1.75h</td><td>12-14 09:15 → 12-14 11:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Miraeesetjeunggwon(006800)</td><td class="pnl">-4.68%</td><td>1.67h</td><td>12-14 09:15 → 12-14 10:55</td></tr></tbody></table>
_P&L distribution (all 501 closed long trades, after costs): min -10.24% · P25 -1.03% · median -0.47% · P75 +0.02% · max +16.38%_

**Full data** — all 501 closed long trades: [CSV download](/data/journal/2026-12-14-kr-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-14; cutoff (KST): 2026-12-13 17:00:00 inclusive to 2026-12-14 17:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.18 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> **2026-12-14 correction**: Re-checked against the first public run (2026-12-11 18:07:40 KST); the figures are unchanged. The public CSV now carries only after-cost returns (the before-cost column was removed); the title and notes now use plain wording (validation paper trading), and a recap was added. The URL is unchanged.

> **2026-12-14 correction**: Restored the long/short comparison, overall recap, tab metrics, notable trades and return distribution. The ledger and CSV are unchanged. The URL is unchanged.
