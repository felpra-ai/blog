---
title: "2026-12-11 US Volume Surge — Maine"
date: 2026-12-13T09:01:33+09:00
description: "US stocks on unusually high volume this week — 32 names (attention screen, not advice)"
category: spotlight
markets: [us]
tags: [spotlight, volume, screener, weekly]
lang: en
draft: false
data_as_of: 2026-12-11
metrics:
  universe: 446
  qualified: 32
  account: paper
  source: "market candles (public)"
  regime_source: "get_symbol_context"
  mcp_version: "2.0.0"
  turnover5_status: "ok"
  turnover5_from: "2026-12-07"
  turnover5_to: "2026-12-11"
  turnover5_ratio_20d: 0.86
  turnover5_up: "Financial Services +1.3%p · Consumer Cyclical +1.2%p"
  turnover5_down: "Technology -3.6%p · Healthcare -0.2%p"
  turnover5_surge_share: 4.7
  turnover5_surge_base: 3.0
ogImage: /og/spotlight/2026-12-13-us-volume-en--us--09_excited.jpg
altUrl: /spotlight/2026-12-13-us-volume/
altLang: ko
---

## What this is

- A weekly **volume-surge screen**: traded names whose recent trading volume ran well above their own prior average (data as of 2026-12-11).
- Screened **446** names; **32** qualified — the top ones are tabled below.
- **Returning names**: Principal Financial Group Inc(PFG) (14w ago, since -24.4%), Huntington Bancshares Incorpora(HBAN) (20w ago, since -27.4%), Broadcom Inc.(AVGO) (14w ago, since -1.8%), Diamondback Energy, Inc.(FANG) (12w ago, since -13.7%) — flagged vs prior appearances ("since %" = this close vs the close at the last appearance, computed by the blog from its own closing prices — not an MCP value).
- How the screen works and how to read it: [methodology › volume surge](/en/methodology/#spotlight). Observational, **not investment advice**.

### Market-wide turnover — last 5 trading days

- **Turnover temperature**: over the 5 trading days 2026-12-07 – 2026-12-11, our fixed basket of 426 symbols averaged $199.5B a day — **0.86×** its daily average over the previous 20 trading days ($231.0B).
- **Share taken by this week's surge names**: the 12 names from the table below that are in the basket took **4.7%** of its turnover over those 5 days (vs. 3.0% over the previous 20). They were picked for rising volume, so a bigger share is expected — the point is the size: how much of the market's trading they were.

| Sector | Last-5-day share | Prior-20-day share | Change |
|---|---|---|---|
| Financial Services | 8.3% | 7.0% | +1.3%p |
| Consumer Cyclical | 10.9% | 9.7% | +1.2%p |
| Communication Services | 9.5% | 8.4% | +1.1%p |
| Energy | 1.9% | 1.6% | +0.3%p |
| Utilities | 2.1% | 1.9% | +0.2%p |
| Real Estate | 1.2% | 1.1% | +0.1%p |
| Basic Materials | 1.3% | 1.3% | 0.0%p |
| Industrials | 6.8% | 6.9% | -0.1%p |
| Healthcare | 6.4% | 6.6% | -0.2%p |
| Consumer Defensive | 2.9% | 3.1% | -0.2%p |
| Technology | 48.7% | 52.3% | -3.6%p |

_Turnover counts both sides of every trade, so a bigger share means trading got busier there — not that money flowed in on a net basis. Basket: symbols FELPRA paper-trades with complete data on all 25 days (426 of 446), US exchanges; regular-session turnover summed from 30-minute bars (after-hours and block trades excluded); completed days only, days with collection gaps skipped. Sectors: FELPRA symbol classification; symbols without one are 'Unclassified'. Markets are not added together or converted between currencies._

## What drew volume

Thirty-two of the 446 names screened traded well above their recent averages this week, and the heaviest of that activity sat in two places: financials and technology. Within each group the prices went separate ways. The surge names together took 4.7% of basket turnover, up from 3.0% before, even as the basket as a whole traded more quietly than its prior month.

## Reading the tape

The financials are where the week turns serious. Principal Financial Group and Huntington Bancshares each traded at more than twice their usual volume, and both lost a large part of their value over the window, Principal down 18.5% and Huntington down 15.3%. PNC and KKR were on the list too, also lower. Financial Services gained share of market turnover, but in these names the heavier trading came with falling prices, not rising ones.

Technology split down the middle. Adobe led the whole screen at 3.1 times its normal volume and gave back a high single-digit share of its price. Broadcom, a company of an entirely different size, drew heavy trading of its own and rose by roughly the amount Adobe fell. Technology's share of market turnover dropped the most of any sector, so these two names stood apart from a group that was otherwise trading less. Industrials divided the same way, with Transdigm up and Southwest Airlines down on similarly elevated volume, a reminder that a strong week for one company in a sector says little about its neighbours. <img class="emoji-char" src="/characters/v2/us/face/09_excited.png" alt="Maine" />

### Top names by volume surge

_Ranked by volume vs prior average. 32 names qualified of 446 screened — data as of 2026-12-11._

<table class="trades"><thead><tr><th>#</th><th>Name</th><th>Volume</th><th>Move</th><th>Mkt cap</th><th>PER</th><th>PBR</th><th>ROE</th><th>Sector</th><th>FELPRA regime</th></tr></thead><tbody><tr class="t-loss"><td>1</td><td>Adobe Inc.(ADBE)</td><td class="pnl">3.1×</td><td class="pnl">-8.2%</td><td>$81B</td><td>11.4</td><td>6.6</td><td>61.3%</td><td>Technology</td><td>sideways, leaning bearish (<code>sideways_bearish</code>)</td></tr><tr class="t-win"><td>2</td><td>Transdigm Group Incorporated(TDG)</td><td class="pnl">2.6×</td><td class="pnl">+8.4%</td><td>$70B</td><td>36.2</td><td>—</td><td>—</td><td>Industrials</td><td>sideways, leaning bullish (<code>sideways_bullish</code>)</td></tr><tr class="t-loss"><td>3</td><td>Principal Financial Group Inc(PFG)</td><td class="pnl">2.3×</td><td class="pnl">-18.5%</td><td>$19B</td><td>10.0</td><td>1.6</td><td>16.1%</td><td>Financial Services</td><td>extreme bearish (<code>extreme_bearish</code>)</td></tr><tr class="t-loss"><td>4</td><td>Southwest Airlines Company(LUV)</td><td class="pnl">2.3×</td><td class="pnl">-6.0%</td><td>$21B</td><td>21.3</td><td>2.9</td><td>13.9%</td><td>Industrials</td><td>extreme bearish (<code>extreme_bearish</code>)</td></tr><tr class="t-loss"><td>5</td><td>Huntington Bancshares Incorpora(HBAN)</td><td class="pnl">2.3×</td><td class="pnl">-15.3%</td><td>$25B</td><td>10.4</td><td>0.9</td><td>9.2%</td><td>Financial Services</td><td>bearish (<code>bearish</code>)</td></tr><tr class="t-win"><td>6</td><td>Broadcom Inc.(AVGO)</td><td class="pnl">2.2×</td><td class="pnl">+8.3%</td><td>$1.67T</td><td>37.7</td><td>14.9</td><td>46.9%</td><td>Technology</td><td>neutral (<code>neutral</code>)</td></tr><tr class="t-loss"><td>7</td><td>Diamondback Energy, Inc.(FANG)</td><td class="pnl">2.2×</td><td class="pnl">-7.1%</td><td>$47B</td><td>22.7</td><td>1.2</td><td>4.9%</td><td>Energy</td><td>sideways, leaning bullish (<code>sideways_bullish</code>)</td></tr><tr class="t-loss"><td>8</td><td>lululemon athletica inc.(LULU)</td><td class="pnl">2.0×</td><td class="pnl">-5.3%</td><td>$10B</td><td>8.5</td><td>2.2</td><td>28.3%</td><td>Consumer Cyclical</td><td>bearish (<code>bearish</code>)</td></tr><tr class="t-win"><td>9</td><td>Skydance Corporation(SKYD)</td><td class="pnl">1.9×</td><td class="pnl">+7.7%</td><td>$36B</td><td>—</td><td>0.7</td><td>-1.7%</td><td>Communication Services</td><td>sideways, leaning bullish (<code>sideways_bullish</code>)</td></tr><tr class="t-loss"><td>10</td><td>PNC Financial Services Group, I(PNC)</td><td class="pnl">1.9×</td><td class="pnl">-10.3%</td><td>$78B</td><td>11.0</td><td>1.4</td><td>13.1%</td><td>Financial Services</td><td>bearish (<code>bearish</code>)</td></tr><tr class="t-loss"><td>11</td><td>KKR & Co. Inc.(KKR)</td><td class="pnl">1.8×</td><td class="pnl">-6.6%</td><td>$83B</td><td>26.4</td><td>2.9</td><td>6.3%</td><td>Financial Services</td><td>sideways, leaning bearish (<code>sideways_bearish</code>)</td></tr><tr class="t-win"><td>12</td><td>Synopsys, Inc.(SNPS)</td><td class="pnl">1.8×</td><td class="pnl">+1.9%</td><td>$83B</td><td>105.8</td><td>2.7</td><td>2.7%</td><td>Technology</td><td>neutral (<code>neutral</code>)</td></tr></tbody></table>

_FELPRA regime: get_symbol_context(market_id=us_stock, view=compact) → self.signal.combined.regime_label · bars as of 2026-12-10T21:00:00Z · MCP 2.0.0. The label is a 7-stage position of a composite indicator score within the symbol's own recent bars — a relative position, not an up/down call. Signal scores are not published here._

**Related**
- All-time track record: [/track-record/all-time/](/track-record/all-time/)

---

_As of 2026-12-11 (KST)._

> **Disclaimer:** FELPRA figures are **paper-trading** research, **not investment advice**. Past simulated performance does not predict future real-money results.

**Three ways to see FELPRA** — this post is the *synthesis* layer:
- **Live** — [dashboard stream](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (the system's screen, 24/7)
- **Synthesis** — [blog.felpra.ai](https://blog.felpra.ai) (daily reads · journals · track record)
- **Query** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (connect an AI to live data)
