---
title: "2026-12-15 코인 시황 — 벵갈"
date: 2026-12-15T21:00:01+09:00
description: "코인 시황: sideways_bearish 국면 · 매크로 배경·교차시장 (FELPRA 리서치)"
category: market
markets: [crypto]
tags: [regime, close]
lang: ko
draft: false
data_as_of: 2026-12-15
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-14T00:00:00Z"
  changes_through: "2026-12-15T00:00:00Z"
  changes_checked_through: "2026-12-14"
  changes_as_of: "2026-12-15T11:29:18.321621+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-15-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-15"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-14-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-15"
  turnover_status: "ok"
  turnover_date: "2026-12-14"
  turnover_ratio_20d: 0.63
  turnover_n_fixed: 446
  turnover_up: "분류 없음 +15.5%p · 디파이 +0.4%p"
  turnover_down: "대형 (BTC·ETH·BNB) -7.2%p · 결제 -4.9%p"
persona_source: "content_studio r1249"
ogImage: /og/market/2026-12-15-crypto-close--crypto--08_defensive.jpg
altUrl: /market/2026-12-15-crypto-close-en/
altLang: en
---

**전일 판단 (2026-12-14, `crypto-2026-12-14-structure-hold`): 적중** — 판단: 2026-12-14 스냅샷의 시장 구조 상태 = 약세 (`bearish`), 다음 스냅샷에서도 같다. 근거: get_market_context self.structure_regime.regime = 약세 (`bearish`), 스냅샷 2026-12-15.

### 어제와 달라진 점 — 확정된 상태 전환

| 대상 | 이전 → 현재 | 첫 관측 | 확정 | 과거 3일+ 유지율 |
|---|---|---|---|---|
| 매크로 · bonds (1d) | sideways_bearish → bearish | 2026-12-11 | 12-15 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · forex (1d) | sideways_bullish → bullish | 2026-12-11 | 12-15 00:00 UTC | 표본 부족 (n=1) |
| 매크로 · liquidity | bearish → neutral | 2026-12-11 | 12-15 00:00 UTC | 표본 부족 (n=0) |

_새 상태가 일별 스냅샷 2번(그룹은 3번) 연속 유지돼야 확정이라 장중 움직임보다 늦게 잡힙니다. 유지율은 같은 전환이 과거에 3일 이상 이어진 비율이지 시장 방향 적중률이 아닙니다._

_출처: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-15T11:29:18.321621+00:00 · MCP 2.0.0 · 확정 시각 12-14 00:00 UTC 초과 ~ 12-15 00:00 UTC 이하 (스냅샷 2026-12-14까지)._


### 오늘의 판단 — 내일 규칙으로 채점

- **판단** (`crypto-2026-12-15-structure-hold`): 2026-12-15 일별 스냅샷의 시장 구조 상태 = 약세 (`bearish`). 다음 일별 스냅샷에서도 같은 값이다.
- **무효화 조건**: 다음 스냅샷의 `self.structure_regime.regime` 값이 `bearish` 와 다르면 무효.
- 아래 '레짐 한눈에'의 국면과는 다른 칸입니다. 그 표는 종목별 레짐을 모아 강세·약세 비율로 요약한 값이고, 여기 시장 구조 상태는 MCP 가 시장 전체에 매기는 구조 분석 값이라 둘이 다를 수 있습니다.
- MCP 기준율: 옮길 값 없음 — get_regime_changes(최근 72시간)에 이 시장(level=market)이 `bearish` 로 확정된 전환 기록이 없습니다. 블로그가 따로 만들지 않습니다.
- 모델이 쓴 판단이 아니라 MCP 응답에서 고정 규칙으로 뽑았습니다. 다음 시황 글 첫 줄에서 적중 / 무효 / 판정 불가(새 스냅샷 없음·조회 실패 — 숨기지 않음)로 채점합니다.

_출처: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### 레짐 한눈에

| 영역 | 국면 | 강세 | 약세 | 추세 |
|---|---|---|---|---|
| 코인 | sideways_bearish | 20.8% | 61.7% | deteriorating |
| 국장 | sideways_bullish | 52.4% | 28.4% | deteriorating |
| 미장 | sideways_bearish | 14.1% | 72.5% | stable |
| 변동성 (12-14 세션 기준) | neutral | 0.0% | 0.0% | stable |
| 채권 | bullish | 50.0% | 50.0% | stable |
| 신용 (12-14 세션 기준) | neutral | 25.0% | 25.0% | stable |
| 외환 (12-14 세션 기준) | sideways_bearish | 50.0% | 50.0% | stable |
| 유동성 (12-14 세션 기준) | neutral | 25.0% | 0.0% | stable |
| 원자재 (12-14 세션 기준) | sideways_bearish | 20.0% | 50.0% | stable |
| 인플레 (12-14 세션 기준) | sideways_bearish | 50.0% | 50.0% | stable |

**섹터·바스켓** — 강세: 밈 · 약세: 거래소 코인, 기타, 레이어1 · 도미넌스: 비트코인 쏠림

### 거래대금 흐름 — 평소 대비·섹터 비중

