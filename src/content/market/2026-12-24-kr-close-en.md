---
title: "2026-12-24 Korea Market Read — Kosho"
date: 2026-12-24T17:00:50+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-24
metrics:
  claim_id: "kr-2026-12-24-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-24"
  prev_claim_id: "kr-2026-12-23-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-24"
  turnover_status: "ok"
  turnover_date: "2026-12-24"
  turnover_ratio_20d: 0.66
  turnover_up: "IT-media +3.1%p · industrials +2.2%p"
  turnover_down: "semiconductors -3.3%p · financials -2.7%p"
ogImage: /og/market/2026-12-24-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-24-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-23, `kr-2026-12-23-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-23 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-24.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (longer run) | extreme_bearish → neutral | 2026-12-22 | 12-24 00:00 UTC |
| Macro · inflation (longer run) | neutral → sideways_bearish | 2026-12-22 | 12-24 00:00 UTC |
| Macro · liquidity (longer run) | bearish → neutral | 2026-12-22 | 12-24 00:00 UTC |
| Macro · vix (longer run) | neutral → risk-on | 2026-12-22 | 12-24 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-24 07:36 UTC · confirmed after 12-23 00:00 UTC up to 12-24 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-24-structure-hold`): the market structure state, `neutral` on the 2026-12-24 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | stable |
| Korea | sideways_bullish | improving |
| US | sideways_bullish | deteriorating |
| Volatility (12-23 session) | extreme_bearish | stable |
| Bonds | bullish | stable |
| Credit (12-23 session) | sideways_bullish | stable |
| FX (12-23 session) | neutral | stable |
| Liquidity (12-23 session) | extreme_bearish | stable |
| Commodities (12-23 session) | extreme_bullish | stable |
| Inflation (12-23 session) | neutral | stable |

**Sectors/baskets** — strong: materials, chemicals, industrials, IT-media · weak: consumer, bio-health

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-24 our fixed basket traded ₩10.83T, **0.66×** its average over the previous 20 trading days (₩16.51T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| IT-media | 7.8% | 4.7% | +3.1%p |
| industrials | 17.8% | 15.6% | +2.2%p |
| Unclassified | 14.6% | 13.6% | +1.0%p |
| consumer | 2.0% | 1.7% | +0.3%p |
| materials | 1.2% | 1.0% | +0.2%p |
| utilities | 0.6% | 0.6% | 0.0%p |
| chemicals | 2.4% | 2.7% | -0.3%p |
| bio-health | 1.9% | 2.4% | -0.5%p |
| financials | 7.7% | 10.4% | -2.7%p |
| semiconductors | 44.0% | 47.3% | -3.3%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, KRX; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-29 — KIWOOM ex-dividend date (039490)
- 🟡 12-29 — Seobu T&D ex-dividend date (006730)
- 🟡 12-29 — SUNIC SYSTEM ex-dividend date (171090)
- 🟡 12-29 — CheryongElec ex-dividend date (033100)
- 🟡 12-29 — Celltrionph ex-dividend date (068760)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is easing, and the VIX reading, taken from an earlier session than today's, sits deep in bearish territory. Two headlines rank high on importance: US core PCE inflation rose in November, which is a published figure, while the piece on the Ukraine war and European defense is closer to interpretation. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Credit first, if I may: it is still sideways, and its bullish lean falls short of a clear direction. Bonds tilt bullish, though that group mixes instruments that move in opposite directions, so I would not read the tilt as strength. <img class="emoji-char" src="/characters/v2/bond/face/07_confident.png" alt="Bsho" />
- **Sham(FX):** Liquidity is the weak spot, at an extreme bearish reading. Currencies are neutral, with no side in charge. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Most of the commodity complex is rising, a broad advance across raw materials rather than one good crop in a poor season. Inflation, for its part, remains neutral, so the strength in materials has no match in that reading. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** The evidence for Korea is modest but improving: the market is sideways with a bullish lean, and yesterday's call held. Materials, chemicals, industrials and IT-media are the strong groups; consumer and bio-health, the ones closest to household life, are weak. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto, Korea and the US are all sideways, leaning bullish, but their trends differ: Korea is improving, the US is deteriorating and Crypto is unchanged. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

Two points stay open. Volatility is calming and Korea leans bullish, yet liquidity remains extremely bearish. Can Korea's improvement continue while liquidity stays this weak, and how much weight does the calm in volatility deserve beside it?

---

_As of 2026-12-24 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
