---
title: "2026-12-12 미국장 매매일지 — MapFlow 실험 장부 (전환일 일부 구간)"
date: 2026-12-12T09:05:00+09:00
description: "MapFlow 모의매매 롱 청산 866건, 승률 19.2%(비용 차감 뒤)."
category: journal
markets: [us]
tags: [journal, mapflow]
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
  profit_factor: 0.25
  payoff_ratio: 1.04
updated: 2026-12-14T00:05:08+09:00
altUrl: /journal/2026-12-12-us-mapflow-journal-en/
altLang: en
---

> **2026-12-14 정정**: 처음 올린 판(2026-12-13 23:46 KST)은 손익률이 비용 차감 전 값이었습니다. 본체가 지정한 장부 뷰로 다시 계산했습니다.

> 기준: KST 2026-12-11 17:03:00 포함 ~ 2026-12-12 09:05 제외 (청산 시각 기준).
> MapFlow 실험용 모의매매만 집계합니다 — 정책 판 `mapflow-paper/0-unregistered`(검증용·미등록), 포지션 크기·한도 없음.
> 손익률은 수수료·세금(왕복 비용, 거래당 0.50%p)을 뺀 값입니다. 이전 엔진 장부와 합산하지 않습니다(옛 엔진 signal_engine_v1 · 엔진 경계 `mapflow-cutover-20261211`, 2026-12-11 17:55:53 KST). 투자 조언이 아닙니다.

> MapFlow 장부 첫 기록(2026-12-11 17:03 KST)부터 포함한 일부 구간입니다.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">롱 거래</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">숏 거래</label>
<div class="ls-panel ls-panel-long">

## 롱 청산 거래

MapFlow 모의매매 롱 청산 866건, 승률 19.2%(비용 차감 뒤).

- 이익 / 손실 / 보합: 166 / 700 / 0
- 거래당 평균 손익률(비용 차감 뒤): -0.466%
- 손익비: 1.04
- 프로핏팩터: 0.25

### 이익·손실 각 상위 5건

| 종목 | 손익률(비용 차감 뒤) | 보유 | 진입 → 청산 (KST) |
|---|---:|---:|---|
| AVGO | +3.542047% | 2.00h | 12-11 23:45 → 12-12 01:45 |
| MU | +2.933401% | 2.00h | 12-11 23:45 → 12-12 01:45 |
| LULU | +2.577081% | 2.00h | 12-11 23:45 → 12-12 01:45 |
| GDDY | +2.505832% | 2.00h | 12-12 00:15 → 12-12 02:15 |
| DAL | +2.474652% | 2.00h | 12-11 23:45 → 12-12 01:45 |
| MOS | -2.555617% | 1.50h | 12-12 01:30 → 12-12 03:00 |
| VST | -2.403692% | 0.17h | 12-11 23:45 → 12-11 23:55 |
| FLEX | -2.388376% | 0.50h | 12-12 05:00 → 12-12 05:30 |
| MOS | -2.316444% | 0.25h | 12-11 23:45 → 12-12 00:00 |
| HRL | -2.077450% | 1.83h | 12-11 23:45 → 12-12 01:35 |

[전체 롱 청산 거래 CSV](/data/journal/2026-12-12-us-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**숏 거래 — 준비 중.** 숏 장부의 공식 공개 집계가 아직 연결되지 않았습니다. 연결되면 롱과 같은 기간 · 같은 기준(마감 거래만)으로 이 자리에 자동으로 실립니다. 그 전까지는 수치나 개별 거래를 싣지 않습니다.

</div>
</div>
