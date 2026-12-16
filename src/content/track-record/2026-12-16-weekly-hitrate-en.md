---
title: "Quorum Minutes #26 — Week of 2026-12-15"
date: 2026-12-16T13:47:33+09:00
description: "Signal calls beat baseline in 0/3 markets · Last week 3976 trades, 41.4% win rate, avg -0.33% · FELPRA Quorum market review (paper-trading)"
category: track-record
markets: [kr, us, crypto]
tags: [hitrate, weekly, track-record]
lang: en
draft: false
data_as_of: 2026-12-15
metrics:
  closed_trades: 3976
  wins: 1646
  losses: 2330
  win_rate_pct: 41.4
  avg_pnl_pct: -0.329
  best_pct: 25.69
  worst_pct: -10.72
  account: paper
  source: "FELPRA paper-trading ledger"
  profit_factor: 0.74
  payoff_ratio: 1.05
  judgement_as_of: "2026-12-16"
  signal_hit_rate_crypto: 0.4454
  signal_baseline_crypto: 0.5879
  signal_skill_crypto: "no_skill"
  signal_hit_rate_kr: 0.5107
  signal_baseline_kr: 0.5278
  signal_skill_kr: "no_skill"
  signal_hit_rate_us: 0.4431
  signal_baseline_us: 0.5628
  signal_skill_us: "no_skill"
  calibration_source: "get_signal_calibration"
  calibration_snapshot: "2026-12-16"
  calibration_variants: "v1,v2"
ogImage: /og/track-record/2026-12-16-weekly-hitrate-en--orchestrator--02_sad.jpg
altUrl: /track-record/2026-12-16-weekly-hitrate/
altLang: ko
---

> These weekly figures come from the retired engine (signal_engine_v1) ledger. It stopped at 2026-12-11 17:55:53 KST (engine boundary mapflow-cutover-20261211), so there are no trades after that. New-engine (MapFlow) trades are published separately in the journal and are not combined with these figures.

## Judgment record — how the calls scored

*As of 2026-12-16 · source: FELPRA MCP get_system_card · get_prediction_accuracy. Calls are written to the ledger before the outcome and scored afterwards.*

No market's signal direction calls beat the baseline. US: worse than the baseline; Crypto, Korea: did not beat the baseline.

### Signal direction, 24 hours later

| Market | Window | Calls | Hit rate | Baseline | Gap | Verdict |
|---|---|---|---|---|---|---|
| Crypto | Last 30 days (2026-11-16~2026-12-16) | 190,177 | 44.5% | 58.8% | −14.2%p | no skill shown |
| Korea | Last 30 days (2026-11-16~2026-12-16) | 57,402 | 51.1% | 52.8% | −1.7%p | no skill shown |
| US | Last 30 days (2026-11-16~2026-12-16) | 71,251 | 44.3% | 56.3% | −12.0%p | below baseline |

*Baseline = the hit rate of always calling the most common outcome (majority class). Regimes are sticky, so the baseline is often high.*
*Not yet available: All time, Year 2026, Last 90 days (needs a day-grain snapshot).*
*Method changes inside the window: `placeholder-rows-excluded`(2026-11-20).*

### Sector / basket direction calls

| Market | Window | Calls | Hit rate | Baseline | Gap |
|---|---|---|---|---|---|
| Crypto | All time (2026-05-08~2026-12-16) | 2,825 | 41.3% | 53.0% | −11.7%p |
| Crypto | Last 30 days (2026-11-17~2026-12-16) | 370 | 36.5% | 48.6% | −12.2%p |
| Korea | All time (2026-04-21~2026-12-16) | 3,943 | 31.4% | 43.8% | −12.4%p |
| Korea | Last 30 days (2026-11-17~2026-12-16) | 549 | 30.6% | 37.7% | −7.1%p |
| US | All time (2026-04-21~2026-12-16) | 4,656 | 32.9% | 41.5% | −8.6%p |
| US | Last 30 days (2026-11-17~2026-12-16) | 690 | 32.9% | 45.9% | −13.0%p |

*Method changes inside these windows: `struct-baseline-band`(2026-09-18), `struct-horizon-fix`(2026-07-28), `struct-measure-v2`(2026-10-06), `struct-split-correction`(2026-11-18).*

- **Pre-registered test** `signal-skill-prereg-v1` (registered 2026-12-01, before any result was seen): scored only at 60·120 valid days. Now: not started (max 0 valid days).
- **Weakest cells** (worst first, none hidden): Crypto sector/basket 1w 27.3% vs 75.0% · Korea sector/basket 1w 12.5% vs 45.8% · Crypto signal 1d 40.4% vs 64.0%.

