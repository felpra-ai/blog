---
title: "2026-12-17 코인 시황 — 벵갈"
date: 2026-12-17T21:00:02+09:00
description: "코인 시황: sideways_bullish 국면 · 매크로 배경·교차시장 (FELPRA 리서치)"
category: market
markets: [crypto]
tags: [regime, close]
lang: ko
draft: false
data_as_of: 2026-12-17
metrics:
  changes_source: "get_regime_changes"
  changes_count: 5
  changes_since: "2026-12-16T00:00:00Z"
  changes_through: "2026-12-17T00:00:00Z"
  changes_checked_through: "2026-12-16"
  changes_as_of: "2026-12-17T11:18:03.618938+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-17-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-17"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-16-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-17"
  turnover_status: "ok"
  turnover_date: "2026-12-16"
  turnover_ratio_20d: 0.75
  turnover_n_fixed: 447
  turnover_up: "분류 없음 +6.9%p · 게임 +0.4%p"
  turnover_down: "결제 -3.0%p · 대형 (BTC·ETH·BNB) -2.3%p"
persona_source: "content_studio r1858 · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-17-crypto-close--crypto--07_confident.jpg
altUrl: /market/2026-12-17-crypto-close-en/
altLang: en
---

**전일 판단 (2026-12-16, `crypto-2026-12-16-structure-hold`): 적중** — 판단: 2026-12-16 스냅샷의 시장 구조 상태 = 약세 (`bearish`), 다음 스냅샷에서도 같다. 근거: get_market_context self.structure_regime.regime = 약세 (`bearish`), 스냅샷 2026-12-17.

### 어제와 달라진 점 — 확정된 상태 전환

| 대상 | 이전 → 현재 | 첫 관측 | 확정 | 과거 3일+ 유지율 |
|---|---|---|---|---|
| 매크로 · bonds (1w) | neutral → extreme_bearish | 2026-12-15 | 12-17 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · commodities (1w) | extreme_bearish → bearish | 2026-12-15 | 12-17 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · commodities (1d) | bullish → extreme_bullish | 2026-12-15 | 12-17 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · energy (1d) | neutral → bearish | 2026-12-15 | 12-17 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · vix (1w) | bullish → neutral | 2026-12-15 | 12-17 00:00 UTC | 표본 부족 (n=0) |

_새 상태가 일별 스냅샷 2번(그룹은 3번) 연속 유지돼야 확정이라 장중 움직임보다 늦게 잡힙니다. 유지율은 같은 전환이 과거에 3일 이상 이어진 비율이지 시장 방향 적중률이 아닙니다._

_출처: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-17T11:18:03.618938+00:00 · MCP 2.0.0 · 확정 시각 12-16 00:00 UTC 초과 ~ 12-17 00:00 UTC 이하 (스냅샷 2026-12-16까지)._


### 오늘의 판단 — 내일 규칙으로 채점

- **판단** (`crypto-2026-12-17-structure-hold`): 2026-12-17 일별 스냅샷의 시장 구조 상태 = 약세 (`bearish`). 다음 일별 스냅샷에서도 같은 값이다.
- **무효화 조건**: 다음 스냅샷의 `self.structure_regime.regime` 값이 `bearish` 와 다르면 무효.
- 아래 '레짐 한눈에'의 국면과는 다른 칸입니다. 그 표는 종목별 레짐을 모아 강세·약세 비율로 요약한 값이고, 여기 시장 구조 상태는 MCP 가 시장 전체에 매기는 구조 분석 값이라 둘이 다를 수 있습니다.
- MCP 기준율: 옮길 값 없음 — get_regime_changes(최근 72시간)에 이 시장(level=market)이 `bearish` 로 확정된 전환 기록이 없습니다. 블로그가 따로 만들지 않습니다.
- 모델이 쓴 판단이 아니라 MCP 응답에서 고정 규칙으로 뽑았습니다. 다음 시황 글 첫 줄에서 적중 / 무효 / 판정 불가(새 스냅샷 없음·조회 실패 — 숨기지 않음)로 채점합니다.

_출처: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### 레짐 한눈에

| 영역 | 국면 | 강세 | 약세 | 추세 |
|---|---|---|---|---|
| 코인 | sideways_bullish | 35.8% | 34.9% | stable |
| 국장 | sideways_bullish | 44.4% | 33.8% | deteriorating |
| 미장 | sideways_bearish | 15.3% | 72.1% | deteriorating |
| 변동성 (12-16 세션 기준) | neutral | 0.0% | 25.0% | stable |
| 채권 | bearish | 25.0% | 50.0% | stable |
| 신용 (12-16 세션 기준) | neutral | 0.0% | 25.0% | stable |
| 외환 (12-16 세션 기준) | extreme_bullish | 62.5% | 37.5% | stable |
| 유동성 (12-16 세션 기준) | neutral | 50.0% | 0.0% | stable |
| 원자재 (12-16 세션 기준) | neutral | 40.0% | 20.0% | stable |
| 인플레 (12-16 세션 기준) | neutral | 0.0% | 25.0% | stable |

**섹터·바스켓** — 강세: 밈, 게임·NFT, 디파이, 레이어1 · 약세: 결제, 거래소 코인 · 도미넌스: 비트코인 쏠림

