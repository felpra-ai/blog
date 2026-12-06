---
title: "Quorum Minutes #25 — Week of 2026-12-05"
date: 2026-12-07T08:02:28+09:00
description: "Signal calls beat baseline in 0/3 markets · Last week 9959 trades, 39.4% win rate, avg -0.48% · FELPRA Quorum market review (paper-trading)"
category: track-record
markets: [kr, us, crypto]
tags: [hitrate, weekly, track-record]
lang: en
draft: false
data_as_of: 2026-12-05
metrics:
  closed_trades: 9959
  wins: 3924
  losses: 6035
  win_rate_pct: 39.4
  avg_pnl_pct: -0.477
  best_pct: 31.62
  worst_pct: -22.66
  account: paper
  source: "FELPRA paper-trading ledger"
  profit_factor: 0.68
  payoff_ratio: 1.05
  judgement_as_of: "2026-12-06"
  signal_hit_rate_crypto: 0.375
  signal_baseline_crypto: 0.6706
  signal_skill_crypto: "no_skill"
  signal_hit_rate_kr: 0.5198
  signal_baseline_kr: 0.5419
  signal_skill_kr: "no_skill"
  signal_hit_rate_us: 0.4885
  signal_baseline_us: 0.5089
  signal_skill_us: "no_skill"
  calibration_source: "get_signal_calibration"
  calibration_snapshot: "2026-12-06"
  calibration_variants: "v1,v2"
ogImage: /og/track-record/2026-12-07-weekly-hitrate-en--orchestrator--02_sad.jpg
altUrl: /track-record/2026-12-07-weekly-hitrate/
altLang: ko
---

## Judgment record — how the calls scored

*As of 2026-12-06 · source: FELPRA MCP get_system_card · get_prediction_accuracy. Calls are written to the ledger before the outcome and scored afterwards.*

No market's signal direction calls beat the baseline. Crypto, Korea: worse than the baseline; US: did not beat the baseline.

### Signal direction, 24 hours later

| Market | Window | Calls | Hit rate | Baseline | Gap | Verdict |
|---|---|---|---|---|---|---|
| Crypto | Last 30 days (2026-11-06~2026-12-06) | 224,670 | 37.5% | 67.1% | −29.6%p | below baseline |
| Korea | Last 30 days (2026-11-06~2026-12-06) | 58,553 | 52.0% | 54.2% | −2.2%p | below baseline |
| US | Last 30 days (2026-11-06~2026-12-06) | 76,521 | 48.9% | 50.9% | −2.0%p | no skill shown |

*Baseline = the hit rate of always calling the most common outcome (majority class). Regimes are sticky, so the baseline is often high.*
*Not yet available: All time, Year 2026, Last 90 days (needs a day-grain snapshot).*
*Method changes inside the window: `placeholder-rows-excluded`(2026-11-20), `signal-session-close-label`(2026-11-16).*

### Sector / basket direction calls

| Market | Window | Calls | Hit rate | Baseline | Gap |
|---|---|---|---|---|---|
| Crypto | All time (2026-05-08~2026-12-06) | 2,715 | 41.4% | 53.5% | −12.2%p |
| Crypto | Last 30 days (2026-11-07~2026-12-06) | 379 | 43.0% | 57.5% | −14.5%p |
| Korea | All time (2026-04-21~2026-12-06) | 3,754 | 31.6% | 44.3% | −12.7%p |
| Korea | Last 30 days (2026-11-07~2026-12-06) | 522 | 32.2% | 39.5% | −7.3%p |
| US | All time (2026-04-21~2026-12-06) | 4,426 | 33.1% | 42.7% | −9.6%p |
| US | Last 30 days (2026-11-07~2026-12-06) | 667 | 33.1% | 40.8% | −7.6%p |

*Method changes inside these windows: `struct-baseline-band`(2026-09-18), `struct-horizon-fix`(2026-07-28), `struct-measure-v2`(2026-10-06), `struct-split-correction`(2026-11-18).*

- **Pre-registered test** `signal-skill-prereg-v1` (registered 2026-12-01, before any result was seen): scored only at 60·120 valid days. Now: not started (max 0 valid days).
- **Weakest cells** (worst first, none hidden): Crypto sector/basket 1w 9.1% vs 75.0% · Crypto signal 15m 31.6% vs 69.1% · Crypto signal 30m 34.1% vs 68.4%.

*The paper-trading win rate below is the share of simulated trades that closed with a gain; it answers a different question from the direction hit rate above.*

## Key takeaways

- **9959 closed trades**, win rate **39.4%**, expectancy **-0.48%** per trade.
- Profit factor **0.68** · avg win **+2.59%** vs avg loss **-2.47%** (R:R **1.05**).
- Best **+31.62%** / worst **-22.66%** — every closed trade counted, losses included.

### Metrics