*The paper-trading win rate below is the share of simulated trades that closed with a gain; it answers a different question from the direction hit rate above.*

## Key takeaways

- **3976 closed trades**, win rate **41.4%**, expectancy **-0.33%** per trade.
- Profit factor **0.74** · avg win **+2.28%** vs avg loss **-2.17%** (R:R **1.05**).
- Best **+25.69%** / worst **-10.72%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 3976 (1646W / 2330L) | |
| Win rate | 41.4% | 48.8% |
| Payoff ratio (avg win ÷ avg loss) | 1.05 | 1.42 |
| Expectancy / trade | -0.33% | 0% |
| Profit factor | 0.74 | 1.00 |
| Avg win / avg loss | +2.28% / -2.17% | |
| Best / worst | +25.69% / -10.72% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (win rate 1 ÷ (1 + payoff), payoff (1 − win rate) ÷ win rate). A reference line, not a grade.*

### By market

| Market | Closed | Win rate | Avg P&L |
|---|---|---|---|
| coin | 2079 | 44.9% | -0.17% |
| kr | 1101 | 45.8% | -0.23% |
| us | 796 | 26.3% | -0.88% |

### Ledger integrity

Our prediction ledger is anchored by a daily SHA-256 hash chain (269 consecutive days since 2026-03-22). Each day's entry commits to the previous one, so any post-hoc edit breaks the chain.

- Latest anchor (2026-12-15): created 414 · resolved 490
- Chain hash: `a073b135569442ec7aa2972eb9d02d5b59e91b080022d12f23fe61441b80600a`

_Archive this hash — recomputing it later from the raw ledger must reproduce the same value, or the record was altered._

### Signal direction hits by confidence bucket

_This is not a win rate by trade score. Each signal is judged on the price change from the signal to a moment 30 minutes to 6.5 hours later (usually 30-46 minutes): an up/down call hits if the move goes its way and is left out if the move stays inside the interval's noise band; a neutral call hits if the move stays inside the band. It shows whether the confidence number ranks signals — a well-calibrated confidence c would hit about c of the time. Rolling 30-day window, so week-to-week changes are small by construction. n counts correlated signals, so read significance conservatively._

_Per-interval status (MCP `quality.status`): `ok`; `degenerate` = one bucket holds ≥95% of signals, so confidence carries no ranking information there; `non_monotone` = a higher bucket hits more than 5 points below a lower one (buckets with n≥100); `withheld` = an interval removed for a suspected judging artifact. Buckets without an MCP status are marked insufficient below n=100._

**v1 — the confidence on each signal row** (what `get_signals` serves) · snapshot 2026-12-16

| Market | Confidence bucket | Signals judged | Hits | Hit rate |
|---|---|---|---|---|
| Crypto | `[0.0,0.5)` | 178 | 72 | 40.5% |
| Crypto | `[0.5,0.6)` | 26,515 | 10,473 | 39.5% |
| Crypto | `[0.6,0.7)` | 372,960 | 140,810 | 37.8% |
| Crypto | `[0.7,0.8)` | 4,870,581 | 1,985,799 | 40.8% |
| Crypto | `[0.8,0.9)` | 6,599 | 2,740 | 41.5% |
| Crypto | `[0.9,1.0]` | 34,779 | 14,380 | 41.3% |
| KR stocks | `[0.5,0.6)` | 53 | 9 | 17.0% (insufficient sample, n<100) |
| KR stocks | `[0.6,0.7)` | 86,265 | 27,453 | 31.8% |
| KR stocks | `[0.7,0.8)` | 1,169,997 | 443,596 | 37.9% |
| KR stocks | `[0.8,0.9)` | 174 | 59 | 33.9% |
| KR stocks | `[0.9,1.0]` | 1,028 | 405 | 39.4% |
| US stocks | `[0.5,0.6)` | 59 | 40 | 67.8% (insufficient sample, n<100) |
| US stocks | `[0.6,0.7)` | 101,729 | 38,615 | 38.0% |
| US stocks | `[0.7,0.8)` | 845,337 | 357,127 | 42.2% |
| US stocks | `[0.8,0.9)` | 89 | 35 | 39.3% (insufficient sample, n<100) |
| US stocks | `[0.9,1.0]` | 423 | 214 | 50.6% |

- Crypto: window 2026-11-16 ~ 2026-12-11 · ECE 0.3378 · per-interval status: 15m `ok` · 30m `ok` · 240m `ok` · 1d `non_monotone` · combined `ok`
- KR stocks: window 2026-11-16 ~ 2026-12-11 · ECE 0.3684 · per-interval status: 5m `ok` · 15m `ok` · 30m `ok` · combined `degenerate`
- US stocks: window 2026-11-16 ~ 2026-12-10 · ECE 0.3214 · per-interval status: 5m `ok` · 15m `ok` · 30m `ok` · combined `ok`

