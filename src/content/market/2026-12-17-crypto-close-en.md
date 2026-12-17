---
title: "2026-12-17 Crypto Market Read — Bengal"
date: 2026-12-17T21:00:50+09:00
description: "Crypto market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-17
metrics:
  changes_source: "get_regime_changes"
  changes_count: 5
  changes_since: "2026-12-16T00:00:00Z"
  changes_through: "2026-12-17T00:00:00Z"
  changes_checked_through: "2026-12-16"
  changes_as_of: "2026-12-17T11:18:03.618938+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-17-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-17"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-16-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-17"
  turnover_status: "ok"
  turnover_date: "2026-12-16"
  turnover_ratio_20d: 0.75
  turnover_n_fixed: 447
  turnover_up: "Unclassified +6.9%p · Gaming +0.4%p"
  turnover_down: "Payments -3.0%p · Majors (BTC·ETH·BNB) -2.3%p"
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-17-crypto-close-en--crypto--07_confident.jpg
altUrl: /market/2026-12-17-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-16, `crypto-2026-12-16-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-16 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-17.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1w) | neutral → extreme_bearish | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |
| Macro · commodities (1w) | extreme_bearish → bearish | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |
| Macro · commodities (1d) | bullish → extreme_bullish | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |
| Macro · energy (1d) | neutral → bearish | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |
| Macro · vix (1w) | bullish → neutral | 2026-12-15 | 12-17 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-17T11:18:03.618938+00:00 · MCP 2.0.0 · confirmed after 12-16 00:00 UTC up to 12-17 00:00 UTC (snapshots through 2026-12-16)._


### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-17-structure-hold`): the market structure state, `bearish` on the 2026-12-17 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bullish | 35.8% | 34.9% | stable |
| Korea | sideways_bullish | 44.4% | 33.8% | deteriorating |
| US | sideways_bearish | 15.3% | 72.1% | deteriorating |
| Volatility (12-16 session) | neutral | 0.0% | 25.0% | stable |
| Bonds | bearish | 25.0% | 50.0% | stable |
| Credit (12-16 session) | neutral | 0.0% | 25.0% | stable |
| FX (12-16 session) | extreme_bullish | 62.5% | 37.5% | stable |
| Liquidity (12-16 session) | neutral | 50.0% | 0.0% | stable |
| Commodities (12-16 session) | neutral | 40.0% | 20.0% | stable |
| Inflation (12-16 session) | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: Meme, Gaming & NFT, DeFi, Layer 1 · weak: Payments, Exchange tokens · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-16 (KST day) our fixed basket of 447 symbols traded ₩351B, **0.75×** its average over the previous 20 trading days (₩469B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 51.1% | 44.2% | +6.9%p |
| Gaming | 0.6% | 0.2% | +0.4%p |
| Layer 2 | 2.6% | 2.4% | +0.2%p |
| Meme | 1.5% | 1.4% | +0.1%p |
| Storage | 0.1% | 0.0% | +0.1%p |
| AI infra | 0.4% | 0.5% | -0.1%p |
| DeFi | 0.3% | 0.5% | -0.2%p |
| RWA | 0.5% | 0.8% | -0.3%p |
| Layer 1 | 5.2% | 6.8% | -1.6%p |
| Majors (BTC·ETH·BNB) | 26.8% | 29.1% | -2.3%p |
| Payments | 10.9% | 13.9% | -3.0%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (447 of 456), Bithumb KRW market; daily-bar turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (134 times observed)_

## Desk panel
- **Lovble(Global):** A quiet tape, with the dollar easing off its 21-month peak. The VIX shows no clear direction. The confirmed headlines are the dollar's retreat ahead of central bank decisions, SocGen's view that the Fed holds the AI trade in '27, and a hedge fund founder's warning that the AI debt market is "shaky". That last one is an opinion, not a measured event. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds lean bearish, and that is where the risk sits today. Credit stays neutral and gives no sign of stress, which keeps the bond tilt from spreading further for now. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX carries an extreme bullish tilt, but the instruments in that basket point in opposite directions, so the tilt says little about the dollar on its own. Liquidity is neutral. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation are both neutral, like a season between harvests with nothing yet pushing prices from the supply side. Neither shows a lean that would carry through to the real economy today. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is moving sideways with a slight bullish lean, and the trend hasn't changed. Yesterday's call held, but that doesn't make today any surer. Meme, Gaming & NFT, DeFi and Layer 1 are doing the lifting. Payments and Exchange tokens are lagging, and Bitcoin still dominates. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** By trend, Crypto is unchanged while Korea and US are deteriorating. Crypto keeps its footing as the other two weaken, and the panel's own rows give no single direction to explain the split. What remains open is whether the dollar's pullback and the doubts about AI debt reach the weakening trends in the US and Korea. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-16](/track-record/2026-12-16-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-17 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
