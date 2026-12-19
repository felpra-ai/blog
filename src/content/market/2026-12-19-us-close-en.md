---
title: "2026-12-19 US Market Read — Maine"
date: 2026-12-19T09:05:41+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-19
metrics:
  changes_source: "get_regime_changes"
  changes_count: 5
  changes_since: "2026-12-17T00:00:00Z"
  changes_through: "2026-12-18T00:00:00Z"
  changes_checked_through: "2026-12-17"
  changes_as_of: "2026-12-18T23:43:33.216613+00:00"
  mcp_version: "2.0.0"
  claim_id: "us-2026-12-19-structure-hold"
  claim_target: "us_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-18"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "us-2026-12-18-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-18"
  turnover_status: "ok"
  turnover_date: "2026-12-18"
  turnover_ratio_20d: 1.16
  turnover_n_fixed: 479
  turnover_up: "Technology +2.9%p · Consumer Cyclical +0.6%p"
  turnover_down: "Industrials -1.5%p · Financial Services -0.7%p"
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-19-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-19-us-close/
altLang: ko
---

**Yesterday's call (2026-12-18, `us-2026-12-18-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-17 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-18.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · inflation (1d) | sideways_bearish → neutral | 2026-12-16 | 12-18 00:00 UTC | insufficient sample (n=1) |
| Macro · inflation | bearish → neutral | 2026-12-16 | 12-18 00:00 UTC | insufficient sample (n=1) |
| Group · basic_materials | neutral → bearish | 2026-12-15 | 12-18 00:00 UTC | insufficient sample (n=0) |
| Group · energy | neutral → bearish | 2026-12-15 | 12-18 00:00 UTC | insufficient sample (n=0) |
| Group · financial_services | neutral → bearish | 2026-12-15 | 12-18 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=us_stock, hours_back=72) · as_of 2026-12-18T23:43:33.216613+00:00 · MCP 2.0.0 · confirmed after 12-17 00:00 UTC up to 12-18 00:00 UTC (snapshots through 2026-12-17)._


### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-19-structure-hold`): the market structure state, `neutral` on the 2026-12-18 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=us_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bullish | 53.9% | 22.6% | stable |
| Korea | sideways_bullish | 41.3% | 38.4% | improving |
| US | sideways_bearish | 30.7% | 54.8% | improving |
| Volatility | extreme_bearish | 0.0% | 75.0% | stable |
| Bonds | neutral | 25.0% | 12.5% | stable |
| Credit | neutral | 25.0% | 0.0% | stable |
| FX | extreme_bullish | 62.5% | 37.5% | stable |
| Liquidity | sideways_bullish | 25.0% | 50.0% | stable |
| Commodities | neutral | 40.0% | 10.0% | deteriorating |
| Inflation | neutral | 25.0% | 0.0% | stable |

**Sectors/baskets** — strong: Communication Services · weak: Healthcare, Consumer Defensive, Financial Services

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-18 our fixed basket of 479 symbols traded $264.2B, **1.16×** its average over the previous 20 trading days ($227.6B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Technology | 53.1% | 50.2% | +2.9%p |
| Consumer Cyclical | 10.3% | 9.7% | +0.6%p |
| Real Estate | 1.2% | 1.2% | 0.0%p |
| Consumer Defensive | 3.0% | 3.1% | -0.1%p |
| Utilities | 1.7% | 1.8% | -0.1%p |
| Communication Services | 8.4% | 8.6% | -0.2%p |
| Basic Materials | 1.1% | 1.3% | -0.2%p |
| Energy | 1.7% | 2.0% | -0.3%p |
| Healthcare | 6.8% | 7.3% | -0.5%p |
| Financial Services | 6.7% | 7.4% | -0.7%p |
| Industrials | 5.8% | 7.3% | -1.5%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (479 of 503), US exchanges; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-21 — DTE Energy Company ex-dividend date (DTE)
- 🔴 12-22 US pre-market — Paychex, Inc. earnings (PAYX)
- 🔴 12-23 — Medtronic plc. ex-dividend date (MDT)
- 🔴 12-23 US pre-market — General Mills, Inc. earnings (GIS)
- 🔴 12-23 22:30 KST — US GDP Release
- 🔴 12-23 22:30 KST — US PCE Price Index

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (65 times observed)_

## Desk panel
- **Lovble(Global):** A calmer tape today, with the VIX in an extreme bearish state, meaning volatility is falling rather than building. On the wires, the Fed's suspension of dollar transactions with Libya has squeezed imports and pushed the dinar to 12 per dollar, Esper says China is getting access to advanced US chips, and the BOJ looks set for its third hike of the year. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds and credit both sit at neutral, with no change in trend on either. Credit shows no bearish items at all, and I see no risk signal here today. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX is classed extreme bullish, though its instruments run in opposite directions, so this is a tilt and not a single verdict. Liquidity is classed sideways, leaning bullish, but more items underneath are bearish than bullish. <img class="emoji-char" src="/characters/v2/forex/face/07_confident.png" alt="Sham" />
- **Nowel(Commodities):** Commodities read neutral, yet their trend is deteriorating, a bit like weather turning before the season changes. Inflation holds at neutral and has not moved. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** The US remains sideways with a bearish lean, much as yesterday's read had it, though the trend is improving. Communication Services carries the market while Healthcare, Consumer Defensive and Financial Services lag, which tilts leadership toward the growth side of the tape. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** By regime — Crypto and Korea sideways, leaning bullish; US sideways, leaning bearish; by trend — Crypto unchanged; Korea and US improving. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

The panel does not line up. Lovble reads volatility as falling, and Sham has liquidity classed with a bullish lean, though more of its items point the other way. Maine, for his part, has the US leaning bearish, with an improving trend. The open question is whether these readings come closer together, or whether liquidity and the US keep pointing in different directions.

---

_As of 2026-12-19 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
