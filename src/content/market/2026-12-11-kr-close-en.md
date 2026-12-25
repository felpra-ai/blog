---
title: "2026-12-11 Korea Market Read — Kosho"
date: 2026-12-11T17:00:39+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-11
metrics:
  claim_id: "kr-2026-12-11-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-11"
  prev_claim_id: "kr-2026-12-10-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-11"
  turnover_status: "ok"
  turnover_date: "2026-12-11"
  turnover_ratio_20d: 0.91
  turnover_up: "industrials +2.9%p · Unclassified +1.9%p"
  turnover_down: "semiconductors -5.8%p · chemicals -0.2%p"
ogImage: /og/market/2026-12-11-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-11-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-10, `kr-2026-12-10-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-10 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-11.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (short run) | neutral → sideways_bearish | 2026-12-09 | 12-11 00:00 UTC |
| Macro · commodities (short run) | sideways_bearish → bullish | 2026-12-09 | 12-11 00:00 UTC |
| Macro · energy (short run) | sideways_bearish → neutral | 2026-12-09 | 12-11 00:00 UTC |
| Macro · forex (short run) | bullish → sideways_bullish | 2026-12-09 | 12-11 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-11 07:57 UTC · confirmed after 12-10 00:00 UTC up to 12-11 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-11-structure-hold`): the market structure state, `neutral` on the 2026-12-11 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | stable |
| Korea | sideways_bullish | improving |
| US | sideways_bearish | stable |
| Volatility (12-10 session) | neutral | stable |
| Bonds (12-09 session) | neutral | stable |
| Credit (12-10 session) | bearish | stable |
| FX (12-09 session) | neutral | stable |
| Liquidity (12-10 session) | neutral | stable |
| Commodities (12-09 session) | bullish | stable |
| Inflation (12-10 session) | neutral | stable |

**Sectors/baskets** — strong: financials, industrials, chemicals, consumer · weak: —

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-11 our fixed basket traded ₩14.94T, **0.91×** its average over the previous 20 trading days (₩16.40T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| industrials | 15.8% | 12.9% | +2.9%p |
| Unclassified | 14.9% | 13.0% | +1.9%p |
| financials | 10.7% | 9.4% | +1.3%p |
| materials | 0.8% | 0.6% | +0.2%p |
| consumer | 1.8% | 1.8% | 0.0%p |
| utilities | 0.6% | 0.6% | 0.0%p |
| IT-media | 4.2% | 4.3% | -0.1%p |
| chemicals | 2.4% | 2.6% | -0.2%p |
| bio-health | 2.3% | 2.5% | -0.2%p |
| semiconductors | 46.5% | 52.3% | -5.8%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, KRX; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Inflation data knocked US stocks and Asia followed, but volatility has not picked a direction. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit leans bearish, and that is the weak spot; bonds hold neutral for now. <img class="emoji-char" src="/characters/v2/bond/face/10_suspicious.png" alt="Bsho" />
- **Sham(FX):** FX neutral. Liquidity neutral. Nothing moving in the plumbing yet. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities stay firm even as oil slips on the Iran vote, while inflation sits neutral, like a crop still weighing its harvest. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea trades sideways with a bullish lean and an improving trend, and financials, industrials, chemicals and consumer all show strength. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Korea is improving while Crypto and US hold unchanged. Bsho points to credit and Kosho to Korean breadth, and the open question is whether those two keep pulling apart. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

---

_As of 2026-12-11 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
