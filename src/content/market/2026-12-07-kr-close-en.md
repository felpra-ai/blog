---
title: "2026-12-07 Korea Market Read — Kosho"
date: 2026-12-07T17:00:37+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-07
metrics:
  changes_source: "get_regime_changes"
  changes_count: 0
  changes_since: "2026-12-06T00:00:00Z"
  changes_through: "2026-12-07T00:00:00Z"
  changes_checked_through: "2026-12-06"
  changes_as_of: "2026-12-07T07:13:47.626931+00:00"
  mcp_version: "2.0.0"
  claim_id: "kr-2026-12-07-structure-hold"
  claim_target: "kr_stock:self.structure_regime.regime"
  claim_value: "neutral"
  claim_as_of: "2026-12-07"
  claim_condition: "next snapshot self.structure_regime.regime == neutral"
  claim_tool: "get_market_context"
ogImage: /og/market/2026-12-07-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-07-kr-close/
altLang: ko
---

### What changed since yesterday — confirmed state changes

- No regime change confirmed for this market, global macro or the macro categories.

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=kr_stock, hours_back=72) · as_of 2026-12-07T07:13:47.626931+00:00 · MCP 2.0.0 · confirmed after 12-06 00:00 UTC up to 12-07 00:00 UTC (snapshots through 2026-12-06)._


### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-07-structure-hold`): the market structure state, `neutral` on the 2026-12-07 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `neutral`.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `neutral`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=kr_stock, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 9.3% | 77.6% | deteriorating |
| Korea | sideways_bullish | 64.2% | 16.0% | improving |
| US | sideways_bullish | 48.9% | 30.9% | improving |
| Volatility (12-04 session) | neutral | 0.0% | 50.0% | stable |
| Bonds (12-04 session) | sideways_bullish | 62.5% | 0.0% | stable |
| Credit (12-04 session) | neutral | 0.0% | 0.0% | stable |
| FX (12-04 session) | bullish | 37.5% | 50.0% | stable |
| Liquidity (12-04 session) | bearish | 0.0% | 75.0% | stable |
| Commodities (12-04 session) | sideways_bearish | 60.0% | 20.0% | stable |
| Inflation (12-04 session) | neutral | 25.0% | 25.0% | stable |

**Sectors/baskets** — strong: utilities, financials, materials, consumer · weak: IT-media

### This week's calendar

- 🔴 12-10 04:00 KST — FOMC Meeting
- 🔴 12-10 22:30 KST — US CPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: neutral → sideways_bearish (62 times observed)_

## Desk panel
- **Lovble(Global):** Oil slipped even with the Middle East conflict still running, and volatility isn't picking a side. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit gives no signal in either direction, and bonds drift sideways with only a slight lean to the bullish side. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity is draining. FX tilts bullish, for what a mixed basket is worth. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities are moving sideways with a soft bearish lean, like a field after harvest, and inflation stays neutral. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea is moving sideways with a bullish lean, and the trend is improving; utilities, financials, materials and consumer carry it, while IT-media trails. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** Korea and the US are improving while crypto deteriorates, so the markets are pulling apart today; Sham's thin liquidity sits under all of it. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-07 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
