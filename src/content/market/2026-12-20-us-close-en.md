---
title: "2026-12-20 US Market Read — Maine"
date: 2026-12-20T09:05:43+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-20
metrics:
  claim_id: "us-2026-12-20-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-18"
  prev_claim_id: "us-2026-12-19-structure-hold"
  prev_claim_verdict: "undecidable"
  prev_claim_reason: "no_new_snapshot"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-18"
  turnover_status: "ok"
  turnover_date: "2026-12-18"
  turnover_ratio_20d: 1.16
  turnover_up: "Technology +2.9%p · Consumer Cyclical +0.6%p"
  turnover_down: "Industrials -1.5%p · Financial Services -0.7%p"
ogImage: /og/market/2026-12-20-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-20-us-close/
altLang: ko
---

**Yesterday's call (2026-12-19, `us-2026-12-19-structure-hold`): Undecidable** — claimed the market structure state stays `neutral` after the 2026-12-18 snapshot. Evidence: no new daily snapshot yet; the market structure state read `neutral` as of 2026-12-18.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (short run) | bearish → neutral | 2026-12-17 | 12-19 00:00 UTC |
| Macro · commodities (short run) | extreme_bullish → neutral | 2026-12-17 | 12-19 00:00 UTC |
| Macro · energy (short run) | bearish → neutral | 2026-12-17 | 12-19 00:00 UTC |
| Market · US | bearish → neutral | 2026-12-17 | 12-19 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-19 23:37 UTC · confirmed after 12-18 00:00 UTC up to 12-19 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-20-structure-hold`): the market structure state, `neutral` on the 2026-12-18 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | stable |
| Korea | sideways_bullish | improving |
| US | sideways_bearish | improving |
| Volatility | extreme_bearish | stable |
| Bonds | neutral | stable |
| Credit | neutral | stable |
| FX | bullish | stable |
| Liquidity | sideways_bullish | stable |
| Commodities | neutral | stable |
| Inflation | neutral | stable |

**Sectors/baskets** — strong: Communication Services, Technology · weak: Consumer Defensive, Real Estate, Healthcare

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-18 our fixed basket traded $264.2B, **1.16×** its average over the previous 20 trading days ($227.6B).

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

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, US exchanges; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-21 — DTE Energy Company ex-dividend date (DTE)
- 🔴 12-23 — Medtronic plc. ex-dividend date (MDT)
- 🔴 12-23 22:30 KST — US GDP Release
- 🔴 12-23 22:30 KST — US PCE Price Index

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Calm on the volatility front today. The VIX sits in an extreme bearish state, which here means volatility is falling, and the high-priority headlines are elsewhere: food inflation above 20% in 15 states and the FCT in November, the US-China auto dispute over Washington's Chinese car ban, and France tightening security as inflation protests run toward Christmas. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** I will start with credit, where nothing is leaning bearish and the regime reads neutral. Bonds are neutral too, with a slight bullish tilt that carries no single meaning because the instruments point in opposite directions. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX tilts bullish. Liquidity is classed sideways, leaning bullish, but more of its items lean bearish than bullish, so the picture underneath stays mixed and I would not call it a direction yet. <img class="emoji-char" src="/characters/v2/forex/face/07_confident.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation both sit at neutral, like a field between seasons with nothing yet turning. The food inflation and protest headlines are about prices people pay, but today's resource data has not moved off neutral to match them. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** The US is sideways, leaning bearish, with the trend improving, and that improvement is the part I keep coming back to over a longer stretch. Communication Services and Technology lead while Consumer Defensive, Real Estate and Healthcare trail, so the strength sits with the industries that tend to carry growth rather than with the defensive end. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto and Korea are sideways, leaning bullish, and the US is sideways, leaning bearish. Korea and the US are improving and Crypto is unchanged. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

Two questions are still open. Lovble reads volatility as calming, while Sham describes liquidity as sideways, leaning bullish but mixed underneath. Those two reads do not line up neatly, and today's data does not settle which one says more. Maine's US lean is bearish while Sham's liquidity is classed leaning bullish. That gap is on the record too, though not explained, and I will leave both questions with the desk.

---

_As of 2026-12-20 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
