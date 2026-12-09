---
title: "2026-12-09 Korea Market Read — Kosho"
date: 2026-12-09T17:00:35+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-09
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-08T00:00:00Z"
  changes_through: "2026-12-09T00:00:00Z"
  changes_checked_through: "2026-12-08"
  changes_as_of: "2026-12-09T07:51:51.112120+00:00"
  mcp_version: "2.0.0"
  claim_id: "kr-2026-12-09-structure-hold"
  claim_target: "kr_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-09"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "kr-2026-12-08-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-09"
ogImage: /og/market/2026-12-09-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-09-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-08, `kr-2026-12-08-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-08 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-09.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · forex (1d) | sideways_bullish → bullish | 2026-12-07 | 12-09 00:00 UTC | insufficient sample (n=0) |
| Macro · inflation | bearish → neutral | 2026-12-07 | 12-09 00:00 UTC | insufficient sample (n=0) |
| Macro · vix (1d) | extreme_bearish → neutral | 2026-12-07 | 12-09 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=kr_stock, hours_back=72) · as_of 2026-12-09T07:51:51.112120+00:00 · MCP 2.0.0 · confirmed after 12-08 00:00 UTC up to 12-09 00:00 UTC (snapshots through 2026-12-08)._


### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-09-structure-hold`): the market structure state, `neutral` on the 2026-12-09 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=kr_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 9.5% | 78.2% | deteriorating |
| Korea | sideways_bullish | 75.4% | 12.0% | improving |
| US | sideways_bullish | 40.8% | 37.8% | stable |
| Volatility (12-08 session) | neutral | 0.0% | 50.0% | stable |
| Bonds | sideways_bullish | 62.5% | 0.0% | stable |
| Credit (12-08 session) | neutral | 0.0% | 25.0% | stable |
| FX (12-08 session) | sideways_bearish | 50.0% | 50.0% | stable |
| Liquidity (12-08 session) | bearish | 0.0% | 75.0% | stable |
| Commodities (12-08 session) | neutral | 40.0% | 20.0% | stable |
| Inflation (12-08 session) | neutral | 0.0% | 0.0% | stable |

**Sectors/baskets** — strong: utilities, financials, materials, IT-media · weak: bio-health

### This week's calendar

- 🔴 12-10 04:00 KST — FOMC Meeting
- 🔴 12-10 22:30 KST — US CPI Release
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: neutral → sideways_bearish (62 times observed)_

## Desk panel
- **Lovble(Global):** The Fed held rates, with the November CPI due Thursday, and volatility shows no clear direction either way. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit gives no warning yet, though it gives no comfort either. Bonds drift sideways with a bullish tilt, and that is about all one can say of them. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity is draining. FX moves sideways and leans bearish. Neither has moved off where it was. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation are both resting in neutral, like fields between harvest and frost, with nothing yet moving from the ground into prices. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea trades sideways with a bullish lean, and the trend is improving. Utilities, financials, materials and IT-media carry it, while bio-health lags behind. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Kosho reports Korea improving, Crypto is deteriorating and the US is unchanged. Three markets are heading three ways, and Thursday's CPI is the open question. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-09 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
