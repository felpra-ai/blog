---
title: "2026-12-24 US Market Read — Maine"
date: 2026-12-24T09:06:27+09:00
description: "US market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-24
metrics:
  claim_id: "us-2026-12-24-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-23"
  prev_claim_id: "us-2026-12-23-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-23"
  turnover_status: "ok"
  turnover_date: "2026-12-23"
  turnover_ratio_20d: 0.64
  turnover_up: "Technology +0.6%p · Communication Services +0.2%p"
  turnover_down: "Healthcare -0.3%p · Consumer Defensive -0.2%p"
ogImage: /og/market/2026-12-24-us-close-en--us--07_confident.jpg
altUrl: /market/2026-12-24-us-close/
altLang: ko
---

**Yesterday's call (2026-12-23, `us-2026-12-23-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-22 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-23.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · inflation (short run) | neutral → sideways_bearish | 2026-12-21 | 12-23 00:00 UTC |
| Macro · inflation | neutral → bearish | 2026-12-21 | 12-23 00:00 UTC |
| Macro · vix (short run) | neutral → bearish | 2026-12-21 | 12-23 00:00 UTC |
| Group · basic_materials | bearish → neutral | 2026-12-18 | 12-23 00:00 UTC |
| Group · broad index | bearish → neutral | 2026-12-18 | 12-23 00:00 UTC |
| Group · technology | bearish → neutral | 2026-12-18 | 12-23 00:00 UTC |
| Group · thematic | neutral → bullish | 2026-12-18 | 12-23 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-23 23:23 UTC · confirmed after 12-22 00:00 UTC up to 12-23 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-24-structure-hold`): the market structure state, `neutral` on the 2026-12-23 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | stable |
| Korea | sideways_bullish | stable |
| US | sideways_bullish | deteriorating |
| Volatility | extreme_bearish | stable |
| Bonds | bullish | stable |
| Credit | sideways_bullish | stable |
| FX | sideways_bullish | stable |
| Liquidity | extreme_bearish | stable |
| Commodities | extreme_bullish | stable |
| Inflation | neutral | stable |

**Sectors/baskets** — strong: Communication Services, Technology, Crypto ETFs, Energy · weak: Consumer Cyclical, Utilities, Consumer Defensive

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-23 our fixed basket traded $139.1B, **0.64×** its average over the previous 20 trading days ($218.4B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Technology | 50.5% | 49.9% | +0.6%p |
| Communication Services | 8.9% | 8.7% | +0.2%p |
| Energy | 2.1% | 2.0% | +0.1%p |
| Real Estate | 1.3% | 1.2% | +0.1%p |
| Financial Services | 7.5% | 7.5% | 0.0%p |
| Industrials | 7.2% | 7.2% | 0.0%p |
| Utilities | 1.8% | 1.8% | 0.0%p |
| Consumer Cyclical | 9.8% | 9.9% | -0.1%p |
| Basic Materials | 1.1% | 1.2% | -0.1%p |
| Consumer Defensive | 2.9% | 3.1% | -0.2%p |
| Healthcare | 7.1% | 7.4% | -0.3%p |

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
- **Lovble(Global):** Volatility is falling, and the calm holds on a day of heavy headlines. Two reports lead the news: sticky US inflation keeping the Fed on track for rate hikes, and deadly Russian missile attacks on Ukraine hours before a Christmas ceasefire. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Credit is where I would begin, since it is the less settled of my two markets: sideways, with only a lean to the bullish side. Bonds carry the clearer bullish tilt, though that group mixes instruments that move in opposite directions, so I read it as a tilt and nothing more. <img class="emoji-char" src="/characters/v2/bond/face/07_confident.png" alt="Bsho" />
- **Sham(FX):** Liquidity first: extreme bearish, with no change in trend. Currencies are quieter, sideways with a bullish lean, and the direction there is far less decided. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Oil, grain and gold belong to the part of the market where prices start, and commodities as a group are extreme bullish today. Inflation sits at neutral, so the heat in raw materials has no match in that reading, rather like a warm spell over ground that has yet to thaw. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** Yesterday's call held, though the longer view asks for some patience, because the US market is still sideways with a bullish lean while its trend is deteriorating. Communication Services and Technology remain strong, as does Energy, and the weakness lies with the consumer groups and Utilities, which leaves the growth industries carrying much of what strength there is. <img class="emoji-char" src="/characters/v2/us/face/07_confident.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto, Korea and the US are all sideways, leaning bullish; the trend is unchanged in the first two and deteriorating in the US. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

Two differences stay open. Lovble reports falling volatility and Sham an extreme bearish reading in liquidity, while Maine describes a US market that still leans bullish on a weakening trend. Which of these readings will be the first to change?

---

_As of 2026-12-24 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
