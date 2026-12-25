---
title: "2026-12-15 US Market Read — Maine"
date: 2026-12-15T09:05:38+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-15
metrics:
  claim_id: "us-2026-12-15-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-14"
  prev_claim_id: "us-2026-12-14-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-14"
  turnover_status: "ok"
  turnover_date: "2026-12-14"
  turnover_ratio_20d: 1.02
  turnover_up: "Financial Services +1.8%p · Consumer Cyclical +0.8%p"
  turnover_down: "Technology -4.6%p · Real Estate -0.1%p"
ogImage: /og/market/2026-12-15-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-15-us-close/
altLang: ko
---

**Yesterday's call (2026-12-14, `us-2026-12-14-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-11 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-14.

### What changed since yesterday — confirmed state changes

- No regime change confirmed for this market, global macro or the macro categories.

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-14 23:09 UTC · confirmed after 12-13 00:00 UTC up to 12-14 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-15-structure-hold`): the market structure state, `neutral` on the 2026-12-14 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | improving |
| Korea | sideways_bullish | stable |
| US | sideways_bearish | stable |
| Volatility | neutral | stable |
| Bonds | bearish | stable |
| Credit | neutral | stable |
| FX | bearish | stable |
| Liquidity | neutral | stable |
| Commodities | sideways_bearish | stable |
| Inflation | sideways_bearish | stable |

**Sectors/baskets** — strong: Communication Services · weak: Financial Services, Consumer Cyclical, Technology

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-14 our fixed basket traded $232.6B, **1.02×** its average over the previous 20 trading days ($228.2B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Financial Services | 8.8% | 7.0% | +1.8%p |
| Consumer Cyclical | 10.4% | 9.6% | +0.8%p |
| Healthcare | 7.7% | 7.0% | +0.7%p |
| Consumer Defensive | 3.5% | 3.1% | +0.4%p |
| Communication Services | 8.8% | 8.5% | +0.3%p |
| Energy | 2.2% | 1.9% | +0.3%p |
| Utilities | 2.1% | 1.9% | +0.2%p |
| Industrials | 7.2% | 7.1% | +0.1%p |
| Basic Materials | 1.3% | 1.2% | +0.1%p |
| Real Estate | 1.1% | 1.2% | -0.1%p |
| Technology | 46.8% | 51.4% | -4.6%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, US exchanges; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-16 — T. Rowe Price Group, Inc. ex-dividend date (TROW)
- 🔴 12-16 — Prologis, Inc. ex-dividend date (PLD)
- 🔴 12-16 — Camden Property Trust ex-dividend date (CPT)
- 🔴 12-16 — VICI Properties Inc. ex-dividend date (VICI)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** A quiet tape with no lean in volatility either way, while the White House holds an unusual hearing on charges against Fed Governor Lisa Cook. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds tilt bearish, and credit gives no warning in either direction. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** The dollar side tilts bearish. Liquidity is flat, with no sign of drain. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation both drift sideways with a bearish lean, like a field waiting out a dry spell. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Maine(US):** Stepping back, the US sits sideways with a bearish lean and no change in trend; Communication Services holds up while Financial Services, Consumer Cyclical and Technology lag. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto's trend is improving, while Korea and the US hold where they were. The open question is whether that improvement in crypto spreads or stays on its own. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

---

_As of 2026-12-15 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
