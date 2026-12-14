---
title: "2026-12-14 US Market Read — Maine"
date: 2026-12-14T09:05:33+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-14
metrics:
  changes_source: "get_regime_changes"
  changes_count: 0
  changes_since: "2026-12-12T00:00:00Z"
  changes_through: "2026-12-13T00:00:00Z"
  changes_checked_through: "2026-12-12"
  changes_as_of: "2026-12-13T23:42:02.807025+00:00"
  mcp_version: "2.0.0"
  claim_id: "us-2026-12-14-structure-hold"
  claim_target: "us_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-11"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
  prev_claim_id: "us-2026-12-13-structure-hold"
  prev_claim_verdict: "undecidable"
  prev_claim_reason: "no_new_snapshot"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-11"
  turnover_status: "ok"
  turnover_date: "2026-12-11"
  turnover_ratio_20d: 0.94
  turnover_n_fixed: 479
  turnover_up: "Communication Services +2.4%p · Energy +1.2%p"
  turnover_down: "Technology -2.8%p · Consumer Cyclical -1.0%p"
ogImage: /og/market/2026-12-14-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-14-us-close/
altLang: ko
---

**Yesterday's call (2026-12-13, `us-2026-12-13-structure-hold`): Undecidable** — claimed the market structure state stays `neutral` after the 2026-12-11 snapshot. Evidence: no new daily snapshot yet; get_market_context self.structure_regime.regime = `neutral` as of 2026-12-11.

### What changed since yesterday — confirmed state changes

- No regime change confirmed for this market, global macro or the macro categories.

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=us_stock, hours_back=72) · as_of 2026-12-13T23:42:02.807025+00:00 · MCP 2.0.0 · confirmed after 12-12 00:00 UTC up to 12-13 00:00 UTC (snapshots through 2026-12-12)._


### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-14-structure-hold`): the market structure state, `neutral` on the 2026-12-11 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=us_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 24.7% | 51.0% | stable |
| Korea | sideways_bullish | 54.2% | 26.9% | improving |
| US | sideways_bearish | 18.1% | 65.5% | improving |
| Volatility | neutral | 0.0% | 25.0% | stable |
| Bonds | bullish | 62.5% | 25.0% | stable |
| Credit | neutral | 25.0% | 0.0% | stable |
| FX | bearish | 50.0% | 50.0% | stable |
| Liquidity | neutral | 0.0% | 0.0% | stable |
| Commodities | bearish | 60.0% | 30.0% | stable |
| Inflation | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: Communication Services · weak: Energy, Crypto ETFs, Utilities

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-11 our fixed basket of 479 symbols traded $215.7B, **0.94×** its average over the previous 20 trading days ($228.9B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Communication Services | 10.7% | 8.3% | +2.4%p |
| Energy | 3.1% | 1.9% | +1.2%p |
| Financial Services | 8.0% | 6.9% | +1.1%p |
| Utilities | 2.3% | 1.8% | +0.5%p |
| Basic Materials | 1.3% | 1.2% | +0.1%p |
| Industrials | 7.1% | 7.2% | -0.1%p |
| Real Estate | 1.1% | 1.2% | -0.1%p |
| Consumer Defensive | 2.8% | 3.1% | -0.3%p |
| Healthcare | 6.1% | 7.0% | -0.9%p |
| Consumer Cyclical | 8.6% | 9.6% | -1.0%p |
| Technology | 49.0% | 51.8% | -2.8%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (479 of 503), US exchanges; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-15 US after close — Oracle Corporation earnings (ORCL)
- 🔴 12-15 — Extra Space Storage Inc ex-dividend date (EXR)
- 🔴 12-15 — Best Buy Co., Inc. ex-dividend date (BBY)
- 🔴 12-15 — Public Storage ex-dividend date (PSA)
- 🔴 12-15 — Iron Mountain Incorporated (Del ex-dividend date (IRM)
- 🔴 12-15 — Crown Castle Inc. ex-dividend date (CCI)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (64 times observed)_

## Desk panel
- **Lovble(Global):** No clear direction in volatility today, and crypto is still soft on quantum-security and rate worries while analysts look for gold to bounce back next week. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit gives no warning either way and stays neutral; bonds tilt to the bullish side. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX tilts bearish. Liquidity is flat, with nothing moving in it. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities have gone cool and bearish, like a field between harvests, and inflation stays neutral beneath them. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** Over the wider stretch the US is still sideways with a bearish lean, though the trend is improving. Communication Services carries the tape, while Energy, Utilities and the crypto ETFs lag behind. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto's trend is unchanged, and Korea and the US are improving. Sham and Nowel both have bearish tilts, Bsho has a bullish one in bonds, and the open question is whether the improvement in the US carries on. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-14 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
