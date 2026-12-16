---
title: "2026-12-16 코인 시황 — 벵갈"
date: 2026-12-16T21:00:01+09:00
description: "코인 시황: sideways_bearish 국면 · 매크로 배경·교차시장 (FELPRA 리서치)"
category: market
markets: [crypto]
tags: [regime, close]
lang: ko
draft: false
data_as_of: 2026-12-16
metrics:
  changes_source: "get_regime_changes"
  changes_count: 2
  changes_since: "2026-12-15T00:00:00Z"
  changes_through: "2026-12-16T00:00:00Z"
  changes_checked_through: "2026-12-15"
  changes_as_of: "2026-12-16T11:39:16.846697+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-16-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-16"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-15-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-16"
  turnover_status: "ok"
  turnover_date: "2026-12-15"
  turnover_ratio_20d: 1.02
  turnover_n_fixed: 445
  turnover_up: "분류 없음 +5.1%p · 레이어2 +0.6%p"
  turnover_down: "결제 -3.3%p · 대형 (BTC·ETH·BNB) -1.1%p"
persona_source: "content_studio r1858 · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-16-crypto-close--crypto--10_suspicious.jpg
altUrl: /market/2026-12-16-crypto-close-en/
altLang: en
---

**전일 판단 (2026-12-15, `crypto-2026-12-15-structure-hold`): 적중** — 판단: 2026-12-15 스냅샷의 시장 구조 상태 = 약세 (`bearish`), 다음 스냅샷에서도 같다. 근거: get_market_context self.structure_regime.regime = 약세 (`bearish`), 스냅샷 2026-12-16.

### 어제와 달라진 점 — 확정된 상태 전환

| 대상 | 이전 → 현재 | 첫 관측 | 확정 | 과거 3일+ 유지율 |
|---|---|---|---|---|
| 매크로 · inflation (1d) | neutral → sideways_bearish | 2026-12-14 | 12-16 00:00 UTC | 표본 부족 (n=1) |
| 매크로 · inflation | neutral → bearish | 2026-12-14 | 12-16 00:00 UTC | 표본 부족 (n=1) |

_새 상태가 일별 스냅샷 2번(그룹은 3번) 연속 유지돼야 확정이라 장중 움직임보다 늦게 잡힙니다. 유지율은 같은 전환이 과거에 3일 이상 이어진 비율이지 시장 방향 적중률이 아닙니다._

_출처: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-16T11:39:16.846697+00:00 · MCP 2.0.0 · 확정 시각 12-15 00:00 UTC 초과 ~ 12-16 00:00 UTC 이하 (스냅샷 2026-12-15까지)._


### 오늘의 판단 — 내일 규칙으로 채점

- **판단** (`crypto-2026-12-16-structure-hold`): 2026-12-16 일별 스냅샷의 시장 구조 상태 = 약세 (`bearish`). 다음 일별 스냅샷에서도 같은 값이다.
- **무효화 조건**: 다음 스냅샷의 `self.structure_regime.regime` 값이 `bearish` 와 다르면 무효.
- 아래 '레짐 한눈에'의 국면과는 다른 칸입니다. 그 표는 종목별 레짐을 모아 강세·약세 비율로 요약한 값이고, 여기 시장 구조 상태는 MCP 가 시장 전체에 매기는 구조 분석 값이라 둘이 다를 수 있습니다.
- MCP 기준율: 옮길 값 없음 — get_regime_changes(최근 72시간)에 이 시장(level=market)이 `bearish` 로 확정된 전환 기록이 없습니다. 블로그가 따로 만들지 않습니다.
- 모델이 쓴 판단이 아니라 MCP 응답에서 고정 규칙으로 뽑았습니다. 다음 시황 글 첫 줄에서 적중 / 무효 / 판정 불가(새 스냅샷 없음·조회 실패 — 숨기지 않음)로 채점합니다.

_출처: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### 레짐 한눈에

| 영역 | 국면 | 강세 | 약세 | 추세 |
|---|---|---|---|---|
| 코인 | sideways_bearish | 28.0% | 47.1% | stable |
| 국장 | sideways_bullish | 47.0% | 33.5% | stable |
| 미장 | sideways_bearish | 11.6% | 79.1% | stable |
| 변동성 (12-15 세션 기준) | neutral | 0.0% | 25.0% | stable |
| 채권 | bullish | 37.5% | 50.0% | stable |
| 신용 (12-15 세션 기준) | neutral | 25.0% | 25.0% | stable |
| 외환 (12-15 세션 기준) | bearish | 50.0% | 50.0% | stable |
| 유동성 (12-15 세션 기준) | neutral | 50.0% | 0.0% | stable |
| 원자재 (12-15 세션 기준) | extreme_bullish | 60.0% | 20.0% | stable |
| 인플레 (12-15 세션 기준) | sideways_bearish | 25.0% | 50.0% | stable |

