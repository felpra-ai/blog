---
title: "2026-12-16 Korea Market Read — Kosho"
date: 2026-12-16T17:00:47+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-16
metrics:
  claim_id: "kr-2026-12-16-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-16"
  prev_claim_id: "kr-2026-12-15-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-16"
  turnover_status: "ok"
  turnover_date: "2026-12-16"
  turnover_ratio_20d: 0.92
  turnover_up: "Unclassified +2.4%p · financials +0.5%p"
  turnover_down: "industrials -1.8%p · semiconductors -0.5%p"
ogImage: /og/market/2026-12-16-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-16-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-15, `kr-2026-12-15-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-15 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-16.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · inflation (short run) | neutral → sideways_bearish | 2026-12-14 | 12-16 00:00 UTC |
| Macro · inflation | neutral → bearish | 2026-12-14 | 12-16 00:00 UTC |
| Group · sector | neutral → bearish | 2026-12-11 | 12-16 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-16 07:38 UTC · confirmed after 12-15 00:00 UTC up to 12-16 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-16-structure-hold`): the market structure state, `neutral` on the 2026-12-16 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | stable |
| Korea | sideways_bullish | stable |
| US | sideways_bearish | stable |
| Volatility (12-15 session) | neutral | stable |
| Bonds | bullish | stable |
| Credit (12-15 session) | neutral | stable |
| FX (12-15 session) | bearish | stable |
| Liquidity (12-15 session) | neutral | stable |
| Commodities (12-15 session) | extreme_bullish | stable |
| Inflation (12-15 session) | sideways_bearish | stable |

**Sectors/baskets** — strong: industrials, chemicals, materials · weak: financials, IT-media, consumer

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-16 our fixed basket traded ₩15.58T, **0.92×** its average over the previous 20 trading days (₩16.87T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 15.5% | 13.1% | +2.4%p |
| financials | 10.7% | 10.2% | +0.5%p |
| IT-media | 4.7% | 4.4% | +0.3%p |
| chemicals | 2.9% | 2.8% | +0.1%p |
| utilities | 0.6% | 0.5% | +0.1%p |
| consumer | 1.4% | 1.7% | -0.3%p |
| materials | 0.6% | 1.0% | -0.4%p |
| semiconductors | 48.6% | 49.1% | -0.5%p |
| bio-health | 2.0% | 2.5% | -0.5%p |
| industrials | 12.9% | 14.7% | -1.8%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, KRX; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** A quiet tape with firm headlines. Volatility, as of the 12-15 session, has no clear direction; the confirmed news is UK inflation holding at 3.6% in November as petrol prices eased, and the US dollar rallying toward a 21-month high on Fed rate-hike expectations. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** The bond regime is classed bullish, but underneath it is mixed, with bearish items outnumbering bullish ones. Credit, as of the earlier session, sits neutral and evenly balanced, so the data carries no credit signal in either direction. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX is classed bearish, though its items split evenly between the two sides, so the label shows a tilt and nothing more. Liquidity is neutral with no bearish readings at all, and the dollar headline is the flow I am following most closely today. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities stand at extreme bullish, with most of the basket pointing up, while inflation moves sideways and leans bearish. In plain terms, the raw materials are running warm while the price measures cool, much like a hot field at harvest when the market stalls are still quiet. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Kosho(KR):** Korea trades sideways with a bullish lean and an unchanged trend. Industrials, chemicals and materials are leading, while financials, IT-media and consumer lag. Yesterday's call held, and the sector split above is where today's evidence sits. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** By regime, Crypto and US are sideways with a bearish lean, and Korea is sideways with a bullish lean. By trend, nothing has changed anywhere.

The desk agrees on the broad shape: commodities are strong, inflation readings are soft, and bonds and FX carry labels that the items beneath them only partly support. What remains open is how resource strength, a rallying dollar and cooling price prints fit together, and why Korea's materials-led lean sits apart from a weaker US tape. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

---

_As of 2026-12-16 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
