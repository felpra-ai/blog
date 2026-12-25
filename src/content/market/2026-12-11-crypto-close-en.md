---
title: "2026-12-11 Crypto Market Read — Bengal"
date: 2026-12-11T21:00:37+09:00
description: "Crypto market read: sideways_bearish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-11
metrics:
  claim_id: "crypto-2026-12-11-structure-hold"
  claim_value: "bearish"
  claim_as_of: "2026-12-11"
  prev_claim_id: "crypto-2026-12-10-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-11"
  turnover_status: "ok"
  turnover_date: "2026-12-10"
  turnover_ratio_20d: 0.9
  turnover_up: "Majors (BTC·ETH·BNB) +5.4%p · Layer 1 +0.5%p"
  turnover_down: "Unclassified -5.5%p · Payments -0.2%p"
ogImage: /og/market/2026-12-11-crypto-close-en--crypto--08_defensive.jpg
altUrl: /market/2026-12-11-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-10, `crypto-2026-12-10-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-10 snapshot. Evidence: the market structure state read `bearish` as of 2026-12-11.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (short run) | neutral → sideways_bearish | 2026-12-09 | 12-11 00:00 UTC |
| Macro · commodities (short run) | sideways_bearish → bullish | 2026-12-09 | 12-11 00:00 UTC |
| Macro · energy (short run) | sideways_bearish → neutral | 2026-12-09 | 12-11 00:00 UTC |
| Macro · forex (short run) | bullish → sideways_bullish | 2026-12-09 | 12-11 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-11 11:58 UTC · confirmed after 12-10 00:00 UTC up to 12-11 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-11-structure-hold`): the market structure state, `bearish` on the 2026-12-11 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bearish | deteriorating |
| Korea | sideways_bullish | improving |
| US | sideways_bearish | stable |
| Volatility (12-10 session) | neutral | stable |
| Bonds | bullish | stable |
| Credit (12-10 session) | bearish | stable |
| FX (12-10 session) | bullish | stable |
| Liquidity (12-10 session) | neutral | stable |
| Commodities (12-10 session) | neutral | stable |
| Inflation (12-10 session) | neutral | stable |

**Sectors/baskets** — strong: Payments · weak: Oracle & infra, Storage, Other · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-10 (KST day) our fixed basket traded ₩454B, **0.90×** its average over the previous 20 trading days (₩506B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Majors (BTC·ETH·BNB) | 34.0% | 28.6% | +5.4%p |
| Layer 1 | 7.0% | 6.5% | +0.5%p |
| AI infra | 0.7% | 0.5% | +0.2%p |
| Meme | 1.4% | 1.4% | 0.0%p |
| DeFi | 0.4% | 0.4% | 0.0%p |
| Storage | 0.1% | 0.1% | 0.0%p |
| RWA | 0.0% | 0.0% | 0.0%p |
| Layer 2 | 1.8% | 1.9% | -0.1%p |
| Gaming | 0.1% | 0.2% | -0.1%p |
| Payments | 14.5% | 14.7% | -0.2%p |
| Unclassified | 40.1% | 45.6% | -5.5%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, Bithumb KRW market; daily turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Oil drops to its lowest since August on hopes the Iran war de-escalates, and volatility still has no clear direction. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Credit sits on the bearish side, and that is where the strain shows; bonds lean bullish, though the tilt says little on its own. <img class="emoji-char" src="/characters/v2/bond/face/10_suspicious.png" alt="Bsho" />
- **Sham(FX):** FX tilts bullish. Liquidity holds neutral, with nothing moving either way. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Oil's slide hasn't yet reached the wider commodity complex, which stays neutral, and inflation sits as still as a field before planting. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto drifts sideways with a bearish lean, and it's getting worse. Payments is the one bright spot, while oracle and infra plus storage drag and Bitcoin keeps the room. <img class="emoji-char" src="/characters/v2/crypto/face/08_defensive.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** Crypto is deteriorating, Korea is improving and the US is unchanged. Bsho flags credit, Lovble has oil sliding, and the open question is whether the three markets keep pulling apart. <img class="emoji-char" src="/characters/v2/orchestrator/face/08_defensive.png" alt="Beom" />

---

_As of 2026-12-11 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
