---
title: "2026-12-14 국내장 매매일지 — MapFlow 실험 장부"
date: 2026-12-14T17:00:00+09:00
description: "MapFlow 모의매매 롱 청산 501건, 승률 26.1%(비용 차감 뒤)."
category: journal
markets: [kr]
tags: [journal, mapflow]
lang: ko
draft: false
data_as_of: 2026-12-14
metrics:
  closed_trades: 501
  wins: 131
  losses: 370
  win_rate_pct: 26.1
  avg_pnl_pct: -0.394
  account: paper
  source: "FELPRA MapFlow experimental paper ledger"
  profit_factor: 0.46
  payoff_ratio: 1.31
altUrl: /journal/2026-12-14-kr-mapflow-journal-en/
altLang: en
---

> 기준: KST 2026-12-13 17:00:00 포함 ~ 2026-12-14 17:00 제외 (청산 시각 기준).
> MapFlow 실험용 모의매매만 집계합니다 — 정책 판 `mapflow-paper/0-unregistered`(검증용·미등록), 포지션 크기·한도 없음.
> 손익률은 수수료·세금(왕복 비용, 거래당 0.18%p)을 뺀 값입니다. 이전 엔진 장부와 합산하지 않습니다(옛 엔진 signal_engine_v1 · 엔진 경계 `mapflow-cutover-20261211`, 2026-12-11 17:55:53 KST). 투자 조언이 아닙니다.

<div class="ls-tabs">
<input type="radio" name="ls-tab" id="ls-tab-long" checked>
<label for="ls-tab-long">롱 거래</label>
<input type="radio" name="ls-tab" id="ls-tab-short">
<label for="ls-tab-short">숏 거래</label>
<div class="ls-panel ls-panel-long">

## 롱 청산 거래

MapFlow 모의매매 롱 청산 501건, 승률 26.1%(비용 차감 뒤).

- 이익 / 손실 / 보합: 131 / 370 / 0
- 거래당 평균 손익률(비용 차감 뒤): -0.394%
- 손익비: 1.31
- 프로핏팩터: 0.46

### 이익·손실 각 상위 5건

| 종목 | 손익률(비용 차감 뒤) | 보유 | 진입 → 청산 (KST) |
|---|---:|---:|---|
| 053800 | +16.377734% | 2.00h | 12-14 09:25 → 12-14 11:25 |
| 298380 | +14.327198% | 2.00h | 12-14 09:25 → 12-14 11:25 |
| 475830 | +9.614136% | 5.25h | 12-14 09:15 → 12-14 14:30 |
| 141080 | +8.333932% | 2.00h | 12-14 09:25 → 12-14 11:25 |
| 214430 | +5.804556% | 5.75h | 12-14 09:15 → 12-14 15:00 |
| 124500 | -10.241602% | 2.00h | 12-14 10:00 → 12-14 12:00 |
| 090710 | -5.956637% | 0.25h | 12-14 09:05 → 12-14 09:20 |
| 000240 | -5.112735% | 1.83h | 12-14 09:05 → 12-14 10:55 |
| 006650 | -4.700397% | 1.75h | 12-14 09:15 → 12-14 11:00 |
| 006800 | -4.680978% | 1.67h | 12-14 09:15 → 12-14 10:55 |

[전체 롱 청산 거래 CSV](/data/journal/2026-12-14-kr-mapflow.csv)

</div>
<div class="ls-panel ls-panel-short">

**숏 거래 — 준비 중.** 숏 장부의 공식 공개 집계가 아직 연결되지 않았습니다. 연결되면 롱과 같은 기간 · 같은 기준(마감 거래만)으로 이 자리에 자동으로 실립니다. 그 전까지는 수치나 개별 거래를 싣지 않습니다.

</div>
</div>
