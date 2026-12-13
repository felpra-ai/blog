---
title: "2026-12-13 US Market Read — Maine"
date: 2026-12-13T09:05:28+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-13
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-11T00:00:00Z"
  changes_through: "2026-12-12T00:00:00Z"
  changes_checked_through: "2026-12-11"
  changes_as_of: "2026-12-12T23:53:48.927896+00:00"
  mcp_version: "2.0.0"
  claim_id: "us-2026-12-13-structure-hold"
  claim_target: "us_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-11"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "us-2026-12-12-structure-hold"
  prev_claim_verdict: "undecidable"
  prev_claim_reason: "no_new_snapshot"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-11"
  turnover_status: "ok"
  turnover_date: "2026-12-11"
  turnover_ratio_20d: 0.94
  turnover_n_fixed: 426
  turnover_up: "Communication Services +2.5%p · Energy +1.1%p"
  turnover_down: "Technology -2.9%p · Consumer Cyclical -1.1%p"
ogImage: /og/market/2026-12-13-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-13-us-close/
altLang: ko
---

**Yesterday's call (2026-12-12, `us-2026-12-12-structure-hold`): Undecidable** — claimed the market structure state stays `neutral` after the 2026-12-11 snapshot. Evidence: no new daily snapshot yet; get_market_context self.structure_regime.regime = `neutral` as of 2026-12-11.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · credit | neutral → bearish | 2026-12-10 | 12-12 00:00 UTC | insufficient sample (n=0) |
| Macro · forex | bullish → extreme_bullish | 2026-12-10 | 12-12 00:00 UTC | insufficient sample (n=0) |
| Macro · liquidity (1d) | bearish → neutral | 2026-12-10 | 12-12 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=us_stock, hours_back=72) · as_of 2026-12-12T23:53:48.927896+00:00 · MCP 2.0.0 · confirmed after 12-11 00:00 UTC up to 12-12 00:00 UTC (snapshots through 2026-12-11)._


### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-13-structure-hold`): the market structure state, `neutral` on the 2026-12-11 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=us_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 19.9% | 55.0% | stable |
| Korea | sideways_bullish | 54.2% | 26.9% | improving |
| US | sideways_bearish | 18.1% | 65.5% | improving |
| Volatility | neutral | 0.0% | 25.0% | stable |
| Bonds | bullish | 62.5% | 25.0% | stable |
| Credit | neutral | 25.0% | 0.0% | stable |
| FX | bearish | 50.0% | 50.0% | stable |
| Liquidity | neutral | 0.0% | 0.0% | stable |
| Commodities | bearish | 60.0% | 30.0% | stable |
| Inflation | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: Communication Services, Crypto ETFs · weak: Energy, Utilities, Financial Services

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-11 our fixed basket of 426 symbols traded $200.9B, **0.94×** its average over the previous 20 trading days ($213.8B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Communication Services | 11.1% | 8.6% | +2.5%p |
| Energy | 2.7% | 1.6% | +1.1%p |
| Financial Services | 8.3% | 7.3% | +1.0%p |
| Utilities | 2.4% | 1.9% | +0.5%p |
| Basic Materials | 1.4% | 1.3% | +0.1%p |
| Real Estate | 1.1% | 1.1% | 0.0%p |
| Industrials | 6.6% | 6.7% | -0.1%p |
| Consumer Defensive | 2.8% | 3.1% | -0.3%p |
| Healthcare | 5.9% | 6.7% | -0.8%p |
| Consumer Cyclical | 8.9% | 10.0% | -1.1%p |
| Technology | 48.8% | 51.7% | -2.9%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA paper-trades with complete data on all 21 days (426 of 446), US exchanges; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-14 — Eversource Energy (D/B/A) ex-dividend date (ES)
- 🔴 12-14 — Fidelity National Information S ex-dividend date (FIS)
- 🔴 12-14 — Regency Centers Corporation ex-dividend date (REG)
- 🔴 12-15 US after close — Oracle Corporation earnings (ORCL)
- 🔴 12-15 — Devon Energy Corporation ex-dividend date (DVN)
- 🔴 12-15 — Best Buy Co., Inc. ex-dividend date (BBY)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (64 times observed)_

## Desk panel
- **Lovble(Global):** No clear direction in volatility, even with the Gulf in the headlines: Houthi strikes on a Saudi pipeline, Riyadh and Jeddah, and the Iran conflict feeding into U.S. pump and grocery prices. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit shows no strain and no comfort either, sitting neutral; bonds tilt to the bullish side. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX tilts bearish. Liquidity is flat. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities lean bearish, oddly calm for a day when pipelines are under fire, and inflation is neutral, like a field after the harvest, waiting on the weather. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** The US is drifting sideways with a bearish lean, though the trend is improving, and inside it Communication Services and Crypto ETFs hold the strong end while Energy, Utilities and Financial Services sit at the weak end. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Lovble finds no volatility direction despite the Gulf news, and Sham and Nowel describe flat liquidity and leaning-bearish FX and commodities. Crypto's trend is unchanged; Korea and the US are improving. The open question is whether that improvement in equities carries while crypto stays sideways. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-13 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
