---
title: "2026-12-17 Crypto Market Read — Bengal"
date: 2026-12-17T21:00:50+09:00
description: "Crypto market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [crypto]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-17
metrics:
  claim_id: "crypto-2026-12-17-structure-hold"
  claim_value: "bearish"
  claim_as_of: "2026-12-17"
  prev_claim_id: "crypto-2026-12-16-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-17"
  turnover_status: "ok"
  turnover_date: "2026-12-16"
  turnover_ratio_20d: 0.75
  turnover_up: "Unclassified +6.9%p · Gaming +0.4%p"
  turnover_down: "Payments -3.0%p · Majors (BTC·ETH·BNB) -2.3%p"
ogImage: /og/market/2026-12-17-crypto-close-en--crypto--07_confident.jpg
altUrl: /market/2026-12-17-crypto-close/
altLang: ko
---

**Yesterday's call (2026-12-16, `crypto-2026-12-16-structure-hold`): Held** — claimed the market structure state stays `bearish` after the 2026-12-16 snapshot. Evidence: the market structure state read `bearish` as of 2026-12-17.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (longer run) | neutral → extreme_bearish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · commodities (longer run) | extreme_bearish → bearish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · commodities (short run) | bullish → extreme_bullish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · energy (short run) | neutral → bearish | 2026-12-15 | 12-17 00:00 UTC |
| Macro · vix (longer run) | bullish → neutral | 2026-12-15 | 12-17 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-17 11:18 UTC · confirmed after 12-16 00:00 UTC up to 12-17 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`crypto-2026-12-17-structure-hold`): the market structure state, `bearish` on the 2026-12-17 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `bearish`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | stable |
| Korea | sideways_bullish | deteriorating |
| US | sideways_bearish | deteriorating |
| Volatility (12-16 session) | neutral | stable |
| Bonds | bearish | stable |
| Credit (12-16 session) | neutral | stable |
| FX (12-16 session) | extreme_bullish | stable |
| Liquidity (12-16 session) | neutral | stable |
| Commodities (12-16 session) | neutral | stable |
| Inflation (12-16 session) | neutral | stable |

**Sectors/baskets** — strong: Meme, Gaming & NFT, DeFi, Layer 1 · weak: Payments, Exchange tokens · dominance: Bitcoin-dominant

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-16 (KST day) our fixed basket traded ₩351B, **0.75×** its average over the previous 20 trading days (₩469B).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| Unclassified | 51.1% | 44.2% | +6.9%p |
| Gaming | 0.6% | 0.2% | +0.4%p |
| Layer 2 | 2.6% | 2.4% | +0.2%p |
| Meme | 1.5% | 1.4% | +0.1%p |
| Storage | 0.1% | 0.0% | +0.1%p |
| AI infra | 0.4% | 0.5% | -0.1%p |
| DeFi | 0.3% | 0.5% | -0.2%p |
| RWA | 0.5% | 0.8% | -0.3%p |
| Layer 1 | 5.2% | 6.8% | -1.6%p |
| Majors (BTC·ETH·BNB) | 26.8% | 29.1% | -2.3%p |
| Payments | 10.9% | 13.9% | -3.0%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, Bithumb KRW market; daily turnover; completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** A quiet tape, with the dollar easing off its 21-month peak. The VIX shows no clear direction. The confirmed headlines are the dollar's retreat ahead of central bank decisions, SocGen's view that the Fed holds the AI trade in '27, and a hedge fund founder's warning that the AI debt market is "shaky". That last one is an opinion, not a measured event. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="Lovble" />
- **Bsho(Bonds):** Bonds lean bearish, and that is where the risk sits today. Credit stays neutral and gives no sign of stress, which keeps the bond tilt from spreading further for now. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX carries an extreme bullish tilt, but the instruments in that basket point in opposite directions, so the tilt says little about the dollar on its own. Liquidity is neutral. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="Sham" />
- **Nowel(Commodities):** Commodities and inflation are both neutral, like a season between harvests with nothing yet pushing prices from the supply side. Neither shows a lean that would carry through to the real economy today. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Bengal(Crypto):** Crypto is moving sideways with a slight bullish lean, and the trend hasn't changed. Yesterday's call held, but that doesn't make today any surer. Meme, Gaming & NFT, DeFi and Layer 1 are doing the lifting. Payments and Exchange tokens are lagging, and Bitcoin still dominates. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="Bengal" />

## Cross-market & Beom's verdict
**Beom(Chair):** By trend, Crypto is unchanged while Korea and US are deteriorating. Crypto keeps its footing as the other two weaken, and the panel's own rows give no single direction to explain the split. What remains open is whether the dollar's pullback and the doubts about AI debt reach the weakening trends in the US and Korea. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

---

_As of 2026-12-17 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
