---
title: "2026-12-17 US Market Read — Maine"
date: 2026-12-17T09:05:49+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-17
metrics:
  claim_id: "us-2026-12-17-structure-hold"
  claim_value: "bearish"
  claim_as_of: "2026-12-16"
  prev_claim_id: "us-2026-12-16-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-16"
  turnover_status: "ok"
  turnover_date: "2026-12-16"
  turnover_ratio_20d: 1.03
  turnover_up: "Financial Services +1.1%p · Healthcare +0.5%p"
  turnover_down: "Technology -1.3%p · Consumer Cyclical -0.9%p"
ogImage: /og/market/2026-12-17-us-close-en--us--08_defensive.jpg
altUrl: /market/2026-12-17-us-close/
altLang: ko
---

**Yesterday's call (2026-12-16, `us-2026-12-16-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-15 snapshot. Evidence: the market structure state read `bearish` as of 2026-12-16.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · inflation (short run) | neutral → sideways_bearish | 2026-12-14 | 12-16 00:00 UTC |
| Macro · inflation | neutral → bearish | 2026-12-14 | 12-16 00:00 UTC |
| Group · energy_transition | neutral → bearish | 2026-12-11 | 12-16 00:00 UTC |
| Group · international | neutral → bearish | 2026-12-11 | 12-16 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-16 23:40 UTC · confirmed after 12-15 00:00 UTC up to 12-16 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-17-structure-hold`): the market structure state, `bearish` on the 2026-12-16 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | deteriorating |
| Korea | sideways_bullish | stable |
| US | sideways_bearish | deteriorating |
| Volatility | neutral | stable |
| Bonds | bearish | stable |
| Credit | neutral | stable |
| FX (12-15 session) | bearish | stable |
| Liquidity | neutral | stable |
| Commodities (12-15 session) | extreme_bullish | stable |
| Inflation | neutral | stable |

**Sectors/baskets** — strong: Communication Services · weak: Financial Services, Consumer Cyclical, Basic Materials

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-16 our fixed basket traded $233.1B, **1.03×** its average over the previous 20 trading days ($226.0B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Financial Services | 8.5% | 7.4% | +1.1%p |
| Healthcare | 7.7% | 7.2% | +0.5%p |
| Industrials | 7.7% | 7.3% | +0.4%p |
| Energy | 2.3% | 2.0% | +0.3%p |
| Real Estate | 1.5% | 1.2% | +0.3%p |
| Basic Materials | 1.4% | 1.2% | +0.2%p |
| Utilities | 1.9% | 1.9% | 0.0%p |
| Consumer Defensive | 3.1% | 3.2% | -0.1%p |
| Communication Services | 8.2% | 8.6% | -0.4%p |
| Consumer Cyclical | 9.0% | 9.9% | -0.9%p |
| Technology | 48.9% | 50.2% | -1.3%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, US exchanges; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** A quiet tape with heavy headlines: volatility shows no clear direction. The high-priority items are reports on what is holding the 10-year and 2-year Treasury yields up into the Christmas break, US sanctions on 17 people and six firms over an alleged Bahamas drug ring, and coverage of a G-20 where Putin got a platform and Zelensky got the blame. These are reported accounts, and none of them has yet shown up as a move in volatility. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** The risk sits in rates. Bonds lean bearish, though that group mixes instruments running in opposite directions, so the tilt says nothing more. Credit is neutral and its trend unchanged, so it offers no second warning to set beside the bond reading. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX leans bearish, but this reading is from the 12-15 session, earlier than today's, and the instruments behind it are split about evenly. Liquidity is neutral with no bearish side. I see no clear direction to call. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities read extreme bullish, from the 12-15 session rather than today's, while inflation stays neutral. The raw-materials side looks like early summer and prices like late spring; the heat has not reached them, and that gap is the part I keep coming back to. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** The US is sideways with a bearish lean, the trend deteriorating, much as yesterday's read had it. Communication Services was the one strong area, and Financial Services, Consumer Cyclical and Basic Materials were weak. That is too narrow a base to say much about where industry is heading over the coming weeks. <img class="emoji-char" src="/characters/v2/us/face/08_defensive.png" alt="Maine" />

## Cross-market & Beom's verdict
By regime — Crypto and US sideways, leaning bearish; Korea sideways, leaning bullish; by trend — Crypto and US deteriorating; Korea unchanged.

**Beom(Chair):** Crypto and the US are weakening, and Korea is holding where it was. Nowel reads commodities at an extreme bullish level, from an earlier session, with inflation neutral. Maine reads the US as sideways and leaning bearish. Both readings stand as stated, and the open question is which one the next sessions will carry forward. <img class="emoji-char" src="/characters/v2/orchestrator/face/08_defensive.png" alt="Beom" />

---

_As of 2026-12-17 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
