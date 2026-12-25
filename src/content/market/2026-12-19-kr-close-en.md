---
title: "2026-12-19 Korea Market Read — Kosho"
date: 2026-12-19T17:01:56+09:00
description: "Korea market read: sideways_bullish regime · macro backdrop & cross-market (FELPRA research)"
category: market
markets: [kr]
tags: [regime, close]
lang: en
draft: false
data_as_of: 2026-12-19
metrics:
  claim_id: "kr-2026-12-19-structure-hold"
  claim_value: "neutral"
  claim_as_of: "2026-12-18"
  prev_claim_id: "kr-2026-12-18-structure-hold"
  prev_claim_verdict: "undecidable"
  prev_claim_reason: "no_new_snapshot"
  prev_claim_now_value: "neutral"
  prev_claim_now_as_of: "2026-12-18"
  turnover_status: "ok"
  turnover_date: "2026-12-18"
  turnover_ratio_20d: 0.99
  turnover_up: "industrials +2.3%p · bio-health +0.6%p"
  turnover_down: "semiconductors -2.1%p · Unclassified -1.0%p"
ogImage: /og/market/2026-12-19-kr-close-en--kr--07_confident.jpg
altUrl: /market/2026-12-19-kr-close/
altLang: ko
---

**Yesterday's call (2026-12-18, `kr-2026-12-18-structure-hold`): Undecidable** — claimed the market structure state stays `neutral` after the 2026-12-18 snapshot. Evidence: no new daily snapshot yet; the market structure state read `neutral` as of 2026-12-18.

### What changed since yesterday — confirmed state changes

| Target | Previous → current | First seen | Confirmed |
|---|---|---|---|
| Macro · bonds (short run) | bearish → neutral | 2026-12-17 | 12-19 00:00 UTC |
| Macro · commodities (short run) | extreme_bullish → neutral | 2026-12-17 | 12-19 00:00 UTC |
| Macro · energy (short run) | bearish → neutral | 2026-12-17 | 12-19 00:00 UTC |
| Group · nuclear_energy | neutral → bearish | 2026-12-16 | 12-19 00:00 UTC |

_A new state counts as confirmed only after it has held for a while, so this lags intraday moves by design._

_Source: FELPRA MCP · as of 2026-12-19 07:13 UTC · confirmed after 12-18 00:00 UTC up to 12-19 00:00 UTC._

### Today's call — checked by rule tomorrow

- **Call** (`kr-2026-12-19-structure-hold`): the market structure state, `neutral` on the 2026-12-18 daily snapshot, stays the same on the next daily snapshot.
- **Invalidated if**: the next snapshot's market structure state is anything other than `neutral`.
- This is a different field from the regime in "Regime at a glance" below. That table sums up per-symbol regimes; the market structure state here is the MCP's structure reading for the market as a whole, so the two can differ.
- Picked by a fixed rule from the MCP response, not written by the model. Graded on the first line of the next market read: held / invalidated / undecidable (no new snapshot or lookup failed — shown as is).

### Regime at a glance

| Area | Regime | Trend |
|---|---|---|
| Crypto | sideways_bullish | stable |
| Korea | sideways_bullish | improving |
| US | sideways_bearish | improving |
| Volatility | extreme_bearish | stable |
| Bonds | neutral | stable |
| Credit | neutral | stable |
| FX | bullish | stable |
| Liquidity | sideways_bullish | stable |
| Commodities | neutral | stable |
| Inflation | neutral | stable |

**Sectors/baskets** — strong: industrials, bio-health, semiconductors, chemicals · weak: consumer, IT-media, utilities

### Turnover flow — vs. usual, sector shares

- **Turnover temperature**: on 2026-12-18 our fixed basket traded ₩16.63T, **0.99×** its average over the previous 20 trading days (₩16.83T).

| Sector | Share that day | Prior-20-day share | Change |
|---|---|---|---|
| industrials | 17.0% | 14.7% | +2.3%p |
| bio-health | 3.0% | 2.4% | +0.6%p |
| IT-media | 5.1% | 4.6% | +0.5%p |
| consumer | 2.2% | 1.7% | +0.5%p |
| utilities | 0.7% | 0.5% | +0.2%p |
| materials | 0.8% | 0.9% | -0.1%p |
| financials | 9.9% | 10.4% | -0.5%p |
| chemicals | 2.3% | 2.8% | -0.5%p |
| Unclassified | 12.5% | 13.5% | -1.0%p |
| semiconductors | 46.5% | 48.6% | -2.1%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: a fixed set of symbols with complete data on all 21 days, KRX; regular-session turnover (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

### This week's calendar

- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_Public calendar sources (BLS, Fed, exchanges via yfinance) — schedule, not a signal._

## Desk panel
- **Lovble(Global):** Volatility is calming today. That holds against two high-priority headlines: the ECB lifted rates to 2.75% and left a March increase open if inflation worries build, and oil slipped even as tanker attacks in the Middle East put a risk premium back into the price. The rate decision is settled, but a March hike remains only a signal. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="Lovble" />
- **Bsho(Bonds):** Neither bonds nor credit shows a warning sign. Both are classed neutral, credit with a slight bullish tilt and nothing on its bearish side, and bonds mixing instruments that run in opposite directions, so I read that tilt as a tilt and no more. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="Bsho" />
- **Sham(FX):** FX leans bullish. Liquidity is classed sideways, leaning bullish, but more of its items point down than up, so it is mixed underneath, and I would rather hold off than call a direction there. <img class="emoji-char" src="/characters/v2/forex/face/07_confident.png" alt="Sham" />
- **Nowel(Commodities):** Commodities sit at neutral, with inflation alongside them. Oil eased while the tanker news added back some premium, but the commodity board as a whole has not tipped either way. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="Nowel" />
- **Kosho(KR):** Korea is sideways, leaning bullish, and its trend is improving. The firmer groups are industrials, bio-health, semiconductors and chemicals. Consumer, IT-media and utilities trail, and the data on its own does not say which way that split will settle. <img class="emoji-char" src="/characters/v2/kr/face/07_confident.png" alt="Kosho" />

## Cross-market & Beom's verdict
**Beom(Chair):** By regime, Crypto and Korea are sideways, leaning bullish, and the US is sideways, leaning bearish. By trend, Crypto is unchanged while Korea and the US are improving. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="Beom" />

Two open points remain. Lovble reads volatility at an extreme bearish setting, meaning it is calming, while Kosho has Korea only sideways with a bullish lean. Calm on one screen and a hesitant lean on the other are both in today's data. Sham's liquidity also carries a bullish lean in its classification while most of its items sit on the bearish side. Does that mixed reading belong next to Lovble's calm volatility, or apart from it? The desk leaves both questions open.

---

_As of 2026-12-19 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (the daily briefing)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
