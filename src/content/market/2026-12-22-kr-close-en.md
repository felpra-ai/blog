---
title: "2026-12-22 Korea Market Read — Kosho"
date: 2026-12-22T17:00:52+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-22
metrics:
  claim_id: "kr-2026-12-22-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-22"
  prev_claim_id: "kr-2026-12-21-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-22"
  turnover_status: "ok"
  turnover_date: "2026-12-22"
  turnover_ratio_20d: 0.7
  turnover_up: "industrials +6.3%p · materials +0.6%p"
  turnover_down: "semiconductors -4.2%p · financials -1.6%p"
ogImage: /og/market/2026-12-22-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-22-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-21, `kr-2026-12-21-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-21 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-22.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · liquidity | neutral → bearish | 2026-12-18 | 12-22 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-22 07:55 UTC · confirmed after 12-21 00:00 UTC up to 12-22 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-22-structure-hold`): the market structure state, `neutral` on the 2026-12-22 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | stable |
| Korea | sideways_bullish | stable |
| US | sideways_bearish | stable |
| Volatility (12-21 session) | bearish | stable |
| Bonds | bullish | stable |
| Credit (12-21 session) | neutral | stable |
| FX (12-21 session) | sideways_bullish | stable |
| Liquidity (12-21 session) | bearish | stable |
| Commodities (12-21 session) | neutral | stable |
| Inflation (12-21 session) | sideways_bearish | stable |

**Sectors/baskets** — strong: materials, industrials, chemicals, financials · weak: consumer, IT-media, utilities

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-22 our fixed basket traded ₩11.78T, **0.70×** its average over the previous 20 trading days (₩16.92T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| industrials | 21.4% | 15.1% | +6.3%p |
| materials | 1.6% | 1.0% | +0.6%p |
| bio-health | 2.5% | 2.4% | +0.1%p |
| utilities | 0.6% | 0.5% | +0.1%p |
| consumer | 1.7% | 1.7% | 0.0%p |
| IT-media | 4.5% | 4.7% | -0.2%p |
| chemicals | 2.3% | 2.7% | -0.4%p |
| Unclassified | 12.9% | 13.7% | -0.8%p |
| financials | 8.7% | 10.3% | -1.6%p |
| semiconductors | 43.7% | 47.9% | -4.2%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, KRX; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 22:30 KST — US GDP Release
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-29 — KIWOOM ex-dividend date (039490)
- 🟡 12-29 — Seobu T&D ex-dividend date (006730)
- 🟡 12-29 — Celltrionph ex-dividend date (068760)
- 🟡 12-29 — SUNIC SYSTEM ex-dividend date (171090)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is falling and markets are calming, as confirmed by the bearish VIX reading. The news of a tanker fire in the Strait of Hormuz and gold hitting a three-week low are the primary drivers of the current headlines. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** The credit market remains neutral, while the bond market shows a bullish tilt. I am watching the funding costs and the stability of the credit structure despite the lack of a clear trend. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Money is moving into a sideways FX environment that leans bullish, though liquidity is currently bearish. The flow of capital is shifting toward a more bullish orientation in the currency markets. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities are neutral while inflation sits sideways with a bearish lean. The physical flow of resources remains steady, though the pressure of sticky core inflation is visible in the data. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Kosho(KR):** The Korea market is sideways and leaning bullish, with materials, industrials, chemicals, and financials showing strength over consumer and IT-media sectors. The data confirms the previous day's observation remains steady. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** By regime — Crypto and US sideways, leaning bearish; Korea sideways, leaning bullish; by trend — unchanged everywhere. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

The tension between falling volatility and the leaning bullishness of the Korean market remains an open question. Additionally, the contrast between bearish liquidity and the leaning bullishness of the Korean market presents a split in the current data.

---

_As of 2026-12-22 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
