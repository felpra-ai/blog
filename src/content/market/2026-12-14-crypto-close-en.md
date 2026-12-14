---
title: "2026-12-14 Crypto Market Read — Bengal"
date: 2026-12-14T21:00:33+09:00
description: "Crypto market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-14
metrics:
  changes_source: "get_regime_changes"
  changes_count: 1
  changes_since: "2026-12-13T00:00:00Z"
  changes_through: "2026-12-14T00:00:00Z"
  changes_checked_through: "2026-12-13"
  changes_as_of: "2026-12-14T11:08:32.059279+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-14-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-14"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-13-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-14"
  turnover_status: "ok"
  turnover_date: "2026-12-13"
  turnover_ratio_20d: 0.61
  turnover_n_fixed: 443
  turnover_up: "Unclassified +21.1%p · DeFi +0.9%p"
  turnover_down: "Majors (BTC·ETH·BNB) -12.6%p · Payments -6.4%p"
ogImage: /og/market/2026-12-14-crypto-close-en--crypto--10_suspicious.jpg
altUrl: /market/2026-12-14-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-13, `crypto-2026-12-13-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-13 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-14.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Group · layer2 | neutral → bearish | 2026-12-11 | 12-14 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-14T11:08:32.059279+00:00 · MCP 2.0.0 · confirmed after 12-13 00:00 UTC up to 12-14 00:00 UTC (snapshots through 2026-12-13)._


### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-14-structure-hold`): the market structure state, `bearish` on the 2026-12-14 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 26.3% | 49.2% | stable |
| Korea | sideways_bullish | 66.5% | 20.9% | stable |
| US | sideways_bearish | 18.1% | 65.5% | improving |
| Volatility (12-11 session) | neutral | 0.0% | 25.0% | stable |
| Bonds | bullish | 50.0% | 37.5% | stable |
| Credit (12-11 session) | neutral | 25.0% | 0.0% | stable |
| FX (12-11 session) | bearish | 50.0% | 50.0% | stable |
| Liquidity (12-11 session) | neutral | 0.0% | 0.0% | stable |
| Commodities (12-11 session) | bearish | 60.0% | 30.0% | stable |
| Inflation (12-11 session) | neutral | 0.0% | 25.0% | stable |

**Sectors/baskets** — strong: DeFi, Storage, Meme · weak: Exchange tokens, Other, Payments · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-13 (KST day) our fixed basket of 443 symbols traded ₩278B, **0.61×** its average over the previous 20 trading days (₩454B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 62.6% | 41.5% | +21.1%p |
| DeFi | 1.4% | 0.5% | +0.9%p |
| RWA | 0.9% | 0.9% | 0.0%p |
| AI infra | 0.6% | 0.6% | 0.0%p |
| Gaming | 0.3% | 0.3% | 0.0%p |
| Storage | 0.1% | 0.1% | 0.0%p |
| Meme | 0.5% | 0.9% | -0.4%p |
| Layer 1 | 5.9% | 7.1% | -1.2%p |
| Layer 2 | 0.9% | 2.3% | -1.4%p |
| Payments | 9.0% | 15.4% | -6.4%p |
| Majors (BTC·ETH·BNB) | 18.0% | 30.6% | -12.6%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (443 of 452), Bithumb KRW market; daily-bar turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (130 times observed)_

## Desk panel
- **Lovble(Global):** Germany takes a growth downgrade, and volatility still has no clear direction. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit is level and offers no warning. Bonds tilt to the bullish side, and that is as far as the reading goes. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX tilts bearish. Liquidity is flat. No flow yet. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities sit on the bearish side, a field left fallow, and inflation has not stirred in either direction. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** DeFi, Storage and Meme are out front. Exchange tokens and Payments lag. Bitcoin holds the room, and crypto as a whole drifts sideways with a bearish lean. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** Bengal has crypto sideways and leaning bearish, Sham and Nowel see bearish tilts, and Bsho reads bonds bullish. The US alone shows an improving trend, while crypto and Korea are unchanged, so the open question is whether the US move carries. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-07](/track-record/2026-12-07-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-14 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
