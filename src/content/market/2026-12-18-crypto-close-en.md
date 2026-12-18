---
title: "2026-12-18 Crypto Market Read — Bengal"
date: 2026-12-18T21:01:00+09:00
description: "Crypto market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-18
metrics:
  changes_source: "get_regime_changes"
  changes_count: 2
  changes_since: "2026-12-17T00:00:00Z"
  changes_through: "2026-12-18T00:00:00Z"
  changes_checked_through: "2026-12-17"
  changes_as_of: "2026-12-18T11:47:52.624525+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-18-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-18"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-17-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-18"
  turnover_status: "ok"
  turnover_date: "2026-12-17"
  turnover_ratio_20d: 0.82
  turnover_n_fixed: 448
  turnover_up: "Unclassified +2.2%p · Gaming +0.9%p"
  turnover_down: "Payments -2.4%p · Layer 2 -1.3%p"
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-18-crypto-close-en--crypto--07_confident.jpg
altUrl: /market/2026-12-18-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-17, `crypto-2026-12-17-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-17 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-18.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · inflation (1d) | sideways_bearish → neutral | 2026-12-16 | 12-18 00:00 UTC | insufficient sample (n=1) |
| Macro · inflation | bearish → neutral | 2026-12-16 | 12-18 00:00 UTC | insufficient sample (n=1) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-18T11:47:52.624525+00:00 · MCP 2.0.0 · confirmed after 12-17 00:00 UTC up to 12-18 00:00 UTC (snapshots through 2026-12-17)._


### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-18-structure-hold`): the market structure state, `bearish` on the 2026-12-18 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bullish | 37.4% | 33.8% | stable |
| Korea | sideways_bullish | 41.3% | 38.4% | improving |
| US | sideways_bearish | 23.9% | 62.2% | deteriorating |
| Volatility (12-17 session) | bearish | 0.0% | 75.0% | stable |
| Bonds | neutral | 25.0% | 25.0% | stable |
| Credit (12-17 session) | neutral | 0.0% | 0.0% | stable |
| FX (12-17 session) | extreme_bullish | 62.5% | 37.5% | stable |
| Liquidity (12-17 session) | neutral | 50.0% | 0.0% | stable |
| Commodities (12-17 session) | neutral | 60.0% | 10.0% | stable |
| Inflation (12-17 session) | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: Meme, Storage, Other, DeFi · weak: Exchange tokens · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-17 (KST day) our fixed basket of 448 symbols traded ₩396B, **0.82×** its average over the previous 20 trading days (₩482B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 47.8% | 45.6% | +2.2%p |
| Gaming | 1.1% | 0.2% | +0.9%p |
| Meme | 1.7% | 1.4% | +0.3%p |
| AI infra | 0.8% | 0.5% | +0.3%p |
| RWA | 1.0% | 0.8% | +0.2%p |
| Layer 1 | 6.7% | 6.6% | +0.1%p |
| Storage | 0.1% | 0.0% | +0.1%p |
| Majors (BTC·ETH·BNB) | 28.5% | 28.6% | -0.1%p |
| DeFi | 0.3% | 0.5% | -0.2%p |
| Layer 2 | 1.1% | 2.4% | -1.3%p |
| Payments | 11.0% | 13.4% | -2.4%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (448 of 456), Bithumb KRW market; daily-bar turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (135 times observed)_

## Desk panel
- **Lovble(Global):** A calm session, with volatility easing and no sign of rising tension. On the wires, the Bank of Canada is expected to hold after November's inflation drop, and Middle Eastern and European nations meet in Berlin on shipping security. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds sit at neutral, the bullish and bearish sides evenly matched, and credit shows no tilt either way. I find no risk signal to name in either today. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** The FX tilt is extreme bullish, and liquidity stays neutral. The direction is clear in currencies, though the wider pool of money is not yet leaning with it. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities are neutral, though more instruments lean up than down. Inflation is neutral as well. Like a field between seasons, prices are holding without a push from either side. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is still sideways, leaning bullish, and the trend hasn't changed, so yesterday's read held. Meme, Storage and DeFi are the ones moving, Exchange tokens lag, and Bitcoin still dominates. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto and Korea are sideways, leaning bullish. The US is sideways, leaning bearish. Crypto's trend is unchanged, Korea's is improving and the US is deteriorating. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

Lovble reports volatility calming, while Bengal sees crypto drifting sideways with only a slight bullish lean. One open question remains: with volatility settling, will crypto keep drifting, or will that lean firm up?

---

_As of 2026-12-18 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
