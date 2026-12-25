---
title: "2026-12-25 US Market Read — Maine"
date: 2026-12-25T09:05:47+09:00
description: "US market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-25
metrics:
  claim_id: "us-2026-12-25-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-24"
  prev_claim_id: "us-2026-12-24-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-24"
  turnover_status: "ok"
  turnover_date: "2026-12-24"
  turnover_ratio_20d: 0.39
  turnover_up: "Technology +2.6%p · Communication Services +0.8%p"
  turnover_down: "Healthcare -1.5%p · Industrials -0.8%p"
ogImage: /og/market/2026-12-25-us-close-en--us--07_confident.jpg
altUrl: /market/2026-12-25-us-close/
altLang: ko
---

**Yesterday's call (2026-12-24, `us-2026-12-24-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-23 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-24.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (longer run) | extreme_bearish → neutral | 2026-12-22 | 12-24 00:00 UTC |
| Macro · inflation (longer run) | neutral → sideways_bearish | 2026-12-22 | 12-24 00:00 UTC |
| Macro · liquidity (longer run) | bearish → neutral | 2026-12-22 | 12-24 00:00 UTC |
| Macro · vix (longer run) | neutral → risk-on | 2026-12-22 | 12-24 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-24 23:32 UTC · confirmed after 12-23 00:00 UTC up to 12-24 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-25-structure-hold`): the market structure state, `neutral` on the 2026-12-24 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | stable |
| Korea | sideways_bullish | improving |
| US | sideways_bullish | stable |
| Volatility | extreme_bearish | stable |
| Bonds | bullish | stable |
| Credit | bullish | stable |
| FX | neutral | stable |
| Liquidity | neutral | stable |
| Commodities | extreme_bullish | stable |
| Inflation | sideways_bearish | stable |

**Sectors/baskets** — strong: Communication Services, Technology, Energy, Industrials · weak: Consumer Defensive, Basic Materials

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-24 our fixed basket traded $83.6B, **0.39×** its average over the previous 20 trading days ($213.8B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Technology | 52.4% | 49.8% | +2.6%p |
| Communication Services | 9.5% | 8.7% | +0.8%p |
| Energy | 2.1% | 2.0% | +0.1%p |
| Consumer Cyclical | 9.9% | 10.0% | -0.1%p |
| Real Estate | 1.1% | 1.2% | -0.1%p |
| Financial Services | 7.4% | 7.6% | -0.2%p |
| Consumer Defensive | 2.8% | 3.1% | -0.3%p |
| Utilities | 1.5% | 1.8% | -0.3%p |
| Basic Materials | 0.9% | 1.2% | -0.3%p |
| Industrials | 6.4% | 7.2% | -0.8%p |
| Healthcare | 5.9% | 7.4% | -1.5%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, US exchanges; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-28 — McCormick & Company, Incorporat ex-dividend date (MKC)
- 🔴 12-28 — Altria Group, Inc. ex-dividend date (MO)
- 🔴 12-29 — American Tower Corporation (REI ex-dividend date (AMT)
- 🔴 12-29 — Invitation Homes Inc. ex-dividend date (INVH)
- 🔴 12-30 — Franklin Templeton, Inc. ex-dividend date (BEN)
- 🔴 12-31 — Alexandria Real Estate Equities ex-dividend date (ARE)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is falling, and the day opens calm, with the VIX in an extreme bearish state. From Tokyo, faster core inflation is confirmed; further Bank of Japan hikes are still an expectation, though the headlines now lean firmly that way. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** I will begin with the blemish: a minority of the bond group still leans bearish, even with the overall tilt bullish. Credit is also bullish, and there the bearish side is empty. <img class="emoji-char" src="/characters/v2/bond/face/07_confident.png" alt="Bsho" />
- **Sham(FX):** No direction in FX today; the two sides are evenly matched. Liquidity is neutral as well, but what lean there is sits on the bearish side. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Oil, grain and gold belong to the part of the market closest to the soil, and commodities as a group are extremely bullish. Inflation has not taken on the same weather: it is sideways, leaning bearish. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Maine(US):** Yesterday's read held, and the longer picture in the US is much as it was, sideways with a bullish lean and no change in trend. Technology and communication services are among the strong groups, with energy and industrials beside them, while consumer defensive and basic materials trail. <img class="emoji-char" src="/characters/v2/us/face/07_confident.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto, Korea and the US are all sideways, leaning bullish. The trend is where they part: Korea is improving, Crypto and the US are unchanged. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

One question stays open. Lovble sees volatility falling hard, Bsho has credit clearly bullish, and Maine's US market is still moving sideways with only a lean. Which of these describes the market best: the calm, the strength in credit, or the hesitation in stocks?

---

_As of 2026-12-25 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
