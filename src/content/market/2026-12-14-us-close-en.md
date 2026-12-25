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
  claim_id: "us-2026-12-14-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-11"
  prev_claim_id: "us-2026-12-13-structure-hold"
  prev_claim_verdict: "undecidable"
  prev_claim_reason: "no_new_snapshot"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-11"
  turnover_status: "ok"
  turnover_date: "2026-12-11"
  turnover_ratio_20d: 0.94
  turnover_up: "Communication Services +2.4%p · Energy +1.2%p"
  turnover_down: "Technology -2.8%p · Consumer Cyclical -1.0%p"
ogImage: /og/market/2026-12-14-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-14-us-close/
altLang: ko
---

**Yesterday's call (2026-12-13, `us-2026-12-13-structure-hold`): Undecidable** — claimed the market structure state stays `neutral` after the 2026-12-11 snapshot. Evidence: no new daily snapshot yet; the market structure state read `neutral` as of 2026-12-11.

### What changed since yesterday — confirmed state changes

- No regime change confirmed for this market, global macro or the macro categories.

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-13 23:42 UTC · confirmed after 12-12 00:00 UTC up to 12-13 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-14-structure-hold`): the market structure state, `neutral` on the 2026-12-11 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | stable |
| Korea | sideways_bullish | improving |
| US | sideways_bearish | improving |
| Volatility | neutral | stable |
| Bonds | bullish | stable |
| Credit | neutral | stable |
| FX | bearish | stable |
| Liquidity | neutral | stable |
| Commodities | bearish | stable |
| Inflation | neutral | stable |

**Sectors/baskets** — strong: Communication Services · weak: Energy, Crypto ETFs, Utilities

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-11 our fixed basket traded $215.7B, **0.94×** its average over the previous 20 trading days ($228.9B).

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

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, US exchanges; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-15 — Extra Space Storage Inc ex-dividend date (EXR)
- 🔴 12-15 — Best Buy Co., Inc. ex-dividend date (BBY)
- 🔴 12-15 — Public Storage ex-dividend date (PSA)
- 🔴 12-15 — Iron Mountain Incorporated (Del ex-dividend date (IRM)
- 🔴 12-15 — Crown Castle Inc. ex-dividend date (CCI)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** No clear direction in volatility today, and crypto is still soft on quantum-security and rate worries while analysts look for gold to bounce back next week. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit gives no warning either way and stays neutral; bonds tilt to the bullish side. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX tilts bearish. Liquidity is flat, with nothing moving in it. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities have gone cool and bearish, like a field between harvests, and inflation stays neutral beneath them. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** Over the wider stretch the US is still sideways with a bearish lean, though the trend is improving. Communication Services carries the tape, while Energy, Utilities and the crypto ETFs lag behind. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto's trend is unchanged, and Korea and the US are improving. Sham and Nowel both have bearish tilts, Bsho has a bullish one in bonds, and the open question is whether the improvement in the US carries on. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

---

_As of 2026-12-14 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
