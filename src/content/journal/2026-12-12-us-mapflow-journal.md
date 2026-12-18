---
title: "2026-12-12 미국장 매매일지 — 멘쿤 (검증용 모의매매 · 첫 공개 이후 진입분)"
date: 2026-12-12T09:05:00+09:00
description: "멘쿤(미국 주식) 매매일지: 866건, 승률 19.2%, 평균 -0.47% (모의매매, 비용 차감 뒤)"
category: journal
markets: [us]
tags: [journal, review]
lang: ko
draft: false
data_as_of: 2026-12-12
metrics:
  closed_trades: 866
  wins: 166
  losses: 700
  win_rate_pct: 19.2
  avg_pnl_pct: -0.466
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  policy_version: "mapflow-paper/0-unregistered"
  public_from: "2026-12-11T18:10:27+09:00"
  profit_factor: 0.25
  payoff_ratio: 1.04
persona_source: "content_studio r1249"
updated: 2026-12-19T01:03:39+09:00
ogImage: /og/journal/2026-12-12-us-mapflow-journal--us--02_sad.jpg
altUrl: /journal/2026-12-12-us-mapflow-journal-en/
altLang: en
---

## 롱·숏 마감 비교

| 항목 | 롱 | 숏 (합성 장부) |
|---|---|---|
| 마감 건수 | 866건 | 준비 중 |
| 승률 | 19.2% | 준비 중 |
| 손익비 | 1.04 | 준비 중 |
| 프로핏팩터 | 0.25 | 준비 중 |

_롱 = 이 글의 모의매매 장부(아래 '롱 거래' 탭). 숏 = 현물로는 집행할 수 없는 합성 모의 장부입니다. 두 장부는 같은 기간 · 마감 거래만으로 따로 계산하며 더하지 않습니다._

### 종합 회고 (롱·숏 합산 아님)

- **롱**: 마감 866건 · 승률 19.2% · 손익비 1.04 · 프로핏팩터 0.25 — 1.00 보다 낮아 이 기간에는 손실 합이 이익 합보다 컸습니다.
- **숏**: 준비 중 — 공식 공개 집계가 연결되면 같은 칸으로 나란히 적습니다.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">롱 거래</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">숏 거래</label>
<div class="ls-panel ls-panel-long">

## 핵심 요약

- **롱 청산 866건**, 승률 **19.2%**, 건당 기대손익 **-0.47%** — 모두 비용 차감 뒤.
- 프로핏팩터 **0.25** · 평균이익 **+0.79%** vs 평균손실 **-0.76%** (손익비 **1.04**).
- 최고 **+3.54%** / 최저 **-2.56%** — 마감 거래 전량 집계, 손실 포함.

### 지표

| 지표 | 값 | 본전 기준 |
|---|---|---|
| 마감 거래 | 866건 (승 166 / 패 700 / 보합 0) | |
| 승률 | 19.2% | 49.1% |
| 손익비 (평균이익 ÷ 평균손실) | 1.04 | 4.22 |
| 건당 기대손익 | -0.47% | 0% |
| 프로핏팩터 | 0.25 | 1.00 |
| 평균이익 / 평균손실 | +0.79% / -0.76% | |
| 최고 / 최저 | +3.54% / -2.56% | |

*본전 기준 = 다른 지표가 그대로일 때 기대손익이 0 이 되는 값(본전 승률: 보합 제외 비율 ÷ (1 + 손익비), 본전 손익비: 손실 건수 ÷ 이익 건수). 좋고 나쁨의 등급이 아니라 기준선입니다.*

## 마감 회고

한 발 물러서서 보면, 오늘 장부는 몇 번 이겼느냐보다 얼마나 자주 졌느냐가 더 오래 남는 기록이다. 닫힌 롱 거래 가운데 이긴 것은 다섯 번에 한 번 남짓이었고, 나머지는 모두 손실로 끝났다. AVGO와 MU, LULU에서 거둔 이익은 분명 반가웠다. 평균으로 보아도 이익의 폭은 손실의 폭보다 조금 넓었다. 다만 그 차이는 작았고, 진 거래가 워낙 많았다. 결국 이익을 다 더해도 손실을 덮지 못했고, 거래 하나하나는 평균적으로 작게 잃는 쪽에 섰다. <img class="emoji-char" src="/characters/v2/us/face/02_sad.png" alt="멘쿤" />

## 다음을 위해

진 거래들은 손실 폭이 서로 거의 붙어 있었다. 보유 시간은 제각각이어서, VST는 0.17시간, FLEX는 0.5시간, MOS는 1.5시간 만에 닫혔다. 그런데도 세 종목 모두 비슷한 깊이로 내려앉았고, 그 가운데 가장 깊었던 것은 MOS의 -2.56%였다. <img class="emoji-char" src="/characters/v2/us/face/10_suspicious.png" alt="멘쿤" />

### 대표 거래 (이익 상위 5 · 손실 상위 5)

