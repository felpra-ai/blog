---
title: "2026-12-19 코인 시황 — 벵갈"
date: 2026-12-19T21:00:03+09:00
description: "코인 시황: sideways_bullish 국면 · 매크로 배경·교차시장 (FELPRA 리서치)"
category: market
markets: [crypto]
tags: [regime, close]
lang: ko
draft: false
data_as_of: 2026-12-19
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-18T00:00:00Z"
  changes_through: "2026-12-19T00:00:00Z"
  changes_checked_through: "2026-12-18"
  changes_as_of: "2026-12-19T11:03:21.435707+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-19-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-19"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-18-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-19"
  turnover_status: "ok"
  turnover_date: "2026-12-18"
  turnover_ratio_20d: 0.82
  turnover_n_fixed: 448
  turnover_up: "분류 없음 +5.7%p · 게임 +0.8%p"
  turnover_down: "대형 (BTC·ETH·BNB) -3.5%p · 결제 -2.6%p"
persona_source: "content_studio r1858 · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-19-crypto-close--crypto--07_confident.jpg
altUrl: /market/2026-12-19-crypto-close-en/
altLang: en
---

**전일 판단 (2026-12-18, `crypto-2026-12-18-structure-hold`): 적중** — 판단: 2026-12-18 스냅샷의 시장 구조 상태 = 약세 (`bearish`), 다음 스냅샷에서도 같다. 근거: get_market_context self.structure_regime.regime = 약세 (`bearish`), 스냅샷 2026-12-19.

### 어제와 달라진 점 — 확정된 상태 전환

| 대상 | 이전 → 현재 | 첫 관측 | 확정 | 과거 3일+ 유지율 |
|---|---|---|---|---|
| 매크로 · bonds (1d) | bearish → neutral | 2026-12-17 | 12-19 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · commodities (1d) | extreme_bullish → neutral | 2026-12-17 | 12-19 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · energy (1d) | bearish → neutral | 2026-12-17 | 12-19 00:00 UTC | 표본 부족 (n=0) |

_새 상태가 일별 스냅샷 2번(그룹은 3번) 연속 유지돼야 확정이라 장중 움직임보다 늦게 잡힙니다. 유지율은 같은 전환이 과거에 3일 이상 이어진 비율이지 시장 방향 적중률이 아닙니다._

_출처: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-19T11:03:21.435707+00:00 · MCP 2.0.0 · 확정 시각 12-18 00:00 UTC 초과 ~ 12-19 00:00 UTC 이하 (스냅샷 2026-12-18까지)._


### 오늘의 판단 — 내일 규칙으로 채점

- **판단** (`crypto-2026-12-19-structure-hold`): 2026-12-19 일별 스냅샷의 시장 구조 상태 = 약세 (`bearish`). 다음 일별 스냅샷에서도 같은 값이다.
- **무효화 조건**: 다음 스냅샷의 `self.structure_regime.regime` 값이 `bearish` 와 다르면 무효.
- 아래 '레짐 한눈에'의 국면과는 다른 칸입니다. 그 표는 종목별 레짐을 모아 강세·약세 비율로 요약한 값이고, 여기 시장 구조 상태는 MCP 가 시장 전체에 매기는 구조 분석 값이라 둘이 다를 수 있습니다.
- MCP 기준율: 옮길 값 없음 — get_regime_changes(최근 72시간)에 이 시장(level=market)이 `bearish` 로 확정된 전환 기록이 없습니다. 블로그가 따로 만들지 않습니다.
- 모델이 쓴 판단이 아니라 MCP 응답에서 고정 규칙으로 뽑았습니다. 다음 시황 글 첫 줄에서 적중 / 무효 / 판정 불가(새 스냅샷 없음·조회 실패 — 숨기지 않음)로 채점합니다.

_출처: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### 레짐 한눈에

| 영역 | 국면 | 강세 | 약세 | 추세 |
|---|---|---|---|---|
| 코인 | sideways_bullish | 64.6% | 15.5% | improving |
| 국장 | sideways_bullish | 41.3% | 38.4% | improving |
| 미장 | sideways_bearish | 30.7% | 54.8% | improving |
| 변동성 | extreme_bearish | 0.0% | 75.0% | stable |
| 채권 | neutral | 25.0% | 12.5% | stable |
| 신용 | neutral | 25.0% | 0.0% | stable |
| 외환 | bullish | 62.5% | 37.5% | stable |
| 유동성 | sideways_bullish | 25.0% | 50.0% | stable |
| 원자재 | neutral | 40.0% | 10.0% | stable |
| 인플레 | neutral | 25.0% | 0.0% | stable |

**섹터·바스켓** — 강세: 스토리지, 밈, 거래소 코인, 레이어2 · 약세: — · 도미넌스: 비트코인 쏠림

### 거래대금 흐름 — 평소 대비·섹터 비중

