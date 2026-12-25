---
title: "2026-12-23 Korea Market Read — Kosho"
date: 2026-12-23T17:01:44+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-23
metrics:
  claim_id: "kr-2026-12-23-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-23"
  prev_claim_id: "kr-2026-12-22-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-23"
  turnover_status: "ok"
  turnover_date: "2026-12-23"
  turnover_ratio_20d: 0.7
  turnover_up: "industrials +5.0%p · consumer +0.9%p"
  turnover_down: "semiconductors -3.2%p · financials -1.5%p"
ogImage: /og/market/2026-12-23-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-23-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-22, `kr-2026-12-22-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-22 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-23.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · inflation (short run) | neutral → sideways_bearish | 2026-12-21 | 12-23 00:00 UTC |
| Macro · inflation | neutral → bearish | 2026-12-21 | 12-23 00:00 UTC |
| Macro · vix (short run) | neutral → bearish | 2026-12-21 | 12-23 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-23 07:23 UTC · confirmed after 12-22 00:00 UTC up to 12-23 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-23-structure-hold`): the market structure state, `neutral` on the 2026-12-23 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | stable |
| Korea | sideways_bullish | stable |
| US | sideways_bearish | deteriorating |
| Volatility (12-22 session) | bearish | stable |
| Bonds | bullish | stable |
| Credit (12-22 session) | neutral | stable |
| FX (12-22 session) | sideways_bullish | stable |
| Liquidity (12-22 session) | sideways_bearish | stable |
| Commodities (12-22 session) | bearish | stable |
| Inflation (12-22 session) | sideways_bearish | stable |

**Sectors/baskets** — strong: consumer, industrials, materials, chemicals · weak: bio-health, IT-media

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-23 our fixed basket traded ₩11.72T, **0.70×** its average over the previous 20 trading days (₩16.70T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| industrials | 20.3% | 15.3% | +5.0%p |
| consumer | 2.6% | 1.7% | +0.9%p |
| materials | 1.5% | 1.0% | +0.5%p |
| utilities | 0.7% | 0.5% | +0.2%p |
| chemicals | 2.7% | 2.7% | 0.0%p |
| bio-health | 2.3% | 2.5% | -0.2%p |
| IT-media | 4.0% | 4.7% | -0.7%p |
| Unclassified | 12.6% | 13.6% | -1.0%p |
| financials | 8.9% | 10.4% | -1.5%p |
| semiconductors | 44.4% | 47.6% | -3.2%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, KRX; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 22:30 KST — US GDP Release
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-29 — KIWOOM ex-dividend date (039490)
- 🟡 12-29 — Seobu T&D ex-dividend date (006730)
- 🟡 12-29 — Celltrionph ex-dividend date (068760)
- 🟡 12-29 — SUNIC SYSTEM ex-dividend date (171090)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is easing, and the day's news is mostly about waiting for US PCE inflation. Reports have the dollar steady near a 21-month high and the Swiss franc flat against it; the inflation figure itself is still to come. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Credit first: it is neutral, with bearish readings matching bullish ones, so it offers no confirmation of the better tone elsewhere in my area. Bonds do lean bullish, and that tilt has not changed. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity tilts bearish within a sideways range, and I put that ahead of the currencies. FX is also moving sideways but leans the other way, to the bullish side, and neither has changed direction. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** In commodities the regime is bearish, though the individual readings are evenly divided between gains and losses, rather like a season that has not quite turned. Inflation is sideways with a bearish lean, so prices in the real economy are not telling a hotter story than raw materials are. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Kosho(KR):** The evidence for Korea is a sideways market with a bullish lean, trend unchanged, and yesterday's call held. Strength sits in consumer names, industrials, materials and chemicals; bio-health and IT-media are weak, so the lean is not shared by every sector. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto and Korea are both sideways with a bullish lean, and their trends are unchanged; the US is sideways, leaning bearish, and deteriorating. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

Lovble reports falling volatility, while Kosho sees Korea leaning bullish without a clear break from its range. Do those two readings describe the same calm, or different things? Sham's liquidity row leans against Korea's direction, and the panel has not settled how much weight that difference deserves. I leave both questions open.

---

_As of 2026-12-23 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
