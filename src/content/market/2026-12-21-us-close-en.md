---
title: "2026-12-21 US Market Read — Maine"
date: 2026-12-21T09:05:45+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-21
metrics:
  claim_id: "us-2026-12-21-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-18"
  prev_claim_id: "us-2026-12-20-structure-hold"
  prev_claim_verdict: "undecidable"
  prev_claim_reason: "no_new_snapshot"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-18"
  turnover_status: "ok"
  turnover_date: "2026-12-18"
  turnover_ratio_20d: 1.16
  turnover_up: "Technology +2.9%p · Consumer Cyclical +0.6%p"
  turnover_down: "Industrials -1.5%p · Financial Services -0.7%p"
ogImage: /og/market/2026-12-21-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-21-us-close/
altLang: ko
---

**Yesterday's call (2026-12-20, `us-2026-12-20-structure-hold`): Undecidable** — claimed the market structure state stays `neutral` after the 2026-12-18 snapshot. Evidence: no new daily snapshot yet; the market structure state read `neutral` as of 2026-12-18.

### What changed since yesterday — confirmed state changes

- No regime change confirmed for this market, global macro or the macro categories.

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-20 23:58 UTC · confirmed after 12-19 00:00 UTC up to 12-20 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-21-structure-hold`): the market structure state, `neutral` on the 2026-12-18 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | improving |
| Korea | sideways_bullish | improving |
| US | sideways_bearish | improving |
| Volatility | extreme_bearish | stable |
| Bonds | neutral | stable |
| Credit | neutral | stable |
| FX | bullish | stable |
| Liquidity | sideways_bullish | stable |
| Commodities | neutral | stable |
| Inflation | neutral | stable |

**Sectors/baskets** — strong: Technology · weak: Healthcare, Consumer Defensive, Industrials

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

- 🔴 12-23 — Medtronic plc. ex-dividend date (MDT)
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is calming, with the VIX classed extreme bearish. On the confirmed side sit a holiday week carrying the Fed, core PCE and final Q3 GDP; Algeria's 1.4% inflation claim stands against an ONS reading of 7.6% for October, and that gap is not settled. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Neither bonds nor credit shows a risk signal; both are neutral, and credit has no bearish items at all. The bond side holds a small tilt in each direction, which is not enough to call a change in funding conditions. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX leans bullish. Liquidity is classed sideways, leaning bullish, but underneath it is mixed, with more items pointing down than up, so the direction of flow is not yet clean. <img class="emoji-char" src="/characters/v2/forex/face/07_confident.png" alt="Sham" />
- **Nowel(Commodities):** Commodities sit in neutral, as does inflation, with few bearish readings in either. It feels like a season between harvests, where the ground is quiet and nothing has yet moved from supply into prices. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** The US is sideways with a bearish lean, though the trend is improving, and that matters more to me than any single session. Technology is carrying the strength, while Healthcare, Consumer Defensive and Industrials lag. That leaves the defensive and cyclical corners both soft beneath a leading growth sector. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto and Korea are sideways with a bullish lean, and the US is sideways with a bearish lean. All three are improving on trend. Two questions remain open: liquidity's mixed bullish lean against the US's bearish lean, and calm volatility alongside that same uneven liquidity picture. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

---

_As of 2026-12-21 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
