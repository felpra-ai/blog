---
title: "2026-12-08 US Market Read — Maine"
date: 2026-12-08T09:05:33+09:00
description: "US market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-08
metrics:
  changes_source: "get_regime_changes"
  changes_count: 0
  changes_since: "2026-12-06T00:00:00Z"
  changes_through: "2026-12-07T00:00:00Z"
  changes_checked_through: "2026-12-06"
  changes_as_of: "2026-12-07T23:08:22.763769+00:00"
  mcp_version: "2.0.0"
  claim_id: "us-2026-12-08-structure-hold"
  claim_target: "us_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-07"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "us-2026-12-07-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-07"
ogImage: /og/market/2026-12-08-us-close-en--us--07_confident.jpg
altUrl: /market/2026-12-08-us-close/
altLang: ko
---

**Yesterday's call (2026-12-07, `us-2026-12-07-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-04 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-07.

### What changed since yesterday — confirmed state changes

- No regime change confirmed for this market, global macro or the macro categories.

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=us_stock, hours_back=72) · as_of 2026-12-07T23:08:22.763769+00:00 · MCP 2.0.0 · confirmed after 12-06 00:00 UTC up to 12-07 00:00 UTC (snapshots through 2026-12-06)._


### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-08-structure-hold`): the market structure state, `neutral` on the 2026-12-07 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=us_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 7.7% | 82.6% | deteriorating |
| Korea | sideways_bullish | 64.2% | 16.0% | improving |
| US | sideways_bullish | 39.8% | 36.3% | stable |
| Volatility | neutral | 0.0% | 25.0% | stable |
| Bonds | neutral | 37.5% | 0.0% | stable |
| Credit | neutral | 0.0% | 25.0% | stable |
| FX (12-04 session) | bullish | 37.5% | 50.0% | stable |
| Liquidity | bearish | 0.0% | 75.0% | stable |
| Commodities (12-04 session) | sideways_bearish | 60.0% | 20.0% | stable |
| Inflation | neutral | 25.0% | 0.0% | stable |

**Sectors/baskets** — strong: Communication Services, Industrials, Real Estate · weak: Financial Services, Energy, Crypto ETFs

### This week's calendar

- 🔴 12-08 US pre-market — AutoZone, Inc. earnings (AZO)
- 🔴 12-09 US after close — lululemon athletica inc. earnings (LULU)
- 🔴 12-09 US after close — Caseys General Stores, Inc. earnings (CASY)
- 🔴 12-09 — HP Inc. ex-dividend date (HPQ)
- 🔴 12-10 04:00 KST — FOMC Meeting
- 🔴 12-10 US after close — Adobe Inc. earnings (ADBE)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (63 times observed)_

## Desk panel
- **Lovble(Global):** No clear direction in volatility today, so the Fed-Treasury idea and a 94% rate-hike probability are carrying the tape. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit carries a faint bearish tint, though bonds and credit both stay neutral and nothing in either has broken. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity is draining, bearish and unchanged. FX tilts bullish on older data. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities drift sideways with a bearish lean, like a field waiting out the frost, and inflation sits neutral. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** Pulling back from the day, the US is still sideways with a bullish lean, the trend unchanged; Communication Services and Industrials hold up while Financial Services and Energy lag. <img class="emoji-char" src="/characters/v2/us/face/07_confident.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Sham flags draining liquidity, and Maine sees a quiet US. Crypto is deteriorating, Korea improving, the US unchanged, and the open question is which way they converge. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-08 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