<table class="trades"><thead><tr><th>결과</th><th>종목</th><th>손익(비용 차감 뒤)</th><th>보유</th><th>진입 → 청산 (KST)</th></tr></thead><tbody><tr class="t-win"><td class="res">이익</td><td>Broadcom Inc.(AVGO)</td><td class="pnl">+3.54%</td><td>2.00h</td><td>12-11 23:45 → 12-12 01:45</td></tr><tr class="t-win"><td class="res">이익</td><td>Micron Technology, Inc.(MU)</td><td class="pnl">+2.93%</td><td>2.00h</td><td>12-11 23:45 → 12-12 01:45</td></tr><tr class="t-win"><td class="res">이익</td><td>lululemon athletica inc.(LULU)</td><td class="pnl">+2.58%</td><td>2.00h</td><td>12-11 23:45 → 12-12 01:45</td></tr><tr class="t-win"><td class="res">이익</td><td>GoDaddy Inc.(GDDY)</td><td class="pnl">+2.51%</td><td>2.00h</td><td>12-12 00:15 → 12-12 02:15</td></tr><tr class="t-win"><td class="res">이익</td><td>Delta Air Lines, Inc.(DAL)</td><td class="pnl">+2.47%</td><td>2.00h</td><td>12-11 23:45 → 12-12 01:45</td></tr><tr class="t-loss"><td class="res">손실</td><td>Mosaic Company (The)(MOS)</td><td class="pnl">-2.56%</td><td>1.50h</td><td>12-12 01:30 → 12-12 03:00</td></tr><tr class="t-loss"><td class="res">손실</td><td>Vistra Corp.(VST)</td><td class="pnl">-2.40%</td><td>0.17h</td><td>12-11 23:45 → 12-11 23:55</td></tr><tr class="t-loss"><td class="res">손실</td><td>Flex Ltd.(FLEX)</td><td class="pnl">-2.39%</td><td>0.50h</td><td>12-12 05:00 → 12-12 05:30</td></tr><tr class="t-loss"><td class="res">손실</td><td>Mosaic Company (The)(MOS)</td><td class="pnl">-2.32%</td><td>0.25h</td><td>12-11 23:45 → 12-12 00:00</td></tr><tr class="t-loss"><td class="res">손실</td><td>Hormel Foods Corporation(HRL)</td><td class="pnl">-2.08%</td><td>1.83h</td><td>12-11 23:45 → 12-12 01:35</td></tr></tbody></table>
_손익 분포 (롱 청산 866건 전량 기준, 비용 차감 뒤): 최소 -2.56% · P25 -0.91% · 중앙값 -0.63% · P75 -0.25% · 최대 +3.54%_

**전체 데이터** — 롱 청산 866건 전량: [CSV 다운로드](/data/journal/2026-12-12-us-mapflow.csv) · 또는 [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp)에서 관련 시장 정보 보기.

</div>
<div class="ls-panel ls-panel-short">

### 숏 지표

| 지표 | 값 | 본전 기준 |
|---|---|---|
| 마감 거래 | — | — |
| 승률 | — | — |
| 손익비 | — | — |
| 건당 기대손익 | — | — |
| 프로핏팩터 | — | — |
| 평균이익 / 평균손실 | — | — |
| 최고 / 최저 | — | — |

**숏 거래 — 준비 중.** 숏 장부의 공식 공개 집계가 아직 연결되지 않았습니다. 연결되면 롱과 같은 기간 · 같은 기준(마감 거래만)으로 이 자리에 자동으로 실립니다. 그 전까지는 수치나 개별 거래를 싣지 않습니다.

</div>
</div>

---

> 기준: KST 2026-12-11 17:03:00 포함 ~ 2026-12-12 09:05 제외 (청산 시각 기준).
> 검증용 모의매매 기록입니다 — 정책은 검증용·미등록이고, 포지션 크기·한도가 없습니다.
> 손익률은 수수료·세금(왕복 비용, 거래당 0.50%p)을 뺀 값입니다 — 본문·CSV·회고 모두 같은 기준. 비용 차감 전 값인 이전 장부와 합산하지 않습니다(장부 전환 2026-12-11 17:55:53 KST). 투자 조언이 아닙니다.

> 첫 공개 회차(2026-12-11 18:10:27 KST) 이후에 진입한 롱만 담았습니다. 그 전에 진입한 거래는 이 기간에 청산됐어도 넣지 않았습니다. 이전 장부 거래도 넣지 않았습니다.

> **2026-12-14 정정**: 처음 올린 판(2026-12-13 23:46 KST)은 손익률이 비용 차감 전 값이었습니다. 본체가 지정한 장부 뷰로 다시 계산했습니다.

> **2026-12-14 정정**: 첫 공개 회차(2026-12-11 18:10:27 KST) 이후 진입 기준으로 다시 확인했고 집계 숫자는 바뀌지 않았습니다. 공개 CSV 는 비용 차감 뒤 손익만 남기고 비용 차감 전 열을 뺐습니다. 제목·안내는 일반어(검증용 모의매매)로 바꾸고 마감 회고를 덧붙였습니다. 주소는 그대로입니다.

> **2026-12-19 정정**: 롱·숏 비교와 종합 회고, 탭 안 지표, 대표 거래 표와 손익 분포를 복원했습니다. 미국 종목 이름은 영문 이름으로 맞췄습니다(한글 이름 일부가 다른 회사 이름으로 잘못 붙어 있었습니다). 장부와 CSV는 바뀌지 않았습니다. 주소는 그대로입니다.
