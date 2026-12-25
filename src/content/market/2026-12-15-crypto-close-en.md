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
  claim_id: "crypto-2026-12-15-structure-hold"
  claim_value: "bearish"
  claim_as_of: "2026-12-15"
  prev_claim_id: "crypto-2026-12-14-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-15"
  turnover_status: "ok"
  turnover_date: "2026-12-14"
  turnover_ratio_20d: 0.63
  turnover_up: "Unclassified +15.5%p · DeFi +0.4%p"
  turnover_down: "Majors (BTC·ETH·BNB) -7.2%p · Payments -4.9%p"
ogImage: /og/market/2026-12-15-crypto-close-en--crypto--08_defensive.jpg
altUrl: /market/2026-12-15-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-14, `crypto-2026-12-14-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-14 snapshot. Evidence: the market structure state read `bearish` as of 2026-12-15.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (short run) | sideways_bearish → bearish | 2026-12-11 | 12-15 00:00 UTC |
| Macro · forex (short run) | sideways_bullish → bullish | 2026-12-11 | 12-15 00:00 UTC |
| Macro · liquidity | bearish → neutral | 2026-12-11 | 12-15 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-15 11:29 UTC · confirmed after 12-14 00:00 UTC up to 12-15 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-15-structure-hold`): the market structure state, `bearish` on the 2026-12-15 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | deteriorating |
| Korea | sideways_bullish | deteriorating |
| US | sideways_bearish | stable |
| Volatility (12-14 session) | neutral | stable |
| Bonds | bullish | stable |
| Credit (12-14 session) | neutral | stable |
| FX (12-14 session) | sideways_bearish | stable |
| Liquidity (12-14 session) | neutral | stable |
| Commodities (12-14 session) | sideways_bearish | stable |
| Inflation (12-14 session) | sideways_bearish | stable |

**Sectors/baskets** — strong: Meme · weak: Exchange tokens, Other, Layer 1 · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-14 (KST day) our fixed basket traded ₩299B, **0.63×** its average over the previous 20 trading days (₩471B).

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

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, Bithumb KRW market; daily turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** A quiet tape with no lean either way on volatility, while the dollar holds strong even as inflation may be easing. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds carry a bullish tilt, though the mix there gives it no single meaning, and credit sits neutral with nothing flashing. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX drifts sideways with a slight bearish lean. Liquidity is neutral. Nothing is moving yet. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation both lie flat with a mild bearish lean, like a field resting between seasons with little coming up from the ground. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is sideways and leaning bearish, and getting worse. Memes are the only thing running, exchange tokens and Layer 1 lag, and Bitcoin still holds the room. <img class="emoji-char" src="/characters/v2/crypto/face/08_defensive.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto and Korea are deteriorating and the US is unchanged. Bengal sees memes running while the rest of crypto sags, and the open question is whether these markets keep drifting apart. <img class="emoji-char" src="/characters/v2/orchestrator/face/08_defensive.png" alt="Beom" />

---

_As of 2026-12-15 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
