---
title: "2026-12-10 US Market Read — Maine"
date: 2026-12-10T09:05:44+09:00
description: "US market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-10
metrics:
  changes_source: "get_regime_changes"
  changes_count: 6
  changes_since: "2026-12-07T00:00:00Z"
  changes_through: "2026-12-09T00:00:00Z"
  changes_checked_through: "2026-12-08"
  changes_as_of: "2026-12-09T23:53:04.915505+00:00"
  mcp_version: "2.0.0"
  claim_id: "us-2026-12-10-structure-hold"
  claim_target: "us_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-09"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  turnover_status: "ok"
  turnover_date: "2026-12-09"
  turnover_ratio_20d: 0.9
  turnover_n_fixed: 438
  turnover_up: "Financial Services +1.6%p · Consumer Cyclical +0.9%p"
  turnover_down: "Technology -2.3%p · Industrials -0.2%p"
ogImage: /og/market/2026-12-10-us-close-en--us--07_confident.jpg
altUrl: /market/2026-12-10-us-close/
altLang: ko
---

### What changed since the last read — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · commodities (1d) | bullish → sideways_bearish | 2026-12-04 | 12-08 00:00 UTC | insufficient sample (n=0) |
| Macro · inflation (1d) | sideways_bearish → neutral | 2026-12-04 | 12-08 00:00 UTC | insufficient sample (n=0) |
| Macro · liquidity (1d) | extreme_bearish → bearish | 2026-12-04 | 12-08 00:00 UTC | insufficient sample (n=0) |
| Macro · forex (1d) | sideways_bullish → bullish | 2026-12-07 | 12-09 00:00 UTC | insufficient sample (n=0) |
| Macro · inflation | bearish → neutral | 2026-12-07 | 12-09 00:00 UTC | insufficient sample (n=0) |
| Macro · vix (1d) | extreme_bearish → neutral | 2026-12-07 | 12-09 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._ _The previous read was more than 72 hours ago; only the last 72 hours are shown._

_Source: get_regime_changes(market=us_stock, hours_back=72) · as_of 2026-12-09T23:53:04.915505+00:00 · MCP 2.0.0 · confirmed after 12-07 00:00 UTC up to 12-09 00:00 UTC (snapshots through 2026-12-08)._


### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-10-structure-hold`): the market structure state, `neutral` on the 2026-12-09 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=us_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 12.7% | 69.5% | deteriorating |
| Korea | sideways_bullish | 75.4% | 12.0% | improving |
| US | sideways_bullish | 39.4% | 38.4% | deteriorating |
| Volatility | neutral | 0.0% | 50.0% | stable |
| Bonds | sideways_bullish | 62.5% | 0.0% | stable |
| Credit | neutral | 0.0% | 0.0% | stable |
| FX | sideways_bearish | 37.5% | 50.0% | stable |
| Liquidity | bearish | 25.0% | 50.0% | stable |
| Commodities | bullish | 80.0% | 10.0% | stable |
| Inflation | neutral | 0.0% | 0.0% | stable |

**Sectors/baskets** — strong: Communication Services, Industrials, Real Estate, Energy · weak: Financial Services, Utilities, Crypto ETFs

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-09 our fixed basket of 438 symbols traded $199.2B, **0.90×** its average over the previous 20 trading days ($221.0B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Financial Services | 8.7% | 7.1% | +1.6%p |
| Consumer Cyclical | 10.8% | 9.9% | +0.9%p |
| Utilities | 1.9% | 1.8% | +0.1%p |
| Basic Materials | 1.4% | 1.2% | +0.1%p |
| Real Estate | 1.3% | 1.2% | +0.1%p |
| Energy | 1.8% | 1.8% | -0.0%p |
| Communication Services | 8.6% | 8.7% | -0.1%p |
| Healthcare | 6.5% | 6.6% | -0.1%p |
| Industrials | 6.9% | 7.0% | -0.2%p |
| Consumer Defensive | 3.0% | 3.2% | -0.2%p |
| Technology | 49.1% | 51.4% | -2.3%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA paper-trades with complete data on all 21 days (438 of 458), US exchanges; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-10 US pre-market — Ciena Corporation earnings (CIEN)
- 🔴 12-10 22:30 KST — US CPI Release
- 🔴 12-11 US after close — The Cooper Companies, Inc. earnings (COO)
- 🔴 12-11 US after close — lululemon athletica inc. earnings (LULU)
- 🔴 12-11 US after close — Costco Wholesale Corporation earnings (COST)
- 🔴 12-14 — Regency Centers Corporation ex-dividend date (REG)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (63 times observed)_

## Desk panel
- **Lovble(Global):** No clear direction in volatility today, and the Fed's rate path is still an open question. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit gives no signal either way. Bonds drift sideways, though the lean is toward the bullish side. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity is bearish. FX goes sideways, tilted bearish. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities are in bullish shape, like a field heading into harvest, yet none of it has reached inflation, which stays neutral. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** The US still leans bullish within a sideways range, but the trend underneath has been deteriorating. Communication Services and Industrials are carrying the tape while Financial Services lags. <img class="emoji-char" src="/characters/v2/us/face/07_confident.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Lovble finds volatility undecided and Sham calls liquidity bearish. Maine has the US slipping. Crypto is deteriorating too, and Korea alone is improving, so the question is which way that gap closes. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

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