**섹터·바스켓** — 강세: 밈 · 약세: 기타, 거래소 코인, 레이어1 · 도미넌스: 비트코인 쏠림

### 거래대금 흐름 — 평소 대비·섹터 비중

- **거래대금 온도**: 2026-12-15 (KST 하루) 우리 고정 종목 묶음(445종목) 거래대금 4,729억원 — 직전 20거래일 평균(4,646억원)의 **1.02배**.

| 섹터 | 그날 비중 | 직전 20일 비중 | 변화 |
|---|---|---|---|
| 분류 없음 | 50.3% | 45.2% | +5.1%p |
| 레이어2 | 2.9% | 2.3% | +0.6%p |
| 디파이 | 0.6% | 0.5% | +0.1%p |
| 게임 | 0.2% | 0.2% | 0.0%p |
| 스토리지 | 0.0% | 0.0% | 0.0%p |
| 실물자산(RWA) | 0.7% | 0.8% | -0.1%p |
| AI 인프라 | 0.5% | 0.6% | -0.1%p |
| 밈 | 0.6% | 0.9% | -0.3%p |
| 레이어1 | 5.9% | 6.7% | -0.8%p |
| 대형 (BTC·ETH·BNB) | 27.7% | 28.8% | -1.1%p |
| 결제 | 10.7% | 14.0% | -3.3%p |

_거래대금은 사고판 양쪽이 같이 잡히는 손바뀜 양이라, 비중이 늘었다는 건 그 섹터에서 거래가 더 활발했다는 뜻이지 돈이 순유입됐다는 뜻이 아닙니다. 범위: FELPRA 가 데이터를 모으는 종목 중 21거래일 모두 데이터가 온전한 445종목(전체 453), 빗썸 원화 마켓, 일봉 거래대금, 완결된 거래일만(수집 구멍 난 날은 뺌). 섹터: FELPRA 종목 분류, 분류가 없는 종목은 '분류 없음'. 세 시장을 더하거나 통화를 환산하지 않습니다._

### 이번 주 주요 일정

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision

_공개 캘린더 출처(BLS·연준·거래소 등) — 일정 안내이지 시그널이 아닙니다._

_관측 각주: 이 시장 누적 최다 레짐 전이: sideways_bullish → sideways_bearish (134회 관측)_

## 데스크 패널
- **러블(글로벌):** 변동성은 방향이 뚜렷하지 않은 중립입니다. 확인된 헤드라인은 두 가지로, 유럽의 12월 LNG 수입이 사상 최대로 전망되고 가스 가격 하락에 인플레이션이 11월 2.4%로 급감했다는 소식입니다. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="러블" />
- **브숏(채권):** 채권은 강세로 분류되지만 속은 엇갈립니다. 약세 쪽 비중이 더 크다는 점을 먼저 짚어 두며, 신용은 중립에 머물러 있습니다. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="브숏" />
- **샤암(외환):** 외환은 약세, 유동성은 중립입니다. 브숏이 말한 채권 강세와 같은 날 달러 쪽은 약세에 놓여 있고, 유동성은 어느 쪽으로도 기울지 않았습니다. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="샤암" />
- **노웰(원자재):** 원자재는 극단적 강세인데 인플레는 횡보 속 약세에 머뭅니다. 채권 강세 옆에 원자재가 뜨겁게 서 있지만, 물가 쪽은 아직 그 온기가 번지지 않은 늦가을 같은 모습입니다. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="노웰" />
- **벵갈(코인):** 코인은 횡보 속 약세고 추세 변화는 없어요. 어제 본 방향은 맞았는데, 오늘은 밈만 강세이고 레이어1과 거래소 코인은 약세예요. 비트코인 쏠림이 계속돼서 알트 쪽은 힘이 빠져 있어요. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="벵갈" />

## 교차시장과 범의 종합
**범(의장):** 국장은 횡보 속 강세, 코인과 미장은 횡보 속 약세입니다. 세 시장 모두 추세 변화는 없습니다. 남은 쟁점은 원자재 극단적 강세와 약한 인플레가 갈라져 있다는 점입니다. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="범" />

**연결된 기록**
- 직전 주간 트랙레코드: [2026-12-16](/track-record/2026-12-16-weekly-hitrate/)
- 누적 트랙레코드: [/track-record/all-time/](/track-record/all-time/)

---

_기준일: 2026-12-16 (KST) · as of 2026-12-16._

> **면책:** FELPRA 수치는 **모의 매매(paper-trading)** 리서치이며 **투자 자문이 아닙니다**. 과거 모의 성과는 미래 실현 수익을 보장하지 않습니다. (Paper-trading research, **not investment advice**.)

**FELPRA를 보는 3가지 층** — 이 글은 *종합* 입니다:
- **실시간** — [라이브 대시보드](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (시스템 화면 24/7 송출)
- **종합** — [blog.felpra.ai](https://blog.felpra.ai) (일일 시황·매매일지·트랙레코드)
- **직접 조회** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (AI가 라이브 데이터 직접 연결)