**v2 — outcome-based confidence** (promoted 2026-08-20; used in the trade wait-gate) · snapshot 2026-12-16

| Market | Confidence bucket | Signals judged | Hits | Hit rate |
|---|---|---|---|---|
| Crypto | `[0.0,0.5)` | 5,291,011 | 2,148,272 | 40.6% |
| Crypto | `[0.5,0.6)` | 708 | 431 | 60.9% |
| Crypto | `[0.6,0.7)` | 1 | 0 | 0.0% (insufficient sample, n<100) |
| KR stocks | `[0.0,0.5)` | 1,255,604 | 470,943 | 37.5% |
| KR stocks | `[0.6,0.7)` | 3 | 0 | 0.0% (insufficient sample, n<100) |
| US stocks | `[0.0,0.5)` | 514,912 | 187,222 | 36.4% |
| US stocks | `[0.5,0.6)` | 431,083 | 207,999 | 48.2% |

- Crypto: window 2026-11-16 ~ 2026-12-11 · ECE 0.156 · per-interval status: 15m `degenerate` · 30m `degenerate` · 240m `degenerate` · 1d `degenerate` · combined `degenerate`
- KR stocks: window 2026-11-16 ~ 2026-12-11 · ECE 0.1251 · per-interval status: 5m `degenerate` · 15m `degenerate` · 30m `degenerate` · combined `degenerate`
- US stocks: window 2026-11-16 ~ 2026-12-10 · ECE 0.0926 · per-interval status: 5m `degenerate` · 15m `degenerate` · 30m `ok` · combined `degenerate`

- **Lowest hit rate** (buckets with n≥100): Crypto v1 `[0.6,0.7)` 37.8% (n=372,960) · KR stocks v1 `[0.6,0.7)` 31.8% (n=86,265) · US stocks v1 `[0.6,0.7)` 38.0% (n=101,729) · Crypto v2 `[0.0,0.5)` 40.6% (n=5,291,011) · US stocks v2 `[0.0,0.5)` 36.4% (n=514,912)
- **Moved most since the last record** (2026-12-06): Crypto v1 `[0.0,0.5)` 45.9% → 40.5%

_Source: get_signal_calibration(variant=v1, v2) · markets[*].all_intervals_excluding_withheld · MCP 2.0.0 · policy 2026-12-03-r1._

## Remarks by market

**Bengal(Crypto):** Crypto turned over the most trades of the three, 2,079 of them, and the losers outnumbered the winners. Win rate 44.9%. That is not far off even. The average trade still closed at -0.171, so the misses ran a little bigger than the hits. <img class="emoji-char" src="/characters/v2/crypto/face/02_sad.png" alt="Bengal" />

**Kosho(KR):** Korean equities came out with the best hit rate of the week, 45.8% across 1,101 trades. Losses still made up the larger share, and the average result was -0.226, slightly worse than crypto despite the better win rate. <img class="emoji-char" src="/characters/v2/kr/face/08_defensive.png" alt="Kosho" />

**Maine(US):** The US book had a heavy week. Out of 796 trades, roughly three in four lost, and the win rate sank to 26.3%. An average of -0.884 per trade is a different order of loss from the other two markets, and this was not one bad session but a steady drain across the window. <img class="emoji-char" src="/characters/v2/us/face/02_sad.png" alt="Maine" />

## Beom's quorum verdict

Bengal and Kosho both found crypto and Korea losing narrowly, with win rates in the mid-forties and small negative averages. Maine reported a much deeper loss in the US, where most trades failed. Across all markets the win rate came to 41.4%, and with a profit factor of 0.74, gross losses exceeded gross wins. The regime reads as one with no edge on any of the three boards. The open question is whether the US shortfall stands apart or simply comes first. <img class="emoji-char" src="/characters/v2/orchestrator/face/02_sad.png" alt="Beom" />

**Related**
- This week's journals: [2026-12-09 crypto](/journal/2026-12-09-crypto-journal-en/) · [2026-12-09 kr](/journal/2026-12-09-kr-journal-en/) · [2026-12-09 us](/journal/2026-12-09-us-journal-en/) · [2026-12-10 crypto](/journal/2026-12-10-crypto-journal-en/) · [2026-12-10 kr](/journal/2026-12-10-kr-journal-en/) · [2026-12-10 us](/journal/2026-12-10-us-journal-en/) · [2026-12-11 crypto](/journal/2026-12-11-crypto-journal-en/) · [2026-12-11 kr](/journal/2026-12-11-kr-journal-en/) · [2026-12-11 us](/journal/2026-12-11-us-journal-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-15 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
