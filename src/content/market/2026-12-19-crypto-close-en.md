---
title: "2026-12-19 Crypto Market Read — Bengal"
date: 2026-12-19T21:00:45+09:00
description: "Crypto market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-19
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-18T00:00:00Z"
  changes_through: "2026-12-19T00:00:00Z"
  changes_checked_through: "2026-12-18"
  changes_as_of: "2026-12-19T11:03:21.435707+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-19-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-19"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-18-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-19"
  turnover_status: "ok"
  turnover_date: "2026-12-18"
  turnover_ratio_20d: 0.82
  turnover_n_fixed: 448
  turnover_up: "Unclassified +5.7%p · Gaming +0.8%p"
  turnover_down: "Majors (BTC·ETH·BNB) -3.5%p · Payments -2.6%p"
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-19-crypto-close-en--crypto--07_confident.jpg
altUrl: /market/2026-12-19-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-18, `crypto-2026-12-18-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-18 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-19.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · bonds (1d) | bearish → neutral | 2026-12-17 | 12-19 00:00 UTC | insufficient sample (n=0) |
| Macro · commodities (1d) | extreme_bullish → neutral | 2026-12-17 | 12-19 00:00 UTC | insufficient sample (n=0) |
| Macro · energy (1d) | bearish → neutral | 2026-12-17 | 12-19 00:00 UTC | insufficient sample (n=0) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-19T11:03:21.435707+00:00 · MCP 2.0.0 · confirmed after 12-18 00:00 UTC up to 12-19 00:00 UTC (snapshots through 2026-12-18)._


### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-19-structure-hold`): the market structure state, `bearish` on the 2026-12-19 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bullish | 64.6% | 15.5% | improving |
| Korea | sideways_bullish | 41.3% | 38.4% | improving |
| US | sideways_bearish | 30.7% | 54.8% | improving |
| Volatility | extreme_bearish | 0.0% | 75.0% | stable |
| Bonds | neutral | 25.0% | 12.5% | stable |
| Credit | neutral | 25.0% | 0.0% | stable |
| FX | bullish | 62.5% | 37.5% | stable |
| Liquidity | sideways_bullish | 25.0% | 50.0% | stable |
| Commodities | neutral | 40.0% | 10.0% | stable |
| Inflation | neutral | 25.0% | 0.0% | stable |

**Sectors/baskets** — strong: Storage, Meme, Exchange tokens, Layer 2 · weak: — · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-18 (KST day) our fixed basket of 448 symbols traded ₩393B, **0.82×** its average over the previous 20 trading days (₩480B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 50.6% | 44.9% | +5.7%p |
| Gaming | 1.1% | 0.3% | +0.8%p |
| Layer 1 | 7.1% | 6.7% | +0.4%p |
| RWA | 1.1% | 0.8% | +0.3%p |
| Meme | 1.5% | 1.4% | +0.1%p |
| Storage | 0.1% | 0.0% | +0.1%p |
| AI infra | 0.5% | 0.5% | 0.0%p |
| DeFi | 0.5% | 0.5% | 0.0%p |
| Layer 2 | 1.1% | 2.5% | -1.4%p |
| Payments | 10.7% | 13.3% | -2.6%p |
| Majors (BTC·ETH·BNB) | 25.6% | 29.1% | -3.5%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (448 of 456), Bithumb KRW market; daily-bar turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (136 times observed)_

## Desk panel
- **Lovble(Global):** Calm session; the VIX sits in an extreme bearish regime, which here means volatility is falling. The confirmed headlines are inflation-related: the Bank of Japan lifted rates to a 31-year high, Oman's November inflation rose, and a separate piece flags flare-up risks before the expected 2027 cooling. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Neither bonds nor credit show a risk signal today; both are classed neutral, with credit carrying no bearish items at all. Bonds mix instruments that pull in opposite directions, so I read only the slight bullish tilt there and nothing firmer. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX tilts bullish. Liquidity is classed sideways, leaning bullish, though more of its items point down than up, so it is mixed underneath and I am holding back on calling a direction. <img class="emoji-char" src="/characters/v2/forex/face/07_confident.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation both sit at neutral, a bit like a field between seasons, with more bullish than bearish items and nothing pressing either way. The inflation headlines from Japan and Oman have not yet shown up as a tilt in this row. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is sideways, leaning bullish, and the trend is improving, so yesterday's call held up. Bitcoin still dominates, but the pockets that moved were Storage, Meme, Exchange tokens and Layer 2, and nothing showed up as weak. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** By regime, Crypto and Korea are sideways, leaning bullish, and US is sideways, leaning bearish; by trend, all three are improving. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

Two readings sit side by side without being reconciled. Lovble sees volatility falling hard, while Bengal and Sham each describe a sideways market only leaning bullish, and in Sham's liquidity row the lean is mixed underneath. Does calmer volatility and a modest upward lean describe the same market from two angles, or are these separate stories for now?

---

_As of 2026-12-19 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
