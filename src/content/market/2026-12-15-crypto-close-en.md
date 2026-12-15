---
title: "2026-12-15 Crypto Market Read — Bengal"
date: 2026-12-15T21:00:37+09:00
description: "Crypto market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-15
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-14T00:00:00Z"
  changes_through: "2026-12-15T00:00:00Z"
  changes_checked_through: "2026-12-14"
  changes_as_of: "2026-12-15T11:29:18.321621+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-15-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-15"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-14-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-15"
  turnover_status: "ok"
  turnover_date: "2026-12-14"
  turnover_ratio_20d: 0.63
  turnover_n_fixed: 446
  turnover_up: "Unclassified +15.5%p · DeFi +0.4%p"
  turnover_down: "Majors (BTC·ETH·BNB) -7.2%p · Payments -4.9%p"
ogImage: /og/market/2026-12-15-crypto-close-en--crypto--08_defensive.jpg
altUrl: /market/2026-12-15-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-14, `crypto-2026-12-14-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-14 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-15.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1d) | sideways_bearish → bearish | 2026-12-11 | 12-15 00:00 UTC | insufficient sample (n=0) |
| Macro · forex (1d) | sideways_bullish → bullish | 2026-12-11 | 12-15 00:00 UTC | insufficient sample (n=1) |
| Macro · liquidity | bearish → neutral | 2026-12-11 | 12-15 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-15T11:29:18.321621+00:00 · MCP 2.0.0 · confirmed after 12-14 00:00 UTC up to 12-15 00:00 UTC (snapshots through 2026-12-14)._


### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-15-structure-hold`): the market structure state, `bearish` on the 2026-12-15 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 20.8% | 61.7% | deteriorating |
| Korea | sideways_bullish | 52.4% | 28.4% | deteriorating |
| US | sideways_bearish | 14.1% | 72.5% | stable |
| Volatility (12-14 session) | neutral | 0.0% | 0.0% | stable |
| Bonds | bullish | 50.0% | 50.0% | stable |
| Credit (12-14 session) | neutral | 25.0% | 25.0% | stable |
| FX (12-14 session) | sideways_bearish | 50.0% | 50.0% | stable |
| Liquidity (12-14 session) | neutral | 25.0% | 0.0% | stable |
| Commodities (12-14 session) | sideways_bearish | 20.0% | 50.0% | stable |
| Inflation (12-14 session) | sideways_bearish | 50.0% | 50.0% | stable |

**Sectors/baskets** — strong: Meme · weak: Exchange tokens, Other, Layer 1 · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-14 (KST day) our fixed basket of 446 symbols traded ₩299B, **0.63×** its average over the previous 20 trading days (₩471B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 60.2% | 44.7% | +15.5%p |
| DeFi | 0.9% | 0.5% | +0.4%p |
| Storage | 0.1% | 0.0% | +0.1%p |
| Gaming | 0.2% | 0.2% | 0.0%p |
| RWA | 0.6% | 0.8% | -0.2%p |
| AI infra | 0.4% | 0.6% | -0.2%p |
| Meme | 0.4% | 0.9% | -0.5%p |
| Layer 2 | 1.3% | 2.2% | -0.9%p |
| Layer 1 | 4.9% | 6.7% | -1.8%p |
| Payments | 9.5% | 14.4% | -4.9%p |
| Majors (BTC·ETH·BNB) | 21.6% | 28.8% | -7.2%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (446 of 454), Bithumb KRW market; daily-bar turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (130 times observed)_

## Desk panel
- **Lovble(Global):** A quiet tape with no lean either way on volatility, while the dollar holds strong even as inflation may be easing. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds carry a bullish tilt, though the mix there gives it no single meaning, and credit sits neutral with nothing flashing. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX drifts sideways with a slight bearish lean. Liquidity is neutral. Nothing is moving yet. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation both lie flat with a mild bearish lean, like a field resting between seasons with little coming up from the ground. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is sideways and leaning bearish, and getting worse. Memes are the only thing running, exchange tokens and Layer 1 lag, and Bitcoin still holds the room. <img class="emoji-char" src="/characters/v2/crypto/face/08_defensive.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto and Korea are deteriorating and the US is unchanged. Bengal sees memes running while the rest of crypto sags, and the open question is whether these markets keep drifting apart. <img class="emoji-char" src="/characters/v2/orchestrator/face/08_defensive.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-15 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
