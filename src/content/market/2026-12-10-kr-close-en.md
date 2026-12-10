---
title: "2026-12-10 Korea Market Read — Kosho"
date: 2026-12-10T17:00:37+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-10
metrics:
  changes_source: "get_regime_changes"
  changes_count: 5
  changes_since: "2026-12-09T00:00:00Z"
  changes_through: "2026-12-10T00:00:00Z"
  changes_checked_through: "2026-12-09"
  changes_as_of: "2026-12-10T07:48:16.371199+00:00"
  mcp_version: "2.0.0"
  claim_id: "kr-2026-12-10-structure-hold"
  claim_target: "kr_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-10"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "kr-2026-12-09-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-10"
  turnover_status: "ok"
  turnover_date: "2026-12-10"
  turnover_ratio_20d: 1.33
  turnover_n_fixed: 320
  turnover_up: "Unclassified +3.7%p · financials +0.9%p"
  turnover_down: "semiconductors -5.8%p · chemicals -0.3%p"
ogImage: /og/market/2026-12-10-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-10-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-09, `kr-2026-12-09-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-09 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-10.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1w) | bearish → neutral | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · credit (1w) | neutral → sideways_bearish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · liquidity (1w) | neutral → bearish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · liquidity | neutral → bearish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · vix (1w) | sideways_bullish → bullish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=kr_stock, hours_back=72) · as_of 2026-12-10T07:48:16.371199+00:00 · MCP 2.0.0 · confirmed after 12-09 00:00 UTC up to 12-10 00:00 UTC (snapshots through 2026-12-09)._


### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-10-structure-hold`): the market structure state, `neutral` on the 2026-12-10 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=kr_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 14.8% | 67.9% | deteriorating |
| Korea | sideways_bullish | 66.5% | 18.1% | improving |
| US | sideways_bullish | 39.4% | 38.4% | deteriorating |
| Volatility (12-09 session) | neutral | 0.0% | 50.0% | stable |
| Bonds | neutral | 50.0% | 0.0% | stable |
| Credit (12-09 session) | neutral | 0.0% | 0.0% | stable |
| FX (12-09 session) | sideways_bearish | 37.5% | 50.0% | stable |
| Liquidity (12-09 session) | bearish | 25.0% | 50.0% | stable |
| Commodities (12-09 session) | bullish | 80.0% | 10.0% | stable |
| Inflation (12-09 session) | neutral | 0.0% | 0.0% | stable |

**Sectors/baskets** — strong: consumer, semiconductors, financials, IT-media · weak: —

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-10 our fixed basket of 320 symbols traded ₩21.26T, **1.33×** its average over the previous 20 trading days (₩16.04T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 16.2% | 12.5% | +3.7%p |
| financials | 10.4% | 9.5% | +0.9%p |
| IT-media | 4.6% | 4.0% | +0.6%p |
| industrials | 13.4% | 13.0% | +0.4%p |
| consumer | 2.0% | 1.7% | +0.3%p |
| utilities | 0.8% | 0.6% | +0.2%p |
| bio-health | 2.5% | 2.5% | 0.0%p |
| materials | 0.6% | 0.6% | 0.0%p |
| chemicals | 2.3% | 2.6% | -0.3%p |
| semiconductors | 47.1% | 52.9% | -5.8%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA paper-trades with complete data on all 21 days (320 of 322), KRX; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-10 22:30 KST — US CPI Release
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: neutral → sideways_bearish (62 times observed)_

## Desk panel
- **Lovble(Global):** Volatility shows no clear direction as the dollar stabilizes and focus shifts to inflation data. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds and credit both sit in a neutral state. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX remains sideways with a bearish lean while liquidity is bearish. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities are bullish while inflation remains neutral. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea is sideways and leaning bullish with an improving trend, led by consumer, semiconductors, financials, and IT-media. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** By trend, Crypto and US are deteriorating while Korea is improving; the markets are diverging significantly today. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-10 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
