---
title: "2026-12-11 코인 매매일지 — MapFlow 실험 장부 (전환일 일부 구간)"
date: 2026-12-11T21:00:00+09:00
description: "MapFlow 모의매매 롱 청산 106건, 승률 53.8%(비용 차감 뒤)."
category: journal
markets: [crypto]
tags: [journal, mapflow]
lang: ko
draft: false
data_as_of: 2026-12-11
metrics:
  closed_trades: 106
  wins: 57
  losses: 49
  win_rate_pct: 53.8
  avg_pnl_pct: 1.534
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  profit_factor: 2.72
  payoff_ratio: 2.34
updated: 2026-12-14T00:05:08+09:00
altUrl: /journal/2026-12-11-crypto-mapflow-journal-en/
altLang: en
---

> **2026-12-14 정정**: 처음 올린 판(2026-12-13 23:46 KST)은 손익률이 비용 차감 전 값이었고, 청산 거래도 18건만 담겼습니다. 본체가 지정한 장부 뷰로 다시 계산했습니다.

> 기준: KST 2026-12-11 15:43:00 포함 ~ 2026-12-11 21:00 제외 (청산 시각 기준).
> MapFlow 실험용 모의매매만 집계합니다 — 정책 판 `mapflow-paper/0-unregistered`(검증용·미등록), 포지션 크기·한도 없음.
> 손익률은 수수료·세금(왕복 비용, 거래당 0.08%p)을 뺀 값입니다. 이전 엔진 장부와 합산하지 않습니다(옛 엔진 signal_engine_v1 · 엔진 경계 `mapflow-cutover-20261211`, 2026-12-11 17:55:53 KST). 투자 조언이 아닙니다.

> MapFlow 장부 첫 기록(2026-12-11 15:43 KST)부터 포함한 일부 구간입니다.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">롱 거래</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">숏 거래</label>
<div class="ls-panel ls-panel-long">

## 롱 청산 거래

MapFlow 모의매매 롱 청산 106건, 승률 53.8%(비용 차감 뒤).

- 이익 / 손실 / 보합: 57 / 49 / 0
- 거래당 평균 손익률(비용 차감 뒤): +1.534%
- 손익비: 2.34
- 프로핏팩터: 2.72

### 이익·손실 각 상위 5건

| 종목 | 손익률(비용 차감 뒤) | 보유 | 진입 → 청산 (KST) |
|---|---:|---:|---|
| AT | +72.892973% | 2.00h | 12-11 16:00 → 12-11 18:00 |
| BARD | +41.423310% | 2.00h | 12-11 17:45 → 12-11 19:45 |
| BABY | +12.948484% | 2.00h | 12-11 16:00 → 12-11 18:00 |
| ROBO | +12.122008% | 2.00h | 12-11 18:00 → 12-11 20:00 |
| BTW | +9.021869% | 2.00h | 12-11 16:15 → 12-11 18:15 |
| EDEN | -7.512432% | 0.50h | 12-11 20:00 → 12-11 20:30 |
| BLUE | -6.509752% | 1.00h | 12-11 16:00 → 12-11 17:00 |
| HEMI | -5.980709% | 0.25h | 12-11 16:00 → 12-11 16:15 |
| EDEN | -4.809730% | 2.00h | 12-11 16:45 → 12-11 18:45 |
| AIA | -4.613811% | 2.25h | 12-11 16:00 → 12-11 18:15 |

[전체 롱 청산 거래 CSV](/data/journal/2026-12-11-crypto-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**숏 거래 — 준비 중.** 숏 장부의 공식 공개 집계가 아직 연결되지 않았습니다. 연결되면 롱과 같은 기간 · 같은 기준(마감 거래만)으로 이 자리에 자동으로 실립니다. 그 전까지는 수치나 개별 거래를 싣지 않습니다.

</div>
</div>
