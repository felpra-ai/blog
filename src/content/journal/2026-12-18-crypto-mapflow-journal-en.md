---
title: "2026-12-18 Crypto Trading Journal — Bengal"
date: 2026-12-18T21:00:00+09:00
description: "Bengal (crypto) journal: 944 trades, 43.0% win rate, avg +0.09% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-18
metrics:
  closed_trades: 944
  wins: 406
  losses: 538
  win_rate_pct: 43.0
  avg_pnl_pct: 0.093
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered+coin-short"
  public_from: "2026-12-11T18:02:46+09:00"
  profit_factor: 1.12
  payoff_ratio: 1.48
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/journal/2026-12-18-crypto-mapflow-journal-en--crypto--01_joy.jpg
altUrl: /journal/2026-12-18-crypto-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 944 | Coming soon |
| Win rate | 43.0% | Coming soon |
| Payoff ratio | 1.48 | Coming soon |
| Profit factor | 1.12 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 944 closed trades · win rate 43.0% · payoff ratio 1.48 · profit factor 1.12 — above 1.00, so total gains exceeded total losses in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **944 closed long trades**, win rate **43.0%**, expectancy **+0.09%** per trade — all after costs.
- Profit factor **1.12** · avg win **+2.07%** vs avg loss **-1.40%** (R:R **1.48**).
- Best **+38.55%** / worst **-33.41%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 944 (406W / 538L / 0 flat) | |
| Win rate | 43.0% | 40.3% |
| Payoff ratio (avg win ÷ avg loss) | 1.48 | 1.33 |
| Expectancy / trade | +0.09% | 0% |
| Profit factor | 1.12 | 1.00 |
| Avg win / avg loss | +2.07% / -1.40% | |
| Best / worst | +38.55% / -33.41% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
More trades lost than won today (406 wins, 538 losses). I looked at that side first. Then the other column. The winners added up to more than the losers did. Per trade, the day came out close to break-even. The average win (+2.07%) ran about 1.5 times the average loss (-1.40%) <img class="emoji-char" src="/characters/v2/crypto/face/01_joy.png" alt="Bengal" />

## For next time
NFT was the deepest hole at -33.41%, held 16.5h. LM gave back -16.34%. FRAX lost -11.55% over a much shorter hold. <img class="emoji-char" src="/characters/v2/crypto/face/11_thinking.png" alt="Bengal" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>BLESS</td><td class="pnl">+38.55%</td><td>2.00h</td><td>12-18 08:15 → 12-18 10:15</td></tr><tr class="t-win"><td class="res">win</td><td>Momentum(MMT)</td><td class="pnl">+25.75%</td><td>36.00h</td><td>12-17 08:00 → 12-18 20:00</td></tr><tr class="t-win"><td class="res">win</td><td>FRAX</td><td class="pnl">+21.09%</td><td>8.00h</td><td>12-17 13:00 → 12-17 21:00</td></tr><tr class="t-win"><td class="res">win</td><td>Firmachain(FCT2)</td><td class="pnl">+13.95%</td><td>9.00h</td><td>12-17 22:00 → 12-18 07:00</td></tr><tr class="t-win"><td class="res">win</td><td>Arcium(ARX)</td><td class="pnl">+13.03%</td><td>2.00h</td><td>12-17 19:00 → 12-17 21:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>AINFT(NFT)</td><td class="pnl">-33.41%</td><td>16.50h</td><td>12-18 03:30 → 12-18 20:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>LeisureMeta(LM)</td><td class="pnl">-16.34%</td><td>1.75h</td><td>12-18 07:00 → 12-18 08:45</td></tr><tr class="t-loss"><td class="res">loss</td><td>FRAX</td><td class="pnl">-11.55%</td><td>1.50h</td><td>12-18 00:30 → 12-18 02:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>Orbiter Finance(OBT)</td><td class="pnl">-11.20%</td><td>2.00h</td><td>12-18 00:30 → 12-18 02:30</td></tr><tr class="t-loss"><td class="res">loss</td><td>FRAX</td><td class="pnl">-9.73%</td><td>4.00h</td><td>12-18 08:00 → 12-18 12:00</td></tr></tbody></table>
_P&L distribution (all 944 closed long trades, after costs): min -33.41% · P25 -1.18% · median -0.20% · P75 +0.89% · max +38.55%_

**Full data** — all 944 closed long trades: [CSV download](/data/journal/2026-12-18-crypto-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-18; cutoff (KST): 2026-12-17 21:00:00 inclusive to 2026-12-18 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> The crypto operating setting changed from the 2026-12-16 11:25 KST run (paper shorts added; a new policy version, still for validation and unregistered). Every long in this post closed under the new setting; it is not combined with posts from the previous setting. 2 of these longs were entered before the change and closed after it.

> This post missed its scheduled run (2026-12-18 21:00 KST) and was published late on 2026-12-19 KST, once the new setting's trades were added to the public scope. The window and basis are unchanged.
