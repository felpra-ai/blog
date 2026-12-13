---
title: "2026-12-13 Crypto Market Read — Bengal"
date: 2026-12-13T21:00:33+09:00
description: "Crypto market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-13
metrics:
  changes_source: "get_regime_changes"
  changes_count: 0
  changes_since: "2026-12-12T00:00:00Z"
  changes_through: "2026-12-13T00:00:00Z"
  changes_checked_through: "2026-12-12"
  changes_as_of: "2026-12-13T11:50:14.829318+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-13-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-13"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-12-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-13"
  turnover_status: "ok"
  turnover_date: "2026-12-12"
  turnover_ratio_20d: 0.66
  turnover_n_fixed: 444
  turnover_up: "Unclassified +18.1%p · DeFi +1.4%p"
  turnover_down: "Majors (BTC·ETH·BNB) -12.8%p · Payments -5.4%p"
ogImage: /og/market/2026-12-13-crypto-close-en--crypto--10_suspicious.jpg
altUrl: /market/2026-12-13-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-12, `crypto-2026-12-12-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-12 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-13.

### What changed since yesterday — confirmed state changes

- No regime change confirmed for this market, global macro or the macro categories.

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-13T11:50:14.829318+00:00 · MCP 2.0.0 · confirmed after 12-12 00:00 UTC up to 12-13 00:00 UTC (snapshots through 2026-12-12)._


### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-13-structure-hold`): the market structure state, `bearish` on the 2026-12-13 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 25.9% | 52.2% | stable |
| Korea | sideways_bullish | 54.2% | 26.9% | improving |
| US | sideways_bearish | 18.1% | 65.5% | improving |
| Volatility | neutral | 0.0% | 25.0% | stable |
| Bonds | bullish | 62.5% | 25.0% | stable |
| Credit | neutral | 25.0% | 0.0% | stable |
| FX | bearish | 50.0% | 50.0% | stable |
| Liquidity | neutral | 0.0% | 0.0% | stable |
| Commodities | bearish | 60.0% | 30.0% | stable |
| Inflation | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: DeFi, Meme · weak: Other, Payments, Layer 1 · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-12 (KST day) our fixed basket of 444 symbols traded ₩303B, **0.66×** its average over the previous 20 trading days (₩456B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 59.6% | 41.5% | +18.1%p |
| DeFi | 1.8% | 0.4% | +1.4%p |
| Gaming | 1.4% | 0.2% | +1.2%p |
| RWA | 1.1% | 0.8% | +0.3%p |
| AI infra | 0.5% | 0.6% | -0.1%p |
| Storage | 0.0% | 0.1% | -0.1%p |
| Meme | 0.4% | 0.9% | -0.5%p |
| Layer 2 | 1.3% | 2.3% | -1.0%p |
| Layer 1 | 5.9% | 7.0% | -1.1%p |
| Payments | 10.1% | 15.5% | -5.4%p |
| Majors (BTC·ETH·BNB) | 17.9% | 30.7% | -12.8%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (444 of 453), Bithumb KRW market; daily-bar turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (129 times observed)_

## Desk panel
- **Lovble(Global):** No clear direction in volatility today, and Iligan inflation eased to 8.9% in November. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit gives no warning, sitting neutral, and bonds lean bullish underneath it. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX tilts bearish. Liquidity is flat, with nothing moving through it. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities lean bearish, like a field after harvest, and inflation stays neutral beside them. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** DeFi and Meme ran fastest, but Layer 1 and Payments lagged and Bitcoin still holds dominance, so crypto stays sideways with a bearish lean. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** Bengal has crypto unchanged, while Korea and the US are both improving. The open question is whether crypto picks up that improvement or keeps to its own path. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-13 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
