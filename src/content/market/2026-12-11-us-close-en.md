---
title: "2026-12-11 US Market Read — Maine"
date: 2026-12-11T09:05:43+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-11
metrics:
  changes_source: "get_regime_changes"
  changes_count: 5
  changes_since: "2026-12-09T00:00:00Z"
  changes_through: "2026-12-10T00:00:00Z"
  changes_checked_through: "2026-12-09"
  changes_as_of: "2026-12-10T23:52:49.038748+00:00"
  mcp_version: "2.0.0"
  claim_id: "us-2026-12-11-structure-hold"
  claim_target: "us_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-10"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "us-2026-12-10-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-10"
  turnover_status: "ok"
  turnover_date: "2026-12-10"
  turnover_ratio_20d: 0.99
  turnover_n_fixed: 443
  turnover_up: "Financial Services +0.9%p · Industrials +0.6%p"
  turnover_down: "Technology -1.4%p · Consumer Cyclical -0.4%p"
ogImage: /og/market/2026-12-11-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-11-us-close/
altLang: ko
---

**Yesterday's call (2026-12-10, `us-2026-12-10-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-09 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-10.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1w) | bearish → neutral | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · credit (1w) | neutral → sideways_bearish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · liquidity (1w) | neutral → bearish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · liquidity | neutral → bearish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · vix (1w) | sideways_bullish → bullish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=us_stock, hours_back=72) · as_of 2026-12-10T23:52:49.038748+00:00 · MCP 2.0.0 · confirmed after 12-09 00:00 UTC up to 12-10 00:00 UTC (snapshots through 2026-12-09)._


### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-11-structure-hold`): the market structure state, `neutral` on the 2026-12-10 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=us_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 16.4% | 68.8% | stable |
| Korea | sideways_bullish | 66.5% | 18.1% | improving |
| US | sideways_bearish | 18.9% | 61.8% | stable |
| Volatility | neutral | 0.0% | 25.0% | stable |
| Bonds | neutral | 50.0% | 12.5% | stable |
| Credit | bearish | 25.0% | 50.0% | stable |
| FX (12-09 session) | sideways_bearish | 37.5% | 50.0% | stable |
| Liquidity | neutral | 25.0% | 25.0% | stable |
| Commodities (12-09 session) | bullish | 80.0% | 10.0% | stable |
| Inflation | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: Communication Services · weak: Crypto ETFs, Utilities, Technology

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-10 our fixed basket of 443 symbols traded $215.3B, **0.99×** its average over the previous 20 trading days ($217.9B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Financial Services | 8.1% | 7.2% | +0.9%p |
| Industrials | 7.6% | 7.0% | +0.6%p |
| Utilities | 2.2% | 1.9% | +0.3%p |
| Energy | 1.8% | 1.7% | +0.1%p |
| Real Estate | 1.2% | 1.1% | +0.1%p |
| Consumer Defensive | 3.2% | 3.2% | 0.0%p |
| Basic Materials | 1.3% | 1.3% | 0.0%p |
| Communication Services | 8.4% | 8.5% | -0.1%p |
| Healthcare | 6.5% | 6.8% | -0.3%p |
| Consumer Cyclical | 9.6% | 10.0% | -0.4%p |
| Technology | 50.0% | 51.4% | -1.4%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA paper-trades with complete data on all 21 days (443 of 463), US exchanges; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-14 — Regency Centers Corporation ex-dividend date (REG)
- 🔴 12-14 — Fidelity National Information S ex-dividend date (FIS)
- 🔴 12-14 — Eversource Energy (D/B/A) ex-dividend date (ES)
- 🔴 12-15 US after close — Oracle Corporation earnings (ORCL)
- 🔴 12-15 — Public Storage ex-dividend date (PSA)
- 🔴 12-15 — UDR, Inc. ex-dividend date (UDR)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (63 times observed)_

## Desk panel
- **Lovble(Global):** Rate hikes lead the headlines, with families feeling the squeeze, but volatility is not picking a side. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit is the weak spot, leaning bearish, while bonds hold neutral and show little either way. <img class="emoji-char" src="/characters/v2/bond/face/10_suspicious.png" alt="Bsho" />
- **Sham(FX):** FX drifts sideways with a bearish tilt, and that read is from an earlier session. Liquidity flat. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities run bullish, like a field still green late in the season, yet inflation sits neutral and has not followed them up. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** Pulling back from the day, the US moves sideways with a bearish lean and no change in trend; Communication Services carries the tape while Technology, Utilities and crypto ETFs sag beneath it. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Korea is the one market improving, while Crypto and the US hold their trends. Bsho points to credit, Nowel to firm commodities, and Maine to a soft US. Whether Korea can keep pulling away from the other two is still open. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-11 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