### 거래대금 흐름 — 평소 대비·섹터 비중

- **거래대금 온도**: 2026-12-16 (KST 하루) 우리 고정 종목 묶음(447종목) 거래대금 3,515억원 — 직전 20거래일 평균(4,692억원)의 **0.75배**.

| 섹터 | 그날 비중 | 직전 20일 비중 | 변화 |
|---|---|---|---|
| 분류 없음 | 51.1% | 44.2% | +6.9%p |
| 게임 | 0.6% | 0.2% | +0.4%p |
| 레이어2 | 2.6% | 2.4% | +0.2%p |
| 밈 | 1.5% | 1.4% | +0.1%p |
| 스토리지 | 0.1% | 0.0% | +0.1%p |
| AI 인프라 | 0.4% | 0.5% | -0.1%p |
| 디파이 | 0.3% | 0.5% | -0.2%p |
| 실물자산(RWA) | 0.5% | 0.8% | -0.3%p |
| 레이어1 | 5.2% | 6.8% | -1.6%p |
| 대형 (BTC·ETH·BNB) | 26.8% | 29.1% | -2.3%p |
| 결제 | 10.9% | 13.9% | -3.0%p |

_거래대금은 사고판 양쪽이 같이 잡히는 손바뀜 양이라, 비중이 늘었다는 건 그 섹터에서 거래가 더 활발했다는 뜻이지 돈이 순유입됐다는 뜻이 아닙니다. 범위: FELPRA 가 데이터를 모으는 종목 중 21거래일 모두 데이터가 온전한 447종목(전체 456), 빗썸 원화 마켓, 일봉 거래대금, 완결된 거래일만(수집 구멍 난 날은 뺌). 섹터: FELPRA 종목 분류, 분류가 없는 종목은 '분류 없음'. 세 시장을 더하거나 통화를 환산하지 않습니다._

### 이번 주 주요 일정

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_공개 캘린더 출처(BLS·연준·거래소 등) — 일정 안내이지 시그널이 아닙니다._

_관측 각주: 이 시장 누적 최다 레짐 전이: sideways_bullish → sideways_bearish (134회 관측)_

## 데스크 패널
- **러블(글로벌):** 변동성은 방향을 정하지 못한 중립입니다. 확인된 헤드라인은 달러가 중앙은행 결정을 앞두고 21개월 고점에서 내려왔다는 것이고, 연준이 AI 트레이드의 열쇠를 쥐고 있다는 소시에테제네랄의 시각은 전망으로 따로 봅니다. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="러블" />
- **브숏(채권):** 채권은 약세 쪽에 무게가 실려 있습니다. 신용은 중립에 머물러 있어 위험 신호는 채권 한 줄에서만 읽힙니다. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="브숏" />
- **샤암(외환):** 외환은 극단적 강세, 유동성은 중립입니다. 브숏이 짚은 채권 약세와 같은 날 외환 쪽 비중은 강세로 기울어 있습니다. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="샤암" />
- **노웰(원자재):** 원자재와 인플레이션은 둘 다 중립입니다. 바람 없는 날의 들판처럼, 생산과 공급 쪽에서 가격을 움직일 기척은 아직 보이지 않습니다. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="노웰" />
- **벵갈(코인):** 코인은 횡보 속 강세고, 추세는 그대로예요. 어제 본 방향은 맞았어요. 밈, 게임·NFT, 디파이, 레이어1이 위로 움직였고 결제와 거래소 코인은 약해요. 다만 도미넌스는 비트코인 쪽으로 쏠려 있어요. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="벵갈" />
- **범(의장):** 코인과 국장은 횡보 속 강세, 미장은 횡보 속 약세로 갈렸습니다. 추세는 코인만 그대로이고, 국장과 미장은 악화 중입니다. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="범" />

## 교차시장과 범의 종합
**범(의장):** 세 시장은 같은 방향으로 움직이지 않았습니다. 코인과 국장은 횡보하면서도 강세 쪽에 서 있고, 미장은 약세 비중이 크게 앞섭니다.

추세를 보면 그림이 조금 달라집니다. 코인은 변화가 없지만, 강세인 국장도 미장과 함께 악화 중입니다. 국면과 추세가 엇갈리는 국장을 어떻게 읽을지가 남은 쟁점입니다. 매크로에서는 채권이 약세, 외환이 극단적 강세로 기울었고 나머지 지표는 중립입니다.

**연결된 기록**
- 직전 주간 트랙레코드: [2026-12-16](/track-record/2026-12-16-weekly-hitrate/)
- 누적 트랙레코드: [/track-record/all-time/](/track-record/all-time/)

---

_기준일: 2026-12-17 (KST) · as of 2026-12-17._

> **면책:** FELPRA 수치는 **모의 매매(paper-trading)** 리서치이며 **투자 자문이 아닙니다**. 과거 모의 성과는 미래 실현 수익을 보장하지 않습니다. (Paper-trading research, **not investment advice**.)

**FELPRA를 보는 3가지 층** — 이 글은 *종합* 입니다:
- **실시간** — [라이브 대시보드](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (시스템 화면 24/7 송출)
- **종합** — [blog.felpra.ai](https://blog.felpra.ai) (일일 시황·매매일지·트랙레코드)
- **직접 조회** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (AI가 라이브 데이터 직접 연결)