- **거래대금 온도**: 2026-12-14 (KST 하루) 우리 고정 종목 묶음(446종목) 거래대금 2,987억원 — 직전 20거래일 평균(4,710억원)의 **0.63배**.

| 섹터 | 그날 비중 | 직전 20일 비중 | 변화 |
|---|---|---|---|
| 분류 없음 | 60.2% | 44.7% | +15.5%p |
| 디파이 | 0.9% | 0.5% | +0.4%p |
| 스토리지 | 0.1% | 0.0% | +0.1%p |
| 게임 | 0.2% | 0.2% | 0.0%p |
| 실물자산(RWA) | 0.6% | 0.8% | -0.2%p |
| AI 인프라 | 0.4% | 0.6% | -0.2%p |
| 밈 | 0.4% | 0.9% | -0.5%p |
| 레이어2 | 1.3% | 2.2% | -0.9%p |
| 레이어1 | 4.9% | 6.7% | -1.8%p |
| 결제 | 9.5% | 14.4% | -4.9%p |
| 대형 (BTC·ETH·BNB) | 21.6% | 28.8% | -7.2%p |

_거래대금은 사고판 양쪽이 같이 잡히는 손바뀜 양이라, 비중이 늘었다는 건 그 섹터에서 거래가 더 활발했다는 뜻이지 돈이 순유입됐다는 뜻이 아닙니다. 범위: FELPRA 가 데이터를 모으는 종목 중 21거래일 모두 데이터가 온전한 446종목(전체 454), 빗썸 원화 마켓, 일봉 거래대금, 완결된 거래일만(수집 구멍 난 날은 뺌). 섹터: FELPRA 종목 분류, 분류가 없는 종목은 '분류 없음'. 세 시장을 더하거나 통화를 환산하지 않습니다._

### 이번 주 주요 일정

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_공개 캘린더 출처(BLS·연준·거래소 등) — 일정 안내이지 시그널이 아닙니다._

_관측 각주: 이 시장 누적 최다 레짐 전이: sideways_bullish → sideways_bearish (130회 관측)_

## 데스크 패널
- **러블(글로벌):** 굵직한 소식은 두 건입니다. Euroclear와 프랑스 중앙은행이 3.22조 달러 규모 시장에 토큰화 채권을 내놓았고, EU는 프랑스 등지 슈퍼마켓을 노린 사이버 공격과 관련해 이란을 제재했습니다. 변동성은 어느 쪽으로도 방향을 잡지 못한 상태입니다. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="러블" />
- **브숏(채권):** 채권은 강세로 분류되지만 강세와 약세 비중이 정확히 맞서 있습니다. 신용은 중립으로, 위험 신호도 버팀목도 뚜렷하게 잡히지 않습니다. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="브숏" />
- **샤암(외환):** 브숏이 말한 대로 채권은 강세 쪽에 서 있습니다. 같은 날 외환은 횡보 속 약세이고, 유동성은 중립입니다. 유동성 쪽에는 약세로 기운 신호가 없습니다. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="샤암" />
- **노웰(원자재):** 원자재는 횡보하면서 약세 쪽으로 기울어 있고, 인플레이션도 같은 모양입니다. 채권 강세와 원자재 약세가 한 화면에 함께 떠 있는 하루입니다. <img class="emoji-char" src="/characters/v2/commodity/face/10_suspicious.png" alt="노웰" />
- **벵갈(코인):** 코인은 횡보 속 약세이고 추세는 나빠지고 있습니다. 섹터에서는 밈만 강세이고 거래소 코인, 레이어1, 기타는 모두 약세입니다. 돈은 비트코인 쪽으로 쏠려 있습니다. <img class="emoji-char" src="/characters/v2/crypto/face/08_defensive.png" alt="벵갈" />

## 교차시장과 범의 종합
**범(의장):** 코인과 국장은 추세가 악화 중이고 미장은 변화가 없습니다. 매크로 지표들이 대부분 중립이나 횡보에 머문 가운데, 남은 쟁점은 시장별 온도 차가 어디서 갈리느냐입니다. <img class="emoji-char" src="/characters/v2/orchestrator/face/08_defensive.png" alt="범" />

**연결된 기록**
- 직전 주간 트랙레코드: [2026-12-07](/track-record/2026-12-07-weekly-hitrate/)
- 누적 트랙레코드: [/track-record/all-time/](/track-record/all-time/)

---

_기준일: 2026-12-15 (KST) · as of 2026-12-15._

> **면책:** FELPRA 수치는 **모의 매매(paper-trading)** 리서치이며 **투자 자문이 아닙니다**. 과거 모의 성과는 미래 실현 수익을 보장하지 않습니다. (Paper-trading research, **not investment advice**.)

**FELPRA를 보는 3가지 층** — 이 글은 *종합* 입니다:
- **실시간** — [라이브 대시보드](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (시스템 화면 24/7 송출)
- **종합** — [blog.felpra.ai](https://blog.felpra.ai) (일일 시황·매매일지·트랙레코드)
- **직접 조회** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (AI가 라이브 데이터 직접 연결)
