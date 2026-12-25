---
title: "2026-12-18 US Market Read — Maine"
date: 2026-12-18T09:05:46+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-18
metrics:
  claim_id: "us-2026-12-18-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-17"
  prev_claim_id: "us-2026-12-17-structure-hold"
  prev_claim_verdict: "invalidated"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-17"
  turnover_status: "ok"
  turnover_date: "2026-12-17"
  turnover_ratio_20d: 1.11
  turnover_up: "Technology +1.5%p · Healthcare +1.1%p"
  turnover_down: "Consumer Cyclical -1.7%p · Consumer Defensive -0.6%p"
ogImage: /og/market/2026-12-18-us-close-en--us--08_defensive.jpg
altUrl: /market/2026-12-18-us-close/
altLang: ko
---

**Yesterday's call (2026-12-17, `us-2026-12-17-structure-hold`): Invalidated** — claimed the market structure state stays `bearish` after the 2026-12-16 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-17.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (longer run) | neutral → extreme_bearish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · commodities (longer run) | extreme_bearish → bearish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · commodities (short run) | bullish → extreme_bullish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · energy (short run) | neutral → bearish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · vix (longer run) | bullish → neutral | 2026-12-15 | 12-17 00:00 UTC |
| Market · US | neutral → bearish | 2026-12-15 | 12-17 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-17 23:46 UTC · confirmed after 12-16 00:00 UTC up to 12-17 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-18-structure-hold`): the market structure state, `neutral` on the 2026-12-17 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | neutral | improving |
| Korea | sideways_bullish | deteriorating |
| US | sideways_bearish | deteriorating |
| Volatility | bearish | stable |
| Bonds | neutral | stable |
| Credit | neutral | stable |
| FX | extreme_bullish | stable |
| Liquidity | neutral | stable |
| Commodities | neutral | stable |
| Inflation | neutral | stable |

**Sectors/baskets** — strong: Technology · weak: Consumer Cyclical, Real Estate, Basic Materials

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-17 our fixed basket traded $251.3B, **1.11×** its average over the previous 20 trading days ($226.6B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Technology | 51.7% | 50.2% | +1.5%p |
| Healthcare | 8.4% | 7.3% | +1.1%p |
| Financial Services | 7.6% | 7.4% | +0.2%p |
| Basic Materials | 1.4% | 1.3% | +0.1%p |
| Real Estate | 1.3% | 1.2% | +0.1%p |
| Industrials | 7.2% | 7.3% | -0.1%p |
| Utilities | 1.8% | 1.9% | -0.1%p |
| Energy | 1.8% | 2.0% | -0.2%p |
| Communication Services | 8.1% | 8.6% | -0.5%p |
| Consumer Defensive | 2.6% | 3.2% | -0.6%p |
| Consumer Cyclical | 8.1% | 9.8% | -1.7%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, US exchanges; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-21 — DTE Energy Company ex-dividend date (DTE)
- 🔴 12-23 — Medtronic plc. ex-dividend date (MDT)
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is easing, and Japan holds the headlines. Core inflation there has reached its highest in a year, which is confirmed; the Bank of Japan's decision is still to come, and the outlook for a hike is already weighing on prime Tokyo condo prices. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds sit neutral, with the few signals that are present split evenly in both directions, and credit shows no tilt at all. I find no risk signal in either row today, and equally nothing that argues for comfort. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** The dollar side carries an extreme bullish tilt in FX, though the basket mixes opposite instruments, so I take it only as a lean. Liquidity is neutral, with some support and nothing pulling against it. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities rest in neutral, even though more of the group leans up than down, and inflation is also neutral with a slight downward lean. It is rather like a field between seasons: neither row yet shows pressure moving from raw materials into prices. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** Yesterday's call did not hold. The US is now sideways and leaning bearish, and the trend is deteriorating. Technology still carries the strength, while Consumer Cyclical, Real Estate and Basic Materials are weak, so the softness sits in the spending-sensitive and physical corners of the index rather than in the industries that have led the longer run. <img class="emoji-char" src="/characters/v2/us/face/08_defensive.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** By regime, Crypto is neutral, Korea is sideways and leaning bullish, and the US is sideways and leaning bearish. By trend, Crypto is improving while Korea and the US are deteriorating. The desk agrees that volatility is calm and the macro rows hold mostly neutral. Still open: whether that calm can coexist for long with weakening equity trends in both the US and Korea, and how Japan's inflation and the coming BOJ decision feed into the picture. <img class="emoji-char" src="/characters/v2/orchestrator/face/08_defensive.png" alt="Beom" />

---

_As of 2026-12-18 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
