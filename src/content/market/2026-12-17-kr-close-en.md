---
title: "2026-12-17 Korea Market Read — Kosho"
date: 2026-12-17T17:00:48+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-17
metrics:
  claim_id: "kr-2026-12-17-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-17"
  prev_claim_id: "kr-2026-12-16-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-17"
  turnover_status: "ok"
  turnover_date: "2026-12-17"
  turnover_ratio_20d: 0.82
  turnover_up: "IT-media +2.0%p · Unclassified +0.9%p"
  turnover_down: "industrials -1.0%p · chemicals -0.7%p"
ogImage: /og/market/2026-12-17-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-17-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-16, `kr-2026-12-16-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-16 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-17.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (longer run) | neutral → extreme_bearish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · commodities (longer run) | extreme_bearish → bearish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · commodities (short run) | bullish → extreme_bullish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · energy (short run) | neutral → bearish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · vix (longer run) | bullish → neutral | 2026-12-15 | 12-17 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-17 07:17 UTC · confirmed after 12-16 00:00 UTC up to 12-17 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-17-structure-hold`): the market structure state, `neutral` on the 2026-12-17 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | neutral | stable |
| Korea | sideways_bullish | deteriorating |
| US | sideways_bearish | deteriorating |
| Volatility (12-16 session) | neutral | stable |
| Bonds | bearish | stable |
| Credit (12-16 session) | neutral | stable |
| FX (12-16 session) | extreme_bullish | stable |
| Liquidity (12-16 session) | neutral | stable |
| Commodities (12-16 session) | neutral | stable |
| Inflation (12-16 session) | neutral | stable |

**Sectors/baskets** — strong: semiconductors, financials, industrials, materials · weak: utilities, bio-health, consumer

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-17 our fixed basket traded ₩13.93T, **0.82×** its average over the previous 20 trading days (₩16.93T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| IT-media | 6.4% | 4.4% | +2.0%p |
| Unclassified | 14.3% | 13.4% | +0.9%p |
| utilities | 0.5% | 0.5% | 0.0%p |
| financials | 10.2% | 10.3% | -0.1%p |
| consumer | 1.6% | 1.7% | -0.1%p |
| semiconductors | 48.5% | 48.8% | -0.3%p |
| materials | 0.7% | 1.0% | -0.3%p |
| bio-health | 2.0% | 2.4% | -0.4%p |
| chemicals | 2.1% | 2.8% | -0.7%p |
| industrials | 13.7% | 14.7% | -1.0%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, KRX; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** A quiet tape with one headline. Volatility has no clear direction, and the reading dates from the 12-16 session. The only top story, repeated several times over, is analysts' view of the yen as they see Japanese rates reaching 2%; that is an analyst outlook, not a policy decision. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** The risk sits in bonds, which lean bearish. Because that group mixes instruments that move in opposite directions, the tilt carries no single meaning. Credit, as of the 12-16 session, stays neutral, and nothing there contradicts the bond picture. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX is extreme bullish, and liquidity is neutral, both as of the 12-16 session. The FX group also mixes opposite-direction instruments, so this is a strong tilt, not a verdict on the dollar, and liquidity shows no pull in either direction. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation both sit at neutral, read from the 12-16 session. Supply and prices are standing still for now, like a field between seasons, and neither one gives finance a fresh push. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea trades sideways with a bullish lean, and yesterday's read held, though the trend is now deteriorating. Semiconductors, financials, industrials and materials carry the strength, while utilities, bio-health and consumer lag. The weak side includes the consumer names closest to household spending. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto is neutral and its trend unchanged. Korea is sideways with a bullish lean, and the US is sideways with a bearish lean, both on deteriorating trends. The desk agrees the macro rows are mostly quiet, and several of them are dated to the 12-16 session. The open question is whether Korea's bullish lean holds while its trend weakens alongside the US. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

---

_As of 2026-12-17 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
