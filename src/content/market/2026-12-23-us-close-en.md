---
title: "2026-12-23 US Market Read — Maine"
date: 2026-12-23T09:05:55+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-23
metrics:
  claim_id: "us-2026-12-23-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-22"
  prev_claim_id: "us-2026-12-22-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-22"
  turnover_status: "ok"
  turnover_date: "2026-12-22"
  turnover_ratio_20d: 0.74
  turnover_up: "Financial Services +0.4%p · Energy +0.4%p"
  turnover_down: "Industrials -0.5%p · Consumer Cyclical -0.4%p"
ogImage: /og/market/2026-12-23-us-close-en--us--08_defensive.jpg
altUrl: /market/2026-12-23-us-close/
altLang: ko
---

**Yesterday's call (2026-12-22, `us-2026-12-22-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-21 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-22.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · liquidity | neutral → bearish | 2026-12-18 | 12-22 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-22 23:51 UTC · confirmed after 12-21 00:00 UTC up to 12-22 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-23-structure-hold`): the market structure state, `neutral` on the 2026-12-22 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | deteriorating |
| Korea | sideways_bullish | stable |
| US | sideways_bearish | deteriorating |
| Volatility | bearish | stable |
| Bonds | bullish | stable |
| Credit | neutral | stable |
| FX | sideways_bullish | stable |
| Liquidity | sideways_bearish | stable |
| Commodities | bearish | stable |
| Inflation | sideways_bearish | stable |

**Sectors/baskets** — strong: Technology, Energy, Crypto ETFs · weak: Consumer Cyclical, Financial Services, Consumer Defensive

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-22 our fixed basket traded $166.4B, **0.74×** its average over the previous 20 trading days ($226.2B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Financial Services | 7.8% | 7.4% | +0.4%p |
| Energy | 2.4% | 2.0% | +0.4%p |
| Healthcare | 7.4% | 7.2% | +0.2%p |
| Real Estate | 1.4% | 1.2% | +0.2%p |
| Technology | 50.3% | 50.3% | 0.0%p |
| Consumer Defensive | 3.1% | 3.1% | 0.0%p |
| Utilities | 1.8% | 1.8% | 0.0%p |
| Basic Materials | 1.1% | 1.2% | -0.1%p |
| Communication Services | 8.4% | 8.7% | -0.3%p |
| Consumer Cyclical | 9.5% | 9.9% | -0.4%p |
| Industrials | 6.7% | 7.2% | -0.5%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, US exchanges; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 22:30 KST — US GDP Release
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-24 — Philip Morris International Inc ex-dividend date (PM)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is falling, and the VIX shows a market calming down even with uneasy headlines. Gold has held a three-day drop as higher oil fans inflation risks; the New York Fed chief's remark that AI spending could force more rate hikes is a warning, not a decision, and it comes as the White House pushes for cuts. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Credit comes first, and it is neutral: no clear warning there, but no clear comfort either. Bonds tilt bullish, though that group holds instruments that move in opposite directions, so I read it as a tilt and nothing more. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX is sideways with a bullish lean; liquidity is also sideways, but leans bearish. The two point different ways, and neither trend has changed, so for now I hold back on naming a direction for money. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Among commodities the read is bearish, while inflation is moving sideways with a bearish lean. It is rather like a season slow to turn: oil is adding to inflation worries in the news, yet the broader inflation read has not warmed with it. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Maine(US):** Yesterday's call held, and the US remains sideways with a bearish lean, its trend still deteriorating. Step back a little and the split between industries is the more interesting part, with Technology and Energy strong while Financial Services and both consumer groups, cyclical and defensive, trail behind. <img class="emoji-char" src="/characters/v2/us/face/08_defensive.png" alt="Maine" />

## Cross-market & Beom's verdict
By regime: Crypto and Korea are sideways, leaning bullish; the US is sideways, leaning bearish. By trend: Crypto and the US are deteriorating; Korea is unchanged.

**Beom(Chair):** Crypto still leans bullish and the US leans bearish, yet both trends are deteriorating, and only Korea's is unchanged. The desk agrees that volatility is calming and credit is neutral; can that calm last if those two markets keep weakening? That question stays open today. <img class="emoji-char" src="/characters/v2/orchestrator/face/08_defensive.png" alt="Beom" />

---

_As of 2026-12-23 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
