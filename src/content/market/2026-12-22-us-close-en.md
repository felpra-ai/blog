---
title: "2026-12-22 US Market Read — Maine"
date: 2026-12-22T09:05:42+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-22
metrics:
  claim_id: "us-2026-12-22-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-21"
  prev_claim_id: "us-2026-12-21-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-21"
  turnover_status: "ok"
  turnover_date: "2026-12-21"
  turnover_ratio_20d: 0.85
  turnover_up: "Communication Services +2.0%p · Consumer Cyclical +0.4%p"
  turnover_down: "Technology -1.6%p · Industrials -0.4%p"
ogImage: /og/market/2026-12-22-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-22-us-close/
altLang: ko
---

**Yesterday's call (2026-12-21, `us-2026-12-21-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-18 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-21.

### What changed since yesterday — confirmed state changes

- No regime change confirmed for this market, global macro or the macro categories.

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-21 23:38 UTC · confirmed after 12-20 00:00 UTC up to 12-21 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-22-structure-hold`): the market structure state, `neutral` on the 2026-12-21 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | neutral | stable |
| Korea | sideways_bullish | stable |
| US | sideways_bearish | stable |
| Volatility | bearish | stable |
| Bonds | bullish | stable |
| Credit | neutral | stable |
| FX | sideways_bearish | stable |
| Liquidity | bearish | stable |
| Commodities | neutral | stable |
| Inflation | sideways_bearish | stable |

**Sectors/baskets** — strong: Communication Services, Technology · weak: Consumer Cyclical, Consumer Defensive, Industrials

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-21 our fixed basket traded $196.2B, **0.85×** its average over the previous 20 trading days ($229.7B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Communication Services | 10.6% | 8.6% | +2.0%p |
| Consumer Cyclical | 10.2% | 9.8% | +0.4%p |
| Consumer Defensive | 3.2% | 3.1% | +0.1%p |
| Real Estate | 1.3% | 1.2% | +0.1%p |
| Energy | 2.0% | 2.0% | 0.0%p |
| Financial Services | 7.3% | 7.4% | -0.1%p |
| Healthcare | 7.1% | 7.2% | -0.1%p |
| Basic Materials | 1.1% | 1.2% | -0.1%p |
| Utilities | 1.6% | 1.8% | -0.2%p |
| Industrials | 6.8% | 7.2% | -0.4%p |
| Technology | 48.8% | 50.4% | -1.6%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, US exchanges; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 — Medtronic plc. ex-dividend date (MDT)
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is easing; the tape is calm, not tense. The confirmed item on the calendar is this week's inflation report, while the talk of inflation and liquidity risks to a Christmas rally is still headline framing, not an outcome. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Credit is neutral, with no deterioration showing in its trend. Bonds carry a bullish tilt, though the instruments inside that group point in opposite directions, so I read it as a tilt and nothing firmer. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity is bearish, and that is the clearer of my two lines today. FX is classed sideways, leaning bearish, but it is mixed underneath, with more items bullish than the label implies. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Inflation is moving sideways with a bearish lean, much like a season that has stopped warming without yet turning cold. Commodities sit at neutral, so nothing in raw materials is pushing prices hard in either direction for now. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Maine(US):** The US remains sideways with a bearish lean and an unchanged trend, so yesterday's read still stands without that making today any more certain. Leadership is narrow: Communication Services and Technology are carrying the strength, while Consumer Cyclical, Consumer Defensive and Industrials lag behind, which is how a tired stretch tends to look when only the growth names keep their footing. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
By regime — Crypto neutral; Korea sideways, leaning bullish; US sideways, leaning bearish; by trend — unchanged everywhere. 

**Beom(Chair):** No market changed trend today. The US leans bearish, Korea leans bullish and crypto sits neutral, all within sideways ranges. The desk agrees that volatility is calm and liquidity is soft. Still open is what the inflation report adds, given that inflation leans bearish and FX is mixed beneath its label. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

---

_As of 2026-12-22 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
