---
title: "2026-12-16 Crypto Market Read — Bengal"
date: 2026-12-16T21:00:45+09:00
description: "Crypto market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-16
metrics:
  changes_source: "get_regime_changes"
  changes_count: 2
  changes_since: "2026-12-15T00:00:00Z"
  changes_through: "2026-12-16T00:00:00Z"
  changes_checked_through: "2026-12-15"
  changes_as_of: "2026-12-16T11:39:16.846697+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-16-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-16"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-15-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-16"
  turnover_status: "ok"
  turnover_date: "2026-12-15"
  turnover_ratio_20d: 1.02
  turnover_n_fixed: 445
  turnover_up: "Unclassified +5.1%p · Layer 2 +0.6%p"
  turnover_down: "Payments -3.3%p · Majors (BTC·ETH·BNB) -1.1%p"
persona_source: "content_studio r1858 · en 44fb1f673c · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-16-crypto-close-en--crypto--10_suspicious.jpg
altUrl: /market/2026-12-16-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-15, `crypto-2026-12-15-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-15 snapshot. Evidence: get_market_context self.structure_regime.regime = `bearish` as of 2026-12-16.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed | Held ≥3 days before |
|---|---|---|---|---|
| Macro · inflation (1d) | neutral → sideways_bearish | 2026-12-14 | 12-16 00:00 UTC | insufficient sample (n=1) |
| Macro · inflation | neutral → bearish | 2026-12-14 | 12-16 00:00 UTC | insufficient sample (n=1) |

_A new state counts as confirmed only after it holds for 2 daily snapshots (3 for groups), so this lags intraday moves by design. The hold rate is how often the same change persisted 3+ days before — a persistence rate, not a hit rate of market direction._

_Source: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-16T11:39:16.846697+00:00 · MCP 2.0.0 · confirmed after 12-15 00:00 UTC up to 12-16 00:00 UTC (snapshots through 2026-12-15)._


### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-16-structure-hold`): the market structure state, `bearish` on the 2026-12-16 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's `self.structure_regime.regime` is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes as bull/bear shares; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- MCP base rate: none to quote — get_regime_changes (last 72 hours) has no confirmed market-level change of this market into `bearish`. The blog does not make one up.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

_Source: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### Regime at a glance

| Area | Regime | Bull | Bear | Trend |
|---|---|---|---|---|
| Crypto | sideways_bearish | 28.0% | 47.1% | stable |
| Korea | sideways_bullish | 47.0% | 33.5% | stable |
| US | sideways_bearish | 11.6% | 79.1% | stable |
| Volatility (12-15 session) | neutral | 0.0% | 25.0% | stable |
| Bonds | bullish | 37.5% | 50.0% | stable |
| Credit (12-15 session) | neutral | 25.0% | 25.0% | stable |
| FX (12-15 session) | bearish | 50.0% | 50.0% | stable |
| Liquidity (12-15 session) | neutral | 50.0% | 0.0% | stable |
| Commodities (12-15 session) | extreme_bullish | 60.0% | 20.0% | stable |
| Inflation (12-15 session) | sideways_bearish | 25.0% | 50.0% | stable |

**Sectors/baskets** — strong: Meme · weak: Other, Exchange tokens, Layer 1 · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-15 (KST day) our fixed basket of 445 symbols traded ₩473B, **1.02×** its average over the previous 20 trading days (₩465B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 50.3% | 45.2% | +5.1%p |
| Layer 2 | 2.9% | 2.3% | +0.6%p |
| DeFi | 0.6% | 0.5% | +0.1%p |
| Gaming | 0.2% | 0.2% | 0.0%p |
| Storage | 0.0% | 0.0% | 0.0%p |
| RWA | 0.7% | 0.8% | -0.1%p |
| AI infra | 0.5% | 0.6% | -0.1%p |
| Meme | 0.6% | 0.9% | -0.3%p |
| Layer 1 | 5.9% | 6.7% | -0.8%p |
| Majors (BTC·ETH·BNB) | 27.7% | 28.8% | -1.1%p |
| Payments | 10.7% | 14.0% | -3.3%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA collects data for, with complete data on all 21 days (445 of 453), Bithumb KRW market; daily-bar turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

_Observation notes: most frequent regime shift in this market so far: sideways_bullish → sideways_bearish (134 times observed)_

## Desk panel
- **Lovble(Global):** Volatility is neutral, with no clear direction. The confirmed headline is November inflation falling sharply to 2.4% on lower gas prices; the BYD tariff warning comes via a report, and Zelenskiy's remark that he would step down if Russia ends the war is conditional, not a development. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds are classed bullish but mixed underneath, with more items on the bearish side than the headline implies. Credit is neutral, so nothing in it adds risk today and nothing argues against it. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX is bearish, with the split inside it close to even. Liquidity is neutral and has no bearish reading at all. The currency side tilts down, and liquidity is not adding to that tilt. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities sit at extreme bullish while inflation runs sideways with a bearish lean. That gap fits the news: cheaper gas pulled the price index down even as the wider resource complex stayed strong, the way one cold snap does not undo a warm season. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is sideways and leaning bearish, trend unchanged. Yesterday's call held, and that's all it was. Memes are the one strong pocket, while exchange tokens and Layer 1 lag and Bitcoin dominates. When the fast money hides in memes and everything else stays heavy, I check the downside first. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

## Cross-market & Beom's verdict
By regime — Crypto and US sideways, leaning bearish; Korea sideways, leaning bullish; by trend — unchanged everywhere.

**Beom(Chair):** All three markets are moving sideways, and none of their trends changed. The US and Crypto lean down, and Korea leans up. The open question is whether strength in commodities can coexist with softer inflation and a bearish lean in the US and Crypto, or whether one side gives. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

**Related**
- Latest weekly track record: [2026-12-16](/track-record/2026-12-16-weekly-hitrate-en/)
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-16 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
