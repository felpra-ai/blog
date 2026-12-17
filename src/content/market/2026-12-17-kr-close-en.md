---
title: "2026-12-17 Korea Market Read — Kosho"
date: 2026-12-17T17:00:48+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-17
metrics:
  changes_source: "get_regime_changes"
  changes_count: 5
  changes_since: "2026-12-16T00:00:00Z"
  changes_through: "2026-12-17T00:00:00Z"
  changes_checked_through: "2026-12-16"
  changes_as_of: "2026-12-17T07:17:33.123754+00:00"
  mcp_version: "2.0.0"
  claim_id: "kr-2026-12-17-structure-hold"
  claim_target: "kr_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-17"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "kr-2026-12-16-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-17"
  turnover_status: "ok"
  turnover_date: "2026-12-17"
  turnover_ratio_20d: 0.82
  turnover_n_fixed: 348
  turnover_up: "IT-media +2.0%p · Unclassified +0.9%p"
  turnover_down: "industrials -1.0%p · chemicals -0.7%p"
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-17-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-17-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-16, `kr-2026-12-16-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-16 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-17.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1w) | neutral → extreme_bearish | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |
| Macro · commodities (1w) | extreme_bearish → bearish | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |
| Macro · commodities (1d) | bullish → extreme_bullish | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |
| Macro · energy (1d) | neutral → bearish | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |
| Macro · vix (1w) | bullish → neutral | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=kr_stock, hours_back=72) · as_of 2026-12-17T07:17:33.123754+00:00 · MCP 2.0.0 · confirmed after 12-16 00:00 UTC up to 12-17 00:00 UTC (snapshots through 2026-12-16)._


### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-17-structure-hold`): the market structure state, `neutral` on the 2026-12-17 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=kr_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | neutral | 32.9% | 34.7% | stable |
| Korea | sideways_bullish | 44.4% | 33.8% | deteriorating |
| US | sideways_bearish | 15.3% | 72.1% | deteriorating |
| Volatility (12-16 session) | neutral | 0.0% | 25.0% | stable |
| Bonds | bearish | 25.0% | 50.0% | stable |
| Credit (12-16 session) | neutral | 0.0% | 25.0% | stable |
| FX (12-16 session) | extreme_bullish | 62.5% | 37.5% | stable |
| Liquidity (12-16 session) | neutral | 50.0% | 0.0% | stable |
| Commodities (12-16 session) | neutral | 40.0% | 20.0% | stable |
| Inflation (12-16 session) | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: semiconductors, financials, industrials, materials · weak: utilities, bio-health, consumer

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-17 our fixed basket of 348 symbols traded ₩13.93T, **0.82×** its average over the previous 20 trading days (₩16.93T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| IT-media | 6.4% | 4.4% | +2.0%p |
| Unclassified | 14.3% | 13.4% | +0.9%p |
| utilities | 0.5% | 0.5% | 0.0%p |
| financials | 10.2% | 10.3% | -0.1%p |
| consumer | 1.6% | 1.7% | -0.1%p |
| semiconductors | 48.5% | 48.8% | -0.3%p |
| materials | 0.7% | 1.0% | -0.3%p |
| bio-health | 2.0% | 2.4% | -0.4%p |
| chemicals | 2.1% | 2.8% | -0.7%p |
| industrials | 13.7% | 14.7% | -1.0%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (348 of 349), KRX; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: neutral → sideways_bearish (62 times observed)_

## Desk panel
- **Lovble(Global):** A quiet tape with one headline. Volatility has no clear direction, and the reading dates from the 12-16 session. The only top story, repeated several times over, is analysts' view of the yen as they see Japanese rates reaching 2%; that is an analyst outlook, not a policy decision. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** The risk sits in bonds, which lean bearish. Because that group mixes instruments that move in opposite directions, the tilt carries no single meaning. Credit, as of the 12-16 session, stays neutral, and nothing there contradicts the bond picture. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX is extreme bullish, and liquidity is neutral, both as of the 12-16 session. The FX group also mixes opposite-direction instruments, so this is a strong tilt, not a verdict on the dollar, and liquidity shows no pull in either direction. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation both sit at neutral, read from the 12-16 session. Supply and prices are standing still for now, like a field between seasons, and neither one gives finance a fresh push. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea trades sideways with a bullish lean, and yesterday's read held, though the trend is now deteriorating. Semiconductors, financials, industrials and materials carry the strength, while utilities, bio-health and consumer lag. The weak side includes the consumer names closest to household spending. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto is neutral and its trend unchanged. Korea is sideways with a bullish lean, and the US is sideways with a bearish lean, both on deteriorating trends. The desk agrees the macro rows are mostly quiet, and several of them are dated to the 12-16 session. The open question is whether Korea's bullish lean holds while its trend weakens alongside the US. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-16](/track-record/2026-12-16-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-17 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