- **거래대금 온도**: 2026-12-18 (KST 하루) 우리 고정 종목 묶음(448종목) 거래대금 3,935억원 — 직전 20거래일 평균(4,800억원)의 **0.82배**.

| 섹터 | 그날 비중 | 직전 20일 비중 | 변화 |
|---|---|---|---|
| 분류 없음 | 50.6% | 44.9% | +5.7%p |
| 게임 | 1.1% | 0.3% | +0.8%p |
| 레이어1 | 7.1% | 6.7% | +0.4%p |
| 실물자산(RWA) | 1.1% | 0.8% | +0.3%p |
| 밈 | 1.5% | 1.4% | +0.1%p |
| 스토리지 | 0.1% | 0.0% | +0.1%p |
| AI 인프라 | 0.5% | 0.5% | 0.0%p |
| 디파이 | 0.5% | 0.5% | 0.0%p |
| 레이어2 | 1.1% | 2.5% | -1.4%p |
| 결제 | 10.7% | 13.3% | -2.6%p |
| 대형 (BTC·ETH·BNB) | 25.6% | 29.1% | -3.5%p |

_거래대금은 사고판 양쪽이 같이 잡히는 손바뀜 양이라, 비중이 늘었다는 건 그 섹터에서 거래가 더 활발했다는 뜻이지 돈이 순유입됐다는 뜻이 아닙니다. 범위: FELPRA 가 데이터를 모으는 종목 중 21거래일 모두 데이터가 온전한 448종목(전체 456), 빗썸 원화 마켓, 일봉 거래대금, 완결된 거래일만(수집 구멍 난 날은 뺌). 섹터: FELPRA 종목 분류, 분류가 없는 종목은 '분류 없음'. 세 시장을 더하거나 통화를 환산하지 않습니다._

### 이번 주 주요 일정

- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_공개 캘린더 출처(BLS·연준·거래소 등) — 일정 안내이지 시그널이 아닙니다._

_관측 각주: 이 시장 누적 최다 레짐 전이: sideways_bullish → sideways_bearish (136회 관측)_

## 데스크 패널
- **러블(글로벌):** 변동성은 진정 쪽입니다, VIX가 극단적 약세입니다. 확인된 뉴스로는 중국이 한국·미국·EU산 합성고무 반덤핑 관세를 5년 연장해 20일부터 시행하고, 한미가 미국산 LNG·원유 추가 구매를 추진하는 가운데 알래스카 사업은 아직 이견이 남아 있습니다. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="러블" />
- **브숏(채권):** 채권과 신용은 둘 다 중립입니다. 신용 쪽은 약세로 기운 신호가 보이지 않고, 채권도 어느 한쪽으로 쏠리지 않았습니다. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="브숏" />
- **샤암(외환):** 외환은 강세입니다. 유동성은 횡보 속 강세로 분류되지만 속은 엇갈려 있어, 방향을 하나로 말하기는 이릅니다. <img class="emoji-char" src="/characters/v2/forex/face/07_confident.png" alt="샤암" />
- **노웰(원자재):** 원자재와 인플레이션은 모두 중립에 머물러 있습니다. 원자재 쪽은 강세로 기운 종목이 약세보다 많지만, 아직 물가의 흐름을 한쪽으로 밀 만큼 무게가 실리지는 않았습니다. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="노웰" />
- **벵갈(코인):** 코인은 횡보 속 강세고 추세는 개선 중이에요. 어제 판단은 맞았고요. 스토리지, 밈, 거래소 코인, 레이어2가 강세 쪽에 섰고 약세 바스켓은 없지만, 자금은 비트코인으로 쏠려 있어요. 샤암 쪽 외환 강세와 같은 날 나란히 놓고 보고 있어요. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="벵갈" />

## 교차시장과 범의 종합
**범(의장):** 코인, 국장, 미장 모두 추세가 개선 중입니다. 국면은 코인과 국장이 횡보 속 강세, 미장은 횡보 속 약세입니다. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="범" />

남은 쟁점은 두 가지입니다. 하나는 러블이 본 변동성 진정과 벵갈이 본 코인의 횡보 속 강세를 같은 날 어떻게 함께 읽을지입니다. 다른 하나는 러블의 변동성 진정과, 겉은 강세지만 속은 엇갈린 샤암의 유동성을 어떻게 나란히 읽을지입니다.

---

_기준일: 2026-12-19 (KST) · as of 2026-12-19._

> **면책:** FELPRA 수치는 **모의 매매(paper-trading)** 리서치이며 **투자 자문이 아닙니다**. 과거 모의 성과는 미래 실현 수익을 보장하지 않습니다. (Paper-trading research, **not investment advice**.)

**FELPRA를 보는 3가지 층** — 이 글은 *종합* 입니다:
- **실시간** — [라이브 대시보드](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (시스템 화면 24/7 송출)
- **종합** — [blog.felpra.ai](https://blog.felpra.ai) (일일 시황·매매일지)
- **직접 조회** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (AI가 라이브 데이터 직접 연결)
