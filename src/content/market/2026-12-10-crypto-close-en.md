---
title: "2026-12-10 Crypto Market Read — Bengal"
date: 2026-12-10T21:00:33+09:00
description: "Crypto market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-10
metrics:
  changes_source: "get_regime_changes"
  changes_count: 5
  changes_since: "2026-12-09T00:00:00Z"
  changes_through: "2026-12-10T00:00:00Z"
  changes_checked_through: "2026-12-09"
  changes_as_of: "2026-12-10T11:51:49.172347+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-10-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-10"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-09-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-10"
  turnover_status: "ok"
  turnover_date: "2026-12-09"
  turnover_ratio_20d: 0.92
  turnover_n_fixed: 435
  turnover_up: "Majors (BTC·ETH·BNB) +2.5%p · Layer 2 +1.2%p"
  turnover_down: "Unclassified -1.9%p · Payments -1.8%p"
ogImage: /og/market/2026-12-10-crypto-close-en--crypto--10_suspicious.jpg
altUrl: /market/2026-12-10-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-09, `crypto-2026-12-09-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-09 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-10.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1w) | bearish → neutral | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · credit (1w) | neutral → sideways_bearish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · liquidity (1w) | neutral → bearish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · liquidity | neutral → bearish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |
| Macro · vix (1w) | sideways_bullish → bullish | 2026-12-08 | 12-10 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-10T11:51:49.172347+00:00 · MCP 2.0.0 · confirmed after 12-09 00:00 UTC up to 12-10 00:00 UTC (snapshots through 2026-12-09)._


### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-10-structure-hold`): the market structure state, `bearish` on the 2026-12-10 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 13.2% | 68.4% | stable |
| Korea | sideways_bullish | 66.5% | 18.1% | improving |
| US | sideways_bullish | 39.4% | 38.4% | deteriorating |
| Volatility (12-09 session) | neutral | 0.0% | 50.0% | stable |
| Bonds | neutral | 50.0% | 0.0% | stable |
| Credit (12-09 session) | neutral | 0.0% | 0.0% | stable |
| FX (12-09 session) | sideways_bearish | 37.5% | 50.0% | stable |
| Liquidity (12-09 session) | bearish | 25.0% | 50.0% | stable |
| Commodities (12-09 session) | bullish | 80.0% | 10.0% | stable |
| Inflation (12-09 session) | neutral | 0.0% | 0.0% | stable |

**Sectors/baskets** — strong: oracle infra, meme · weak: other, layer2, storage · dominance: btc_dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-09 (KST day) our fixed basket of 435 symbols traded ₩469B, **0.92×** its average over the previous 20 trading days (₩512B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Majors (BTC·ETH·BNB) | 30.3% | 27.8% | +2.5%p |
| Layer 2 | 3.0% | 1.8% | +1.2%p |
| AI infra | 1.1% | 0.5% | +0.6%p |
| DeFi | 0.5% | 0.4% | +0.1%p |
| Layer 1 | 6.3% | 6.3% | 0.0%p |
| RWA | 0.0% | 0.0% | 0.0%p |
| Gaming | 0.1% | 0.2% | -0.1%p |
| Storage | 0.0% | 0.1% | -0.1%p |
| Meme | 0.9% | 1.4% | -0.5%p |
| Payments | 12.6% | 14.4% | -1.8%p |
| Unclassified | 45.3% | 47.2% | -1.9%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA paper-trades with complete data on all 21 days (435 of 443), Bithumb KRW market; daily-bar turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-10 22:30 KST — US CPI Release
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (120 times observed)_

## Desk panel
- **Lovble(Global):** Fed read as more hawkish than expected; volatility itself has no clear direction yet. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds sit neutral, and credit gives no warning either way; neither leans hard enough to call. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity is draining. FX drifts sideways with a bearish tilt, unchanged. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities carry real heat, bullish across most of the basket, yet inflation stays neutral and hasn't caught the warmth. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** Oracle infra and memes are running. Layer2 and storage lag, and Bitcoin still holds dominance. Under that, crypto moves sideways and leans bearish, no change in trend. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto is unchanged, Korea improving, the US deteriorating. Lovble puts a hawkish Fed up top, Sham sees liquidity on the bearish side, Nowel finds commodities running hot. The open question is whether Korea's improvement holds while the US trend weakens. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-10 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
