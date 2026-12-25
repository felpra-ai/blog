---
title: "2026-12-23 Crypto Market Read — Bengal"
date: 2026-12-23T21:00:39+09:00
description: "Crypto market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-23
metrics:
  claim_id: "crypto-2026-12-23-structure-hold"
  claim_value: "bearish"
  claim_as_of: "2026-12-23"
  prev_claim_id: "crypto-2026-12-22-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-23"
  turnover_status: "ok"
  turnover_date: "2026-12-22"
  turnover_ratio_20d: 0.77
  turnover_up: "Unclassified +13.1%p · RWA +3.6%p"
  turnover_down: "Majors (BTC·ETH·BNB) -7.6%p · Payments -4.2%p"
ogImage: /og/market/2026-12-23-crypto-close-en--crypto--07_confident.jpg
altUrl: /market/2026-12-23-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-22, `crypto-2026-12-22-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-22 snapshot. Evidence: the market structure state read `bearish` as of 2026-12-23.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · inflation (short run) | neutral → sideways_bearish | 2026-12-21 | 12-23 00:00 UTC |
| Macro · inflation | neutral → bearish | 2026-12-21 | 12-23 00:00 UTC |
| Macro · vix (short run) | neutral → bearish | 2026-12-21 | 12-23 00:00 UTC |
| Group · layer2 | bearish → neutral | 2026-12-20 | 12-23 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-23 11:23 UTC · confirmed after 12-22 00:00 UTC up to 12-23 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-23-structure-hold`): the market structure state, `bearish` on the 2026-12-23 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | stable |
| Korea | sideways_bullish | stable |
| US | sideways_bearish | deteriorating |
| Volatility (12-22 session) | bearish | stable |
| Bonds | bullish | stable |
| Credit (12-22 session) | neutral | stable |
| FX (12-22 session) | sideways_bullish | stable |
| Liquidity (12-22 session) | sideways_bearish | stable |
| Commodities (12-22 session) | bearish | stable |
| Inflation (12-22 session) | sideways_bearish | stable |

**Sectors/baskets** — strong: Gaming & NFT, DeFi, Storage, Other · weak: — · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-22 (KST day) our fixed basket traded ₩384B, **0.77×** its average over the previous 20 trading days (₩496B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 57.2% | 44.1% | +13.1%p |
| RWA | 4.6% | 1.0% | +3.6%p |
| Gaming | 1.0% | 0.3% | +0.7%p |
| AI infra | 0.4% | 0.5% | -0.1%p |
| Storage | 0.0% | 0.1% | -0.1%p |
| DeFi | 0.3% | 0.5% | -0.2%p |
| Meme | 0.6% | 1.3% | -0.7%p |
| Layer 2 | 1.0% | 2.7% | -1.7%p |
| Layer 1 | 4.1% | 6.8% | -2.7%p |
| Payments | 9.0% | 13.2% | -4.2%p |
| Majors (BTC·ETH·BNB) | 21.8% | 29.4% | -7.6%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, Bithumb KRW market; daily turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 22:30 KST — US GDP Release
- 🔴 12-23 22:30 KST — US PCE Price Index

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is falling as the market settles into a calmer state. The focus remains on the US PCE inflation data and the resulting pressure on stock futures. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Credit remains neutral while the bond market shows a bullish tilt. Funding costs and credit structures appear stable despite the lack of a definitive trend. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** The dollar shows a sideways lean toward the bullish side, while liquidity remains sideways with a bearish tilt. Money is moving with some friction as the dollar regains ground. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities are currently in a bearish state and inflation leans toward the bearish side. The physical flow of resources is cooling as the rest of the economy waits for the inflation gauge. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is sideways and leaning bullish, with Bitcoin maintaining dominance across the board. The move is steady, and the previous day's position held its ground. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** By regime — Crypto and Korea sideways, leaning bullish; US sideways, leaning bearish; by trend — Crypto and Korea unchanged; US deteriorating. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

The tension between a calming VIX and a leaning bullish crypto market remains a point of observation. Additionally, the contrast between leaning bearish liquidity and the sideways-bullish crypto lean presents an open question regarding the underlying flow of capital.

---

_As of 2026-12-23 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
