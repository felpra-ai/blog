---
title: "2026-12-09 Korea Market Read — Kosho"
date: 2026-12-09T17:00:35+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-09
metrics:
  claim_id: "kr-2026-12-09-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-09"
  prev_claim_id: "kr-2026-12-08-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-09"
ogImage: /og/market/2026-12-09-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-09-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-08, `kr-2026-12-08-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-08 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-09.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · forex (short run) | sideways_bullish → bullish | 2026-12-07 | 12-09 00:00 UTC |
| Macro · inflation | bearish → neutral | 2026-12-07 | 12-09 00:00 UTC |
| Macro · vix (short run) | extreme_bearish → neutral | 2026-12-07 | 12-09 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-09 07:51 UTC · confirmed after 12-08 00:00 UTC up to 12-09 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-09-structure-hold`): the market structure state, `neutral` on the 2026-12-09 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | deteriorating |
| Korea | sideways_bullish | improving |
| US | sideways_bullish | stable |
| Volatility (12-08 session) | neutral | stable |
| Bonds | sideways_bullish | stable |
| Credit (12-08 session) | neutral | stable |
| FX (12-08 session) | sideways_bearish | stable |
| Liquidity (12-08 session) | bearish | stable |
| Commodities (12-08 session) | neutral | stable |
| Inflation (12-08 session) | neutral | stable |

**Sectors/baskets** — strong: utilities, financials, materials, IT-media · weak: bio-health

### This week's calendar

- 🔴 12-10 04:00 KST — FOMC Meeting
- 🔴 12-10 22:30 KST — US CPI Release
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** The Fed held rates, with the November CPI due Thursday, and volatility shows no clear direction either way. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit gives no warning yet, though it gives no comfort either. Bonds drift sideways with a bullish tilt, and that is about all one can say of them. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity is draining. FX moves sideways and leans bearish. Neither has moved off where it was. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation are both resting in neutral, like fields between harvest and frost, with nothing yet moving from the ground into prices. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea trades sideways with a bullish lean, and the trend is improving. Utilities, financials, materials and IT-media carry it, while bio-health lags behind. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Kosho reports Korea improving, Crypto is deteriorating and the US is unchanged. Three markets are heading three ways, and Thursday's CPI is the open question. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

---

_As of 2026-12-09 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
