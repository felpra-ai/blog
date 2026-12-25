---
title: "2026-12-10 Crypto Market Read — Bengal"
date: 2026-12-10T21:00:33+09:00
description: "Crypto market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-10
metrics:
  claim_id: "crypto-2026-12-10-structure-hold"
  claim_value: "bearish"
  claim_as_of: "2026-12-10"
  prev_claim_id: "crypto-2026-12-09-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-10"
  turnover_status: "ok"
  turnover_date: "2026-12-09"
  turnover_ratio_20d: 0.92
  turnover_up: "Majors (BTC·ETH·BNB) +2.5%p · Layer 2 +1.2%p"
  turnover_down: "Unclassified -1.9%p · Payments -1.8%p"
ogImage: /og/market/2026-12-10-crypto-close-en--crypto--10_suspicious.jpg
altUrl: /market/2026-12-10-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-09, `crypto-2026-12-09-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-09 snapshot. Evidence: the market structure state read `bearish` as of 2026-12-10.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (longer run) | bearish → neutral | 2026-12-08 | 12-10 00:00 UTC |
| Macro · credit (longer run) | neutral → sideways_bearish | 2026-12-08 | 12-10 00:00 UTC |
| Macro · liquidity (longer run) | neutral → bearish | 2026-12-08 | 12-10 00:00 UTC |
| Macro · liquidity | neutral → bearish | 2026-12-08 | 12-10 00:00 UTC |
| Macro · vix (longer run) | sideways_bullish → bullish | 2026-12-08 | 12-10 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-10 11:51 UTC · confirmed after 12-09 00:00 UTC up to 12-10 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-10-structure-hold`): the market structure state, `bearish` on the 2026-12-10 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | stable |
| Korea | sideways_bullish | improving |
| US | sideways_bullish | deteriorating |
| Volatility (12-09 session) | neutral | stable |
| Bonds | neutral | stable |
| Credit (12-09 session) | neutral | stable |
| FX (12-09 session) | sideways_bearish | stable |
| Liquidity (12-09 session) | bearish | stable |
| Commodities (12-09 session) | bullish | stable |
| Inflation (12-09 session) | neutral | stable |

**Sectors/baskets** — strong: oracle infra, meme · weak: other, layer2, storage · dominance: btc_dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-09 (KST day) our fixed basket traded ₩469B, **0.92×** its average over the previous 20 trading days (₩512B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Majors (BTC·ETH·BNB) | 30.3% | 27.8% | +2.5%p |
| Layer 2 | 3.0% | 1.8% | +1.2%p |
| AI infra | 1.1% | 0.5% | +0.6%p |
| DeFi | 0.5% | 0.4% | +0.1%p |
| Layer 1 | 6.3% | 6.3% | 0.0%p |
| RWA | 0.0% | 0.0% | 0.0%p |
| Gaming | 0.1% | 0.2% | -0.1%p |
| Storage | 0.0% | 0.1% | -0.1%p |
| Meme | 0.9% | 1.4% | -0.5%p |
| Payments | 12.6% | 14.4% | -1.8%p |
| Unclassified | 45.3% | 47.2% | -1.9%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, Bithumb KRW market; daily turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-10 22:30 KST — US CPI Release
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Fed read as more hawkish than expected; volatility itself has no clear direction yet. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds sit neutral, and credit gives no warning either way; neither leans hard enough to call. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** Liquidity is draining. FX drifts sideways with a bearish tilt, unchanged. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="Sham" />
- **Nowel(Commodities):** Commodities carry real heat, bullish across most of the basket, yet inflation stays neutral and hasn't caught the warmth. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** Oracle infra and memes are running. Layer2 and storage lag, and Bitcoin still holds dominance. Under that, crypto moves sideways and leans bearish, no change in trend. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto is unchanged, Korea improving, the US deteriorating. Lovble puts a hawkish Fed up top, Sham sees liquidity on the bearish side, Nowel finds commodities running hot. The open question is whether Korea's improvement holds while the US trend weakens. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="Beom" />

---

_As of 2026-12-10 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
