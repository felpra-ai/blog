---
title: "2026-12-17 Crypto Trading Journal — Bengal"
date: 2026-12-17T21:00:00+09:00
description: "Bengal (crypto) journal: 663 trades, 48.1% win rate, avg -0.01% (paper-trading, after costs)"
category: journal
markets: [crypto]
tags: [journal, review]
lang: en
draft: false
data_as_of: 2026-12-17
metrics:
  closed_trades: 663
  wins: 319
  losses: 344
  win_rate_pct: 48.1
  avg_pnl_pct: -0.009
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered+coin-short"
  public_from: "2026-12-11T18:02:46+09:00"
  profit_factor: 0.99
  payoff_ratio: 1.07
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/journal/2026-12-17-crypto-mapflow-journal-en--crypto--05_anxious.jpg
altUrl: /journal/2026-12-17-crypto-mapflow-journal/
altLang: ko
---

## Long vs short — closed trades

| Item | Long | Short (synthetic ledger) |
|---|---|---|
| Closed trades | 663 | Coming soon |
| Win rate | 48.1% | Coming soon |
| Payoff ratio | 1.07 | Coming soon |
| Profit factor | 0.99 | Coming soon |

_Long = this post's paper-trading ledger (the Long trades tab below). Short = a synthetic paper ledger that cannot be executed in the spot market. Both use the same window and closed trades only, are computed separately, and are never added together._

### Overall recap (long and short not combined)

- **Long**: 663 closed trades · win rate 48.1% · payoff ratio 1.07 · profit factor 0.99 — below 1.00, so total losses exceeded total gains in this window.
- **Short**: coming soon — once the official public aggregate is connected it goes side by side here.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">Long trades</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">Short trades</label>
<div class="ls-panel ls-panel-long">

## Key takeaways

- **663 closed long trades**, win rate **48.1%**, expectancy **-0.01%** per trade — all after costs.
- Profit factor **0.99** · avg win **+1.63%** vs avg loss **-1.53%** (R:R **1.07**).
- Best **+24.41%** / worst **-14.88%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 663 (319W / 344L / 0 flat) | |
| Win rate | 48.1% | 48.4% |
| Payoff ratio (avg win ÷ avg loss) | 1.07 | 1.08 |
| Expectancy / trade | -0.01% | 0% |
| Profit factor | 0.99 | 1.00 |
| Avg win / avg loss | +1.63% / -1.53% | |
| Best / worst | +24.41% / -14.88% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (break-even win rate: non-flat share ÷ (1 + payoff); break-even payoff: losses ÷ wins). A reference line, not a grade.*

## Recap
Winners and losers came out about even. The average win edged past the average loss, but only by a little. Added up, the wins still fell short of the losses. Per trade, it landed close to break-even at -0.009% <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

## For next time
O shows up twice on the losing side, at -14.88% over 4h and -11.64% over 1.25h. ICNT took -11.01% in 1.75h. Three sharp ones, all on the long side <img class="emoji-char" src="/characters/v2/crypto/face/02_sad.png" alt="Bengal" />

### Notable trades (top 5 wins · top 5 losses)

<table class="trades"><thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">win</td><td>ROA CORE(ROA)</td><td class="pnl">+24.41%</td><td>8.00h</td><td>12-17 03:30 → 12-17 11:30</td></tr><tr class="t-win"><td class="res">win</td><td>AEON</td><td class="pnl">+20.52%</td><td>8.00h</td><td>12-17 04:00 → 12-17 12:00</td></tr><tr class="t-win"><td class="res">win</td><td>o1.exchange(O)</td><td class="pnl">+11.13%</td><td>2.00h</td><td>12-16 23:00 → 12-17 01:00</td></tr><tr class="t-win"><td class="res">win</td><td>Falcon Finance(FF)</td><td class="pnl">+10.72%</td><td>8.00h</td><td>12-16 21:00 → 12-17 05:00</td></tr><tr class="t-win"><td class="res">win</td><td>deBridge(DBR)</td><td class="pnl">+9.73%</td><td>40.00h</td><td>12-15 12:00 → 12-17 04:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>o1.exchange(O)</td><td class="pnl">-14.88%</td><td>4.00h</td><td>12-17 12:00 → 12-17 16:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>o1.exchange(O)</td><td class="pnl">-11.64%</td><td>1.25h</td><td>12-17 04:00 → 12-17 05:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>Impossible Cloud Network(ICNT)</td><td class="pnl">-11.01%</td><td>1.75h</td><td>12-16 22:30 → 12-17 00:15</td></tr><tr class="t-loss"><td class="res">loss</td><td>FRAX</td><td class="pnl">-9.62%</td><td>3.00h</td><td>12-16 20:00 → 12-16 23:00</td></tr><tr class="t-loss"><td class="res">loss</td><td>BASED</td><td class="pnl">-8.96%</td><td>7.00h</td><td>12-17 04:30 → 12-17 11:30</td></tr></tbody></table>
_P&L distribution (all 663 closed long trades, after costs): min -14.88% · P25 -1.00% · median -0.08% · P75 +1.05% · max +24.41%_

**Full data** — all 663 closed long trades: [CSV download](/data/journal/2026-12-17-crypto-mapflow.csv) · for related market context, see [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp).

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

> Data as of 2026-12-17; cutoff (KST): 2026-12-16 21:00:00 inclusive to 2026-12-17 21:00 exclusive (by close time).
> Validation paper trading — the policy is for validation and unregistered; no position size or limit.
> Returns are after costs (round-trip fees and taxes, 0.08 percentage points per trade) — the same basis in this post, its CSV and the recap. Not combined with the previous ledger, whose returns are before costs (ledger switch 2026-12-11 17:55:53 KST). Not investment advice.

> The crypto operating setting changed from the 2026-12-16 11:25 KST run (paper shorts added; a new policy version, still for validation and unregistered). Every long in this post closed under the new setting; it is not combined with posts from the previous setting. 10 of these longs were entered before the change and closed after it.

> This post missed its scheduled run (2026-12-17 21:00 KST) and was published late on 2026-12-19 KST, once the new setting's trades were added to the public scope. The window and basis are unchanged.