| Metric | Value | Break-even |
|---|---|---|
| Closed trades | 9959 (3924W / 6035L) | |
| Win rate | 39.4% | 48.8% |
| Payoff ratio (avg win ÷ avg loss) | 1.05 | 1.54 |
| Expectancy / trade | -0.48% | 0% |
| Profit factor | 0.68 | 1.00 |
| Avg win / avg loss | +2.59% / -2.47% | |
| Best / worst | +31.62% / -22.66% | |

*Break-even = the value at which expectancy is zero with the other figures unchanged (win rate 1 ÷ (1 + payoff), payoff (1 − win rate) ÷ win rate). A reference line, not a grade.*

### By market

| Market | Closed | Win rate | Avg P&L |
|---|---|---|---|
| coin | 6659 | 35.1% | -0.93% |
| kr | 1602 | 52.1% | +0.67% |
| us | 1698 | 44.5% | +0.21% |

### Ledger integrity

Our prediction ledger is anchored by a daily SHA-256 hash chain (259 consecutive days since 2026-03-22). Each day's entry commits to the previous one, so any post-hoc edit breaks the chain.

- Latest anchor (2026-12-05): created 420 · resolved 354
- Chain hash: `3aa892aaa25bfc717a4d7daa15847740641f9ac3519b1f71e25c09c73e1fa4f3`

_Archive this hash — recomputing it later from the raw ledger must reproduce the same value, or the record was altered._

### Signal direction hits by confidence bucket

_This is not a win rate by trade score. Each signal is judged on the price change from the signal to a moment 30 minutes to 6.5 hours later (usually 30-46 minutes): an up/down call hits if the move goes its way and is left out if the move stays inside the interval's noise band; a neutral call hits if the move stays inside the band. It shows whether the confidence number ranks signals — a well-calibrated confidence c would hit about c of the time. Rolling 30-day window, so week-to-week changes are small by construction. n counts correlated signals, so read significance conservatively._

_Per-interval status (MCP `quality.status`): `ok`; `degenerate` = one bucket holds ≥95% of signals, so confidence carries no ranking information there; `non_monotone` = a higher bucket hits more than 5 points below a lower one (buckets with n≥100); `withheld` = an interval removed for a suspected judging artifact. Buckets without an MCP status are marked insufficient below n=100._

**v1 — the confidence on each signal row** (what `get_signals` serves) · snapshot 2026-12-06

| Market | Confidence bucket | Signals judged | Hits | Hit rate |
|---|---|---|---|---|
| Crypto | `[0.0,0.5)` | 255 | 117 | 45.9% |
| Crypto | `[0.5,0.6)` | 31,207 | 12,561 | 40.2% |
| Crypto | `[0.6,0.7)` | 689,968 | 273,976 | 39.7% |
| Crypto | `[0.7,0.8)` | 5,660,988 | 2,306,376 | 40.7% |
| Crypto | `[0.8,0.9)` | 10,172 | 3,936 | 38.7% |
| Crypto | `[0.9,1.0]` | 33,084 | 13,857 | 41.9% |
| KR stocks | `[0.5,0.6)` | 59 | 10 | 17.0% (insufficient sample, n<100) |
| KR stocks | `[0.6,0.7)` | 109,528 | 36,325 | 33.2% |
| KR stocks | `[0.7,0.8)` | 1,287,285 | 477,174 | 37.1% |
| KR stocks | `[0.8,0.9)` | 170 | 55 | 32.4% |
| KR stocks | `[0.9,1.0]` | 575 | 230 | 40.0% |
| US stocks | `[0.5,0.6)` | 21 | 7 | 33.3% (insufficient sample, n<100) |
| US stocks | `[0.6,0.7)` | 121,433 | 50,338 | 41.4% |
| US stocks | `[0.7,0.8)` | 980,561 | 443,828 | 45.3% |
| US stocks | `[0.8,0.9)` | 187 | 107 | 57.2% |
| US stocks | `[0.9,1.0]` | 420 | 226 | 53.8% |

- Crypto: window 2026-11-06 ~ 2026-12-06 · ECE 0.3332 · per-interval status: 15m `ok` · 30m `ok` · 240m `ok` · 1d `non_monotone` · combined `non_monotone`
- KR stocks: window 2026-11-06 ~ 2026-12-04 · ECE 0.3746 · per-interval status: 5m `ok` · 15m `ok` · 30m `ok` · combined `degenerate`
- US stocks: window 2026-11-06 ~ 2026-12-04 · ECE 0.2906 · per-interval status: 5m `ok` · 15m `ok` · 30m `ok` · combined `non_monotone`

**v2 — outcome-based confidence** (promoted 2026-08-20; used in the trade wait-gate) · snapshot 2026-12-06

