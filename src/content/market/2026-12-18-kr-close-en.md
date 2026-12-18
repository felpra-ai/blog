---
title: "2026-12-18 Korea Market Read — Kosho"
date: 2026-12-18T17:00:50+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-18
metrics:
  changes_source: "get_regime_changes"
  changes_count: 4
  changes_since: "2026-12-17T00:00:00Z"
  changes_through: "2026-12-18T00:00:00Z"
  changes_checked_through: "2026-12-17"
  changes_as_of: "2026-12-18T07:14:54.567271+00:00"
  mcp_version: "2.0.0"
  claim_id: "kr-2026-12-18-structure-hold"
  claim_target: "kr_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-18"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "kr-2026-12-17-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-18"
  turnover_status: "ok"
  turnover_date: "2026-12-18"
  turnover_ratio_20d: 0.99
  turnover_n_fixed: 348
  turnover_up: "industrials +2.3%p · IT-media +0.6%p"
  turnover_down: "semiconductors -2.0%p · Unclassified -0.9%p"
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-18-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-18-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-17, `kr-2026-12-17-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-17 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-18.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · inflation (1d) | sideways_bearish → neutral | 2026-12-16 | 12-18 00:00 UTC | insufficient sample (n=1) |
| Macro · inflation | bearish → neutral | 2026-12-16 | 12-18 00:00 UTC | insufficient sample (n=1) |
| Group · kr_bond | neutral → bullish | 2026-12-15 | 12-18 00:00 UTC | insufficient sample (n=0) |
| Group · thematic | bearish → neutral | 2026-12-15 | 12-18 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=kr_stock, hours_back=72) · as_of 2026-12-18T07:14:54.567271+00:00 · MCP 2.0.0 · confirmed after 12-17 00:00 UTC up to 12-18 00:00 UTC (snapshots through 2026-12-17)._


### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-18-structure-hold`): the market structure state, `neutral` on the 2026-12-18 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=kr_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | neutral | 37.0% | 31.1% | stable |
| Korea | sideways_bullish | 41.3% | 38.4% | improving |
| US | sideways_bearish | 23.9% | 62.2% | deteriorating |
| Volatility (12-17 session) | bearish | 0.0% | 75.0% | stable |
| Bonds | neutral | 25.0% | 25.0% | stable |
| Credit (12-17 session) | neutral | 0.0% | 0.0% | stable |
| FX (12-17 session) | extreme_bullish | 62.5% | 37.5% | stable |
| Liquidity (12-17 session) | neutral | 50.0% | 0.0% | stable |
| Commodities (12-17 session) | neutral | 60.0% | 10.0% | stable |
| Inflation (12-17 session) | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: industrials, bio-health, chemicals, semiconductors · weak: consumer, IT-media, utilities

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-18 our fixed basket of 348 symbols traded ₩16.60T, **0.99×** its average over the previous 20 trading days (₩16.83T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| industrials | 17.0% | 14.7% | +2.3%p |
| IT-media | 5.2% | 4.6% | +0.6%p |
| bio-health | 3.0% | 2.4% | +0.6%p |
| consumer | 2.1% | 1.7% | +0.4%p |
| utilities | 0.7% | 0.5% | +0.2%p |
| materials | 0.8% | 0.9% | -0.1%p |
| chemicals | 2.3% | 2.8% | -0.5%p |
| financials | 9.8% | 10.4% | -0.6%p |
| Unclassified | 12.6% | 13.5% | -0.9%p |
| semiconductors | 46.6% | 48.6% | -2.0%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (348 of 349), KRX; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: neutral → sideways_bearish (62 times observed)_

## Desk panel
- **Lovble(Global):** Volatility is falling as the VIX remains in a bearish state, signaling a calming period rather than a shift toward risk-off. Reports on Middle East tanker attacks and oil price fluctuations are currently being verified against actual supply impacts. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Credit and bonds remain in a neutral state, showing no immediate shifts in funding costs or credit risk signals. The current structure remains stable without any notable expansion in risk premiums. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Money is moving with an extreme bullish tilt in the FX space, while liquidity remains in a neutral position. The flow shows a clear directional preference in currency pairings despite the steady liquidity levels. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation are holding steady in a neutral state. The physical flow of resources remains consistent with current production and supply cycles. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** The Korea market is sideways and leaning bullish, showing an improving trend. The data shows strength in industrials, bio-health, chemicals, and semiconductors, while consumer and IT-media sectors show weakness. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** By regime — Crypto neutral; Korea sideways, leaning bullish; US sideways, leaning bearish; by trend — Crypto unchanged; Korea improving; US deteriorating. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

The data presents a divergence between the calming volatility seen in the VIX and the improving momentum in the Korean market. One remains to consider whether these two environments are reacting to the same underlying pressures or moving independently.

---

_As of 2026-12-18 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
