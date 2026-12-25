---
title: "2026-12-08 Korea Market Read — Kosho"
date: 2026-12-08T17:00:39+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-08
metrics:
  claim_id: "kr-2026-12-08-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-08"
  prev_claim_id: "kr-2026-12-07-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-08"
ogImage: /og/market/2026-12-08-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-08-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-07, `kr-2026-12-07-structure-hold`): Held** — claimed the market structure state stays `neutral` after the 2026-12-07 snapshot. Evidence: the market structure state read `neutral` as of 2026-12-08.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · commodities (short run) | bullish → sideways_bearish | 2026-12-04 | 12-08 00:00 UTC |
| Macro · inflation (short run) | sideways_bearish → neutral | 2026-12-04 | 12-08 00:00 UTC |
| Macro · liquidity (short run) | extreme_bearish → bearish | 2026-12-04 | 12-08 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-08 07:13 UTC · confirmed after 12-07 00:00 UTC up to 12-08 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-08-structure-hold`): the market structure state, `neutral` on the 2026-12-08 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | deteriorating |
| Korea | sideways_bullish | stable |
| US | sideways_bullish | stable |
| Volatility (12-07 session) | neutral | stable |
| Bonds (12-04 session) | neutral | stable |
| Credit (12-07 session) | neutral | stable |
| FX (12-04 session) | bullish | stable |
| Liquidity (12-07 session) | bearish | stable |
| Commodities (12-04 session) | sideways_bearish | stable |
| Inflation (12-07 session) | neutral | stable |

**Sectors/baskets** — strong: chemicals, financials, materials, consumer · weak: bio-health

### This week's calendar

- 🔴 12-10 04:00 KST — FOMC Meeting
- 🔴 12-10 22:30 KST — US CPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** A wait-for-the-Fed kind of day: volatility has picked no side, and both the Dollar Index near 104.50 and gold are holding steady ahead of the decision. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Neither bonds nor credit gives a warning sign at present; both rest in neutral, credit with a faint bearish shade that has not grown. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity leans bearish and stays there. FX tilts bullish. The dollar is quiet for now. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities drift sideways with a slight bearish lean, like a field between harvests, and inflation sits neutral with nothing new feeding through yet. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea is moving sideways but leaning bullish, with no change in trend; chemicals, financials, materials and consumer carry the strength, while bio-health lags behind. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto is the one market whose trend is deteriorating, while Korea and the US are unchanged. Lovble and Sham describe a calm dollar ahead of the Fed, Bsho and Nowel find little moving in bonds, credit or commodities, and Kosho points to strength in Korea's cyclical sectors. Whether crypto's slide stays contained to that market is the open question. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

---

_As of 2026-12-08 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
