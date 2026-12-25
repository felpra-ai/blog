---
title: "2026-12-12 US Market Read — Maine"
date: 2026-12-12T09:05:27+09:00
description: "US market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [us]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-12
metrics:
  claim_id: "us-2026-12-12-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-11"
  prev_claim_id: "us-2026-12-11-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-11"
  turnover_status: "ok"
  turnover_date: "2026-12-11"
  turnover_ratio_20d: 0.94
  turnover_up: "Communication Services +2.5%p · Energy +1.1%p"
  turnover_down: "Technology -2.9%p · Consumer Cyclical -1.1%p"
ogImage: /og/market/2026-12-12-us-close-en--us--10_suspicious.jpg
altUrl: /market/2026-12-12-us-close/
altLang: ko
---

**Yesterday's call (2026-12-11, `us-2026-12-11-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-10 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-11.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (short run) | neutral → sideways_bearish | 2026-12-09 | 12-11 00:00 UTC |
| Macro · commodities (short run) | sideways_bearish → bullish | 2026-12-09 | 12-11 00:00 UTC |
| Macro · energy (short run) | sideways_bearish → neutral | 2026-12-09 | 12-11 00:00 UTC |
| Macro · forex (short run) | bullish → sideways_bullish | 2026-12-09 | 12-11 00:00 UTC |
| Group · broad index | neutral → bearish | 2026-12-08 | 12-11 00:00 UTC |
| Group · consumer_cyclical | bullish → neutral | 2026-12-08 | 12-11 00:00 UTC |
| Group · utilities | neutral → bearish | 2026-12-08 | 12-11 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-11 23:34 UTC · confirmed after 12-10 00:00 UTC up to 12-11 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`us-2026-12-12-structure-hold`): the market structure state, `neutral` on the 2026-12-11 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | deteriorating |
| Korea | sideways_bullish | improving |
| US | sideways_bearish | improving |
| Volatility | neutral | stable |
| Bonds | bullish | stable |
| Credit | neutral | stable |
| FX | bullish | stable |
| Liquidity | neutral | stable |
| Commodities | bearish | stable |
| Inflation | neutral | stable |

**Sectors/baskets** — strong: Communication Services · weak: Energy, Utilities, Financial Services

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-11 our fixed basket traded $200.9B, **0.94×** its average over the previous 20 trading days ($213.8B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Communication Services | 11.1% | 8.6% | +2.5%p |
| Energy | 2.7% | 1.6% | +1.1%p |
| Financial Services | 8.3% | 7.3% | +1.0%p |
| Utilities | 2.4% | 1.9% | +0.5%p |
| Basic Materials | 1.4% | 1.3% | +0.1%p |
| Real Estate | 1.1% | 1.1% | 0.0%p |
| Industrials | 6.6% | 6.7% | -0.1%p |
| Consumer Defensive | 2.8% | 3.1% | -0.3%p |
| Healthcare | 5.9% | 6.7% | -0.8%p |
| Consumer Cyclical | 8.9% | 10.0% | -1.1%p |
| Technology | 48.8% | 51.7% | -2.9%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, US exchanges; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-14 — Eversource Energy (D/B/A) ex-dividend date (ES)
- 🔴 12-14 — Fidelity National Information S ex-dividend date (FIS)
- 🔴 12-14 — Regency Centers Corporation ex-dividend date (REG)
- 🔴 12-15 — Crown Castle Inc. ex-dividend date (CCI)
- 🔴 12-15 — UDR, Inc. ex-dividend date (UDR)

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** The Fed raised rates again as inflation lifts borrowing costs, and volatility has yet to pick a direction. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit gives no signal either way, with bonds tilted to the bullish side and nothing alarming beneath them. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX tilts bullish. Liquidity sits flat, no push in either direction. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities have turned bearish, like a field left fallow after harvest, while inflation holds neutral for now. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Maine(US):** The US is drifting sideways with a bearish lean, though the trend has been improving; Communication Services carries the tape while Energy, Utilities and Financial Services lag behind. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="Maine" />

## Cross-market & Beom's verdict
**Beom(Chair):** Korea and the US are improving while crypto deteriorates, so the open question is which side of that split gives way first. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

---

_As of 2026-12-12 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
