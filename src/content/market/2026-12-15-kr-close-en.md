---
title: "2026-12-15 Korea Market Read — Kosho"
date: 2026-12-15T17:00:38+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-15
metrics:
  claim_id: "kr-2026-12-15-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-15"
  prev_claim_id: "kr-2026-12-14-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-15"
  turnover_status: "ok"
  turnover_date: "2026-12-15"
  turnover_ratio_20d: 1.05
  turnover_up: "financials +4.9%p · Unclassified +1.2%p"
  turnover_down: "semiconductors -4.4%p · industrials -2.6%p"
ogImage: /og/market/2026-12-15-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-15-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-14, `kr-2026-12-14-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-14 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-15.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (short run) | sideways_bearish → bearish | 2026-12-11 | 12-15 00:00 UTC |
| Macro · forex (short run) | sideways_bullish → bullish | 2026-12-11 | 12-15 00:00 UTC |
| Macro · liquidity | bearish → neutral | 2026-12-11 | 12-15 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-15 07:28 UTC · confirmed after 12-14 00:00 UTC up to 12-15 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-15-structure-hold`): the market structure state, `neutral` on the 2026-12-15 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | stable |
| Korea | sideways_bullish | deteriorating |
| US | sideways_bearish | stable |
| Volatility (12-14 session) | neutral | stable |
| Bonds (12-14 session) | bearish | stable |
| Credit (12-14 session) | neutral | stable |
| FX (12-14 session) | sideways_bearish | stable |
| Liquidity (12-14 session) | neutral | stable |
| Commodities (12-14 session) | sideways_bearish | stable |
| Inflation (12-14 session) | sideways_bearish | stable |

**Sectors/baskets** — strong: industrials, utilities, IT-media, consumer · weak: bio-health

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-15 our fixed basket traded ₩17.63T, **1.05×** its average over the previous 20 trading days (₩16.78T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| financials | 14.9% | 10.0% | +4.9%p |
| Unclassified | 14.1% | 12.9% | +1.2%p |
| bio-health | 2.9% | 2.4% | +0.5%p |
| IT-media | 4.5% | 4.3% | +0.2%p |
| consumer | 1.9% | 1.7% | +0.2%p |
| utilities | 0.7% | 0.5% | +0.2%p |
| materials | 1.0% | 1.0% | 0.0%p |
| chemicals | 2.5% | 2.8% | -0.3%p |
| industrials | 12.2% | 14.8% | -2.6%p |
| semiconductors | 45.2% | 49.6% | -4.4%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, KRX; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** There is no clear volatility direction today as the VIX remains neutral amid high-priority news regarding Ukraine and recession signals. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds are bearish while credit remains neutral. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX is sideways and leaning bearish, with liquidity staying neutral. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation are both sideways and leaning bearish. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Kosho(KR):** Korea is sideways and leaning bullish but the trend is deteriorating, with industrials and utilities showing strength against bio-health. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** By trend — Crypto and US are unchanged, while Korea is deteriorating; the data shows a divergence where domestic sentiment is weakening despite a sideways lean in global assets. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

---

_As of 2026-12-15 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
