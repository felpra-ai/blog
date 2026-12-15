---
title: "2026-12-15 US Market Read — Maine"
date: 2026-12-15T09:05:38+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-15
metrics:
  changes_source: "get_regime_changes"
  changes_count: 0
  changes_since: "2026-12-13T00:00:00Z"
  changes_through: "2026-12-14T00:00:00Z"
  changes_checked_through: "2026-12-13"
  changes_as_of: "2026-12-14T23:09:25.524977+00:00"
  mcp_version: "2.0.0"
  claim_id: "us-2026-12-15-structure-hold"
  claim_target: "us_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-14"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "us-2026-12-14-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-14"
  turnover_status: "ok"
  turnover_date: "2026-12-14"
  turnover_ratio_20d: 1.02
  turnover_n_fixed: 479
  turnover_up: "Financial Services +1.8%p · Consumer Cyclical +0.8%p"
  turnover_down: "Technology -4.6%p · Real Estate -0.1%p"
ogImage: /og/market/2026-12-15-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-15-us-close/
altLang: ko
---

**Yesterday's call (2026-12-14, `us-2026-12-14-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-11 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-14.

### What changed since yesterday — confirmed state changes

- No regime change confirmed for this market, global macro or the macro categories.

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=us_stock, hours_back=72) · as_of 2026-12-14T23:09:25.524977+00:00 · MCP 2.0.0 · confirmed after 12-13 00:00 UTC up to 12-14 00:00 UTC (snapshots through 2026-12-13)._


### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-15-structure-hold`): the market structure state, `neutral` on the 2026-12-14 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=us_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 20.8% | 57.3% | improving |
| Korea | sideways_bullish | 66.5% | 20.9% | stable |
| US | sideways_bearish | 14.1% | 72.5% | stable |
| Volatility | neutral | 0.0% | 0.0% | stable |
| Bonds | bearish | 50.0% | 50.0% | stable |
| Credit | neutral | 25.0% | 25.0% | stable |
| FX | bearish | 50.0% | 50.0% | stable |
| Liquidity | neutral | 25.0% | 0.0% | stable |
| Commodities | sideways_bearish | 20.0% | 50.0% | stable |
| Inflation | sideways_bearish | 50.0% | 50.0% | stable |

**Sectors/baskets** — strong: Communication Services · weak: Financial Services, Consumer Cyclical, Technology

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-14 our fixed basket of 479 symbols traded $232.6B, **1.02×** its average over the previous 20 trading days ($228.2B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Financial Services | 8.8% | 7.0% | +1.8%p |
| Consumer Cyclical | 10.4% | 9.6% | +0.8%p |
| Healthcare | 7.7% | 7.0% | +0.7%p |
| Consumer Defensive | 3.5% | 3.1% | +0.4%p |
| Communication Services | 8.8% | 8.5% | +0.3%p |
| Energy | 2.2% | 1.9% | +0.3%p |
| Utilities | 2.1% | 1.9% | +0.2%p |
| Industrials | 7.2% | 7.1% | +0.1%p |
| Basic Materials | 1.3% | 1.2% | +0.1%p |
| Real Estate | 1.1% | 1.2% | -0.1%p |
| Technology | 46.8% | 51.4% | -4.6%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (479 of 503), US exchanges; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-16 US after close — Nordson Corporation earnings (NDSN)
- 🔴 12-16 — T. Rowe Price Group, Inc. ex-dividend date (TROW)
- 🔴 12-16 — Prologis, Inc. ex-dividend date (PLD)
- 🔴 12-16 — Camden Property Trust ex-dividend date (CPT)
- 🔴 12-16 — VICI Properties Inc. ex-dividend date (VICI)
- 🔴 12-16 US pre-market — Jabil Inc. earnings (JBL)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (64 times observed)_

## Desk panel
- **Lovble(Global):** A quiet tape with no lean in volatility either way, while the White House holds an unusual hearing on charges against Fed Governor Lisa Cook. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds tilt bearish, and credit gives no warning in either direction. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** The dollar side tilts bearish. Liquidity is flat, with no sign of drain. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation both drift sideways with a bearish lean, like a field waiting out a dry spell. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Maine(US):** Stepping back, the US sits sideways with a bearish lean and no change in trend; Communication Services holds up while Financial Services, Consumer Cyclical and Technology lag. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto's trend is improving, while Korea and the US hold where they were. The open question is whether that improvement in crypto spreads or stays on its own. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-15 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
