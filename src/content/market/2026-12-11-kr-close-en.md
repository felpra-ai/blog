---
title: "2026-12-11 Korea Market Read — Kosho"
date: 2026-12-11T17:00:39+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-11
metrics:
  changes_source: "get_regime_changes"
  changes_count: 4
  changes_since: "2026-12-10T00:00:00Z"
  changes_through: "2026-12-11T00:00:00Z"
  changes_checked_through: "2026-12-10"
  changes_as_of: "2026-12-11T07:57:56.404469+00:00"
  mcp_version: "2.0.0"
  claim_id: "kr-2026-12-11-structure-hold"
  claim_target: "kr_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-11"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "kr-2026-12-10-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-11"
  turnover_status: "ok"
  turnover_date: "2026-12-11"
  turnover_ratio_20d: 0.91
  turnover_n_fixed: 325
  turnover_up: "industrials +2.9%p · Unclassified +1.9%p"
  turnover_down: "semiconductors -5.8%p · chemicals -0.2%p"
ogImage: /og/market/2026-12-11-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-11-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-10, `kr-2026-12-10-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-10 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-11.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1d) | neutral → sideways_bearish | 2026-12-09 | 12-11 00:00 UTC | insufficient sample (n=0) |
| Macro · commodities (1d) | sideways_bearish → bullish | 2026-12-09 | 12-11 00:00 UTC | insufficient sample (n=0) |
| Macro · energy (1d) | sideways_bearish → neutral | 2026-12-09 | 12-11 00:00 UTC | insufficient sample (n=0) |
| Macro · forex (1d) | bullish → sideways_bullish | 2026-12-09 | 12-11 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=kr_stock, hours_back=72) · as_of 2026-12-11T07:57:56.404469+00:00 · MCP 2.0.0 · confirmed after 12-10 00:00 UTC up to 12-11 00:00 UTC (snapshots through 2026-12-10)._


### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-11-structure-hold`): the market structure state, `neutral` on the 2026-12-11 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=kr_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 15.2% | 69.3% | stable |
| Korea | sideways_bullish | 54.2% | 26.9% | improving |
| US | sideways_bearish | 18.9% | 61.8% | stable |
| Volatility (12-10 session) | neutral | 0.0% | 25.0% | stable |
| Bonds (12-09 session) | neutral | 50.0% | 12.5% | stable |
| Credit (12-10 session) | bearish | 25.0% | 50.0% | stable |
| FX (12-09 session) | neutral | 37.5% | 25.0% | stable |
| Liquidity (12-10 session) | neutral | 25.0% | 25.0% | stable |
| Commodities (12-09 session) | bullish | 80.0% | 10.0% | stable |
| Inflation (12-10 session) | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: financials, industrials, chemicals, consumer · weak: —

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-11 our fixed basket of 325 symbols traded ₩14.94T, **0.91×** its average over the previous 20 trading days (₩16.40T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| industrials | 15.8% | 12.9% | +2.9%p |
| Unclassified | 14.9% | 13.0% | +1.9%p |
| financials | 10.7% | 9.4% | +1.3%p |
| materials | 0.8% | 0.6% | +0.2%p |
| consumer | 1.8% | 1.8% | 0.0%p |
| utilities | 0.6% | 0.6% | 0.0%p |
| IT-media | 4.2% | 4.3% | -0.1%p |
| chemicals | 2.4% | 2.6% | -0.2%p |
| bio-health | 2.3% | 2.5% | -0.2%p |
| semiconductors | 46.5% | 52.3% | -5.8%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA paper-trades with complete data on all 21 days (325 of 327), KRX; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: neutral → sideways_bearish (62 times observed)_

## Desk panel
- **Lovble(Global):** Inflation data knocked US stocks and Asia followed, but volatility has not picked a direction. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit leans bearish, and that is the weak spot; bonds hold neutral for now. <img class="emoji-char" src="/characters/v2/bond/face/10_suspicious.png" alt="Bsho" />
- **Sham(FX):** FX neutral. Liquidity neutral. Nothing moving in the plumbing yet. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities stay firm even as oil slips on the Iran vote, while inflation sits neutral, like a crop still weighing its harvest. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea trades sideways with a bullish lean and an improving trend, and financials, industrials, chemicals and consumer all show strength. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Korea is improving while Crypto and US hold unchanged. Bsho points to credit and Kosho to Korean breadth, and the open question is whether those two keep pulling apart. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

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
