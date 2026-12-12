---
title: "2026-12-12 Crypto Market Read — Bengal"
date: 2026-12-12T21:00:32+09:00
description: "Crypto market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-12
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-11T00:00:00Z"
  changes_through: "2026-12-12T00:00:00Z"
  changes_checked_through: "2026-12-11"
  changes_as_of: "2026-12-12T11:52:13.658351+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-12-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-12"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-11-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-12"
  turnover_status: "ok"
  turnover_date: "2026-12-11"
  turnover_ratio_20d: 0.81
  turnover_n_fixed: 433
  turnover_up: "Unclassified +12.6%p · AI infra +0.2%p"
  turnover_down: "Majors (BTC·ETH·BNB) -9.2%p · Payments -2.3%p"
ogImage: /og/market/2026-12-12-crypto-close-en--crypto--10_suspicious.jpg
altUrl: /market/2026-12-12-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-11, `crypto-2026-12-11-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-11 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-12.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · credit | neutral → bearish | 2026-12-10 | 12-12 00:00 UTC | insufficient sample (n=0) |
| Macro · forex | bullish → extreme_bullish | 2026-12-10 | 12-12 00:00 UTC | insufficient sample (n=0) |
| Macro · liquidity (1d) | bearish → neutral | 2026-12-10 | 12-12 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-12T11:52:13.658351+00:00 · MCP 2.0.0 · confirmed after 12-11 00:00 UTC up to 12-12 00:00 UTC (snapshots through 2026-12-11)._


### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-12-structure-hold`): the market structure state, `bearish` on the 2026-12-12 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 21.4% | 54.1% | stable |
| Korea | sideways_bullish | 54.2% | 26.9% | improving |
| US | sideways_bearish | 18.1% | 65.5% | improving |
| Volatility | neutral | 0.0% | 25.0% | stable |
| Bonds | bullish | 62.5% | 25.0% | stable |
| Credit | neutral | 25.0% | 0.0% | stable |
| FX | bearish | 50.0% | 50.0% | stable |
| Liquidity | neutral | 0.0% | 0.0% | stable |
| Commodities | bearish | 60.0% | 30.0% | stable |
| Inflation | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: Meme · weak: Other, DeFi, Gaming & NFT · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-11 (KST day) our fixed basket of 433 symbols traded ₩392B, **0.81×** its average over the previous 20 trading days (₩485B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 55.0% | 42.4% | +12.6%p |
| AI infra | 0.8% | 0.6% | +0.2%p |
| Layer 2 | 2.1% | 2.1% | 0.0%p |
| DeFi | 0.4% | 0.4% | 0.0%p |
| Storage | 0.1% | 0.1% | 0.0%p |
| RWA | 0.0% | 0.0% | 0.0%p |
| Gaming | 0.1% | 0.2% | -0.1%p |
| Layer 1 | 6.5% | 6.9% | -0.4%p |
| Meme | 0.6% | 1.5% | -0.9%p |
| Payments | 13.0% | 15.3% | -2.3%p |
| Majors (BTC·ETH·BNB) | 21.4% | 30.6% | -9.2%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA paper-trades with complete data on all 21 days (433 of 442), Bithumb KRW market; daily-bar turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (125 times observed)_

## Desk panel
- **Lovble(Global):** Volatility shows no clear direction while news highlights rising food shipping costs and holiday retail sales. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds lean bullish while credit remains neutral. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX leans bearish and liquidity is neutral. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities lean bearish while inflation stays neutral. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is sideways and leaning bearish, with Meme coins showing strength and Bitcoin-dominant dominance. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** The trend for Crypto remains unchanged, while Korea and US markets show improving trends. The data shows a divergence where the US and Korea markets are gaining momentum despite a sideways and bearish lean in the crypto space. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-12 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
