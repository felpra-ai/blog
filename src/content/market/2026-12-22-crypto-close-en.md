---
title: "2026-12-22 Crypto Market Read — Bengal"
date: 2026-12-22T21:00:45+09:00
description: "Crypto market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-22
metrics:
  claim_id: "crypto-2026-12-22-structure-hold"
  claim_value: "bearish"
  claim_as_of: "2026-12-22"
  prev_claim_id: "crypto-2026-12-21-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-22"
  turnover_status: "ok"
  turnover_date: "2026-12-21"
  turnover_ratio_20d: 0.89
  turnover_up: "Unclassified +11.0%p · RWA +3.8%p"
  turnover_down: "Majors (BTC·ETH·BNB) -7.7%p · Payments -3.7%p"
ogImage: /og/market/2026-12-22-crypto-close-en--crypto--07_confident.jpg
altUrl: /market/2026-12-22-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-21, `crypto-2026-12-21-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-21 snapshot. Evidence: the market structure state read `bearish` as of 2026-12-22.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · liquidity | neutral → bearish | 2026-12-18 | 12-22 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-22 11:56 UTC · confirmed after 12-21 00:00 UTC up to 12-22 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-22-structure-hold`): the market structure state, `bearish` on the 2026-12-22 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | stable |
| Korea | sideways_bullish | stable |
| US | sideways_bearish | stable |
| Volatility (12-21 session) | bearish | stable |
| Bonds | bullish | stable |
| Credit (12-21 session) | neutral | stable |
| FX (12-21 session) | sideways_bullish | stable |
| Liquidity (12-21 session) | bearish | stable |
| Commodities (12-21 session) | neutral | stable |
| Inflation (12-21 session) | sideways_bearish | stable |

**Sectors/baskets** — strong: DeFi, Layer 1, Storage, Exchange tokens · weak: Other, Gaming & NFT · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-21 (KST day) our fixed basket traded ₩432B, **0.89×** its average over the previous 20 trading days (₩486B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 54.3% | 43.3% | +11.0%p |
| RWA | 4.6% | 0.8% | +3.8%p |
| Gaming | 0.4% | 0.3% | +0.1%p |
| Layer 2 | 2.6% | 2.6% | 0.0%p |
| DeFi | 0.4% | 0.5% | -0.1%p |
| Storage | 0.0% | 0.1% | -0.1%p |
| AI infra | 0.4% | 0.6% | -0.2%p |
| Meme | 0.7% | 1.4% | -0.7%p |
| Layer 1 | 4.6% | 7.0% | -2.4%p |
| Payments | 9.7% | 13.4% | -3.7%p |
| Majors (BTC·ETH·BNB) | 22.3% | 30.0% | -7.7%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, Bithumb KRW market; daily turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 22:30 KST — US GDP Release
- 🔴 12-23 22:30 KST — US PCE Price Index

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is falling as the VIX remains bearish, signaling a calming period rather than a shift toward risk-off. The news of a top Bitcoin treasury firm selling its holdings and the plunge in the Taiwan stock market provide the primary backdrop for this quiet. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** The bond market shows a bullish tilt while credit remains neutral. Funding costs and credit structures appear to be holding steady despite the lack of a clear directional trend. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Foreign exchange remains sideways with a lean toward the bullish side, though liquidity is currently bearish. Money is moving with a slight preference for the dollar, even as the broader flow of liquidity faces pressure. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities are neutral and inflation sits sideways with a bearish lean. The physical flow of resources remains steady, though the pressure on prices suggests a cooling in the real economy's pace. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is sideways and leaning bullish, with Bitcoin maintaining dominance over the rest of the market. The movement is concentrated in DeFi and Layer 1, while the rest of the space remains quiet. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="Bengal" />

## Cross-market & Beom's verdict
By regime — Crypto and Korea sideways, leaning bullish; US sideways, leaning bearish; by trend — unchanged everywhere.

**Beom(Chair):** The data shows a split between the calming of volatility and the leaning bullishness of the crypto markets. Additionally, the contrast between bearish liquidity and the current sideways-bullish crypto stance remains an open question. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

---

_As of 2026-12-22 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