| Market | Confidence bucket | Signals judged | Hits | Hit rate |
|---|---|---|---|---|
| Crypto | `[0.0,0.5)` | 6,400,989 | 2,602,693 | 40.7% |
| Crypto | `[0.5,0.6)` | 711 | 432 | 60.8% |
| Crypto | `[0.6,0.7)` | 1 | 0 | 0.0% (insufficient sample, n<100) |
| KR stocks | `[0.0,0.5)` | 1,395,701 | 513,214 | 36.8% |
| KR stocks | `[0.6,0.7)` | 5 | 1 | 20.0% (insufficient sample, n<100) |
| KR stocks | `[0.7,0.8)` | 1 | 0 | 0.0% (insufficient sample, n<100) |
| US stocks | `[0.0,0.5)` | 581,418 | 223,198 | 38.4% |
| US stocks | `[0.5,0.6)` | 517,989 | 269,700 | 52.1% |

- Crypto: window 2026-11-06 ~ 2026-12-06 · ECE 0.1566 · per-interval status: 15m `degenerate` · 30m `degenerate` · 240m `degenerate` · 1d `degenerate` · combined `degenerate`
- KR stocks: window 2026-11-06 ~ 2026-12-04 · ECE 0.1177 · per-interval status: 5m `degenerate` · 15m `degenerate` · 30m `degenerate` · combined `degenerate`
- US stocks: window 2026-11-06 ~ 2026-12-04 · ECE 0.0846 · per-interval status: 5m `degenerate` · 15m `degenerate` · 30m `ok` · combined `degenerate`

- **Lowest hit rate** (buckets with n≥100): Crypto v1 `[0.8,0.9)` 38.7% (n=10,172) · KR stocks v1 `[0.8,0.9)` 32.4% (n=170) · US stocks v1 `[0.6,0.7)` 41.4% (n=121,433) · Crypto v2 `[0.0,0.5)` 40.7% (n=6,400,989) · US stocks v2 `[0.0,0.5)` 38.4% (n=581,418)
- **Since last week**: no earlier record to compare yet.

_Source: get_signal_calibration(variant=v1, v2) · markets[*].all_intervals_excluding_withheld · MCP 2.0.0 · policy 2026-12-03-r1._

## Remarks by market

**Bengal(Crypto):** Crypto moved fast but hit a wall. The win rate sat at 35.1% with an average P&L of -0.927. Losses outpaced gains across the 6,659 trades. <img class="emoji-char" src="/characters/v2/crypto/face/02_sad.png" alt="Bengal" />

**Kosho(KR):** Korean equities showed a 52.1% win rate. The data shows a positive average P&L of 0.668 over 1,602 instances. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

**Maine(US):** US equities maintained a 44.5% win rate. The average P&L stayed positive at 0.21 despite a higher volume of losses than wins. <img class="emoji-char" src="/characters/v2/us/face/01_joy.png" alt="Maine" />

## Beom's quorum verdict

The quorum notes a period of significant friction. The total win rate of 39.4% and a negative average P&L of -0.477 across all markets show a prevailing downward trend. While the Korean and US markets held positive average P&L, the crypto market's 35.1% win rate and -0.927 average P&L weighed heavily on the collective results.

The data shows a profit factor of 0.68, where gross losses of 14,896.68 exceeded gross wins of 10,150.15. This represents a regime of high-frequency activity with a low success rate. The 39.4% win rate confirms that the majority of the 9,959 trades resulted in losses. <img class="emoji-char" src="/characters/v2/orchestrator/face/02_sad.png" alt="Beom" />

**Related**
- This week's journals: [2026-11-29 crypto](/journal/2026-11-29-crypto-journal-en/) · [2026-11-30 crypto](/journal/2026-11-30-crypto-journal-en/) · [2026-11-30 kr](/journal/2026-11-30-kr-journal-en/) · [2026-12-01 crypto](/journal/2026-12-01-crypto-journal-en/) · [2026-12-01 us](/journal/2026-12-01-us-journal-en/) · [2026-12-02 crypto](/journal/2026-12-02-crypto-journal-en/) · [2026-12-02 kr](/journal/2026-12-02-kr-journal-en/) · [2026-12-02 us](/journal/2026-12-02-us-journal-en/) · [2026-12-03 crypto](/journal/2026-12-03-crypto-journal-en/) · [2026-12-03 kr](/journal/2026-12-03-kr-journal-en/) · [2026-12-03 us](/journal/2026-12-03-us-journal-en/) · [2026-12-04 crypto](/journal/2026-12-04-crypto-journal-en/) · [2026-12-04 kr](/journal/2026-12-04-kr-journal-en/) · [2026-12-04 us](/journal/2026-12-04-us-journal-en/) · [2026-12-05 crypto](/journal/2026-12-05-crypto-journal-en/) · [2026-12-05 us](/journal/2026-12-05-us-journal-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-05 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
