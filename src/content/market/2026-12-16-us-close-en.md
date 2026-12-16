---
title: "2026-12-16 US Market Read — Maine"
date: 2026-12-16T09:05:53+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-16
metrics:
  changes_source: "get_regime_changes"
  changes_count: 4
  changes_since: "2026-12-14T00:00:00Z"
  changes_through: "2026-12-15T00:00:00Z"
  changes_checked_through: "2026-12-14"
  changes_as_of: "2026-12-15T23:23:08.770087+00:00"
  mcp_version: "2.0.0"
  claim_id: "us-2026-12-16-structure-hold"
  claim_target: "us_stock:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-15"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "us-2026-12-15-structure-hold"
  prev_claim_verdict: "invalidated"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-15"
  turnover_status: "ok"
  turnover_date: "2026-12-15"
  turnover_ratio_20d: 0.96
  turnover_n_fixed: 479
  turnover_up: "Financial Services +1.9%p · Energy +0.5%p"
  turnover_down: "Technology -1.7%p · Communication Services -1.2%p"
ogImage: /og/market/2026-12-16-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-16-us-close/
altLang: ko
---

**Yesterday's call (2026-12-15, `us-2026-12-15-structure-hold`): Invalidated** — claimed the market structure state stays `neutral` after the 2026-12-14 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-15.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1d) | sideways_bearish → bearish | 2026-12-11 | 12-15 00:00 UTC | insufficient sample (n=0) |
| Macro · forex (1d) | sideways_bullish → bullish | 2026-12-11 | 12-15 00:00 UTC | insufficient sample (n=1) |
| Macro · liquidity | bearish → neutral | 2026-12-11 | 12-15 00:00 UTC | insufficient sample (n=0) |
| Group · dividend | bullish → neutral | 2026-12-10 | 12-15 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=us_stock, hours_back=72) · as_of 2026-12-15T23:23:08.770087+00:00 · MCP 2.0.0 · confirmed after 12-14 00:00 UTC up to 12-15 00:00 UTC (snapshots through 2026-12-14)._


### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-16-structure-hold`): the market structure state, `bearish` on the 2026-12-15 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=us_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 20.9% | 54.7% | stable |
| Korea | sideways_bullish | 52.4% | 28.4% | deteriorating |
| US | sideways_bearish | 11.6% | 79.1% | stable |
| Volatility | neutral | 0.0% | 25.0% | stable |
| Bonds | bullish | 37.5% | 50.0% | stable |
| Credit | neutral | 25.0% | 25.0% | stable |
| FX | sideways_bearish | 50.0% | 50.0% | stable |
| Liquidity | neutral | 50.0% | 0.0% | stable |
| Commodities | extreme_bullish | 60.0% | 20.0% | stable |
| Inflation | sideways_bearish | 25.0% | 50.0% | stable |

**Sectors/baskets** — strong: — · weak: Energy, Utilities, Consumer Cyclical

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-15 our fixed basket of 479 symbols traded $217.0B, **0.96×** its average over the previous 20 trading days ($226.3B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Financial Services | 9.1% | 7.2% | +1.9%p |
| Energy | 2.5% | 2.0% | +0.5%p |
| Utilities | 2.3% | 1.9% | +0.4%p |
| Healthcare | 7.3% | 7.1% | +0.2%p |
| Basic Materials | 1.4% | 1.2% | +0.2%p |
| Real Estate | 1.3% | 1.2% | +0.1%p |
| Industrials | 7.2% | 7.2% | 0.0%p |
| Consumer Defensive | 3.2% | 3.2% | 0.0%p |
| Consumer Cyclical | 9.6% | 9.8% | -0.2%p |
| Communication Services | 7.4% | 8.6% | -1.2%p |
| Technology | 48.8% | 50.5% | -1.7%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (479 of 503), US exchanges; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-16 US pre-market — Jabil Inc. earnings (JBL)
- 🔴 12-17 US after close — Lennar Corporation earnings (LEN)
- 🔴 12-17 — Ares Management Corporation ex-dividend date (ARES)
- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🔴 12-17 US pre-market — General Mills, Inc. earnings (GIS)
- 🔴 12-17 US pre-market — Cintas Corporation earnings (CTAS)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (65 times observed)_

## Desk panel
- **Lovble(Global):** Volatility shows no clear direction while Euro futures rebounded as Treasury yields moved lower. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds lean bullish while credit remains neutral. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX sits sideways with a bearish lean and liquidity remains neutral. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities are extremely bullish while inflation leans bearish. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Maine(US):** US markets are sideways and leaning bearish, with Energy, Utilities, and Consumer Cyclical showing weakness. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** The trend for Crypto and US remains unchanged while Korea is deteriorating; the data shows a divergence where commodity strength and bond tilts contrast with a weakening domestic trend. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-16 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
