---
title: "2026-12-15 Korea Market Read — Kosho"
date: 2026-12-15T17:00:38+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-15
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-14T00:00:00Z"
  changes_through: "2026-12-15T00:00:00Z"
  changes_checked_through: "2026-12-14"
  changes_as_of: "2026-12-15T07:28:56.552823+00:00"
  mcp_version: "2.0.0"
  claim_id: "kr-2026-12-15-structure-hold"
  claim_target: "kr_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-15"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "kr-2026-12-14-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-15"
  turnover_status: "ok"
  turnover_date: "2026-12-15"
  turnover_ratio_20d: 1.05
  turnover_n_fixed: 348
  turnover_up: "financials +4.9%p · Unclassified +1.2%p"
  turnover_down: "semiconductors -4.4%p · industrials -2.6%p"
ogImage: /og/market/2026-12-15-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-15-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-14, `kr-2026-12-14-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-14 snapshot. Evidence: get_market_context self.structure_regime.regime = `neutral` as of 2026-12-15.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1d) | sideways_bearish → bearish | 2026-12-11 | 12-15 00:00 UTC | insufficient sample (n=0) |
| Macro · forex (1d) | sideways_bullish → bullish | 2026-12-11 | 12-15 00:00 UTC | insufficient sample (n=1) |
| Macro · liquidity | bearish → neutral | 2026-12-11 | 12-15 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=kr_stock, hours_back=72) · as_of 2026-12-15T07:28:56.552823+00:00 · MCP 2.0.0 · confirmed after 12-14 00:00 UTC up to 12-15 00:00 UTC (snapshots through 2026-12-14)._


### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-15-structure-hold`): the market structure state, `neutral` on the 2026-12-15 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=kr_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 19.6% | 63.3% | stable |
| Korea | sideways_bullish | 52.4% | 28.4% | deteriorating |
| US | sideways_bearish | 14.1% | 72.5% | stable |
| Volatility (12-14 session) | neutral | 0.0% | 0.0% | stable |
| Bonds (12-14 session) | bearish | 50.0% | 50.0% | stable |
| Credit (12-14 session) | neutral | 25.0% | 25.0% | stable |
| FX (12-14 session) | sideways_bearish | 50.0% | 50.0% | stable |
| Liquidity (12-14 session) | neutral | 25.0% | 0.0% | stable |
| Commodities (12-14 session) | sideways_bearish | 20.0% | 50.0% | stable |
| Inflation (12-14 session) | sideways_bearish | 50.0% | 50.0% | stable |

**Sectors/baskets** — strong: industrials, utilities, IT-media, consumer · weak: bio-health

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-15 our fixed basket of 348 symbols traded ₩17.63T, **1.05×** its average over the previous 20 trading days (₩16.78T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| financials | 14.9% | 10.0% | +4.9%p |
| Unclassified | 14.1% | 12.9% | +1.2%p |
| bio-health | 2.9% | 2.4% | +0.5%p |
| IT-media | 4.5% | 4.3% | +0.2%p |
| consumer | 1.9% | 1.7% | +0.2%p |
| utilities | 0.7% | 0.5% | +0.2%p |
| materials | 1.0% | 1.0% | 0.0%p |
| chemicals | 2.5% | 2.8% | -0.3%p |
| industrials | 12.2% | 14.8% | -2.6%p |
| semiconductors | 45.2% | 49.6% | -4.4%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (348 of 349), KRX; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: neutral → sideways_bearish (62 times observed)_

## Desk panel
- **Lovble(Global):** There is no clear volatility direction today as the VIX remains neutral amid high-priority news regarding Ukraine and recession signals. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds are bearish while credit remains neutral. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX is sideways and leaning bearish, with liquidity staying neutral. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation are both sideways and leaning bearish. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Kosho(KR):** Korea is sideways and leaning bullish but the trend is deteriorating, with industrials and utilities showing strength against bio-health. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** By trend — Crypto and US are unchanged, while Korea is deteriorating; the data shows a divergence where domestic sentiment is weakening despite a sideways lean in global assets. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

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
