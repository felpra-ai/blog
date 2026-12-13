---
title: "2026-12-13 코인 시황 — 벵갈"
date: 2026-12-13T21:00:00+09:00
description: "코인 시황: sideways_bearish 국면 · 매크로 배경·교차시장 (FELPRA 리서치)"
category: market
markets: [crypto]
tags: [regime, close]
lang: ko
draft: false
data_as_of: 2026-12-13
metrics:
  changes_source: "get_regime_changes"
  changes_count: 0
  changes_since: "2026-12-12T00:00:00Z"
  changes_through: "2026-12-13T00:00:00Z"
  changes_checked_through: "2026-12-12"
  changes_as_of: "2026-12-13T11:50:14.829318+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-13-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-13"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-12-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-13"
  turnover_status: "ok"
  turnover_date: "2026-12-12"
  turnover_ratio_20d: 0.66
  turnover_n_fixed: 444
  turnover_up: "분류 없음 +18.1%p · 디파이 +1.4%p"
  turnover_down: "대형 (BTC·ETH·BNB) -12.8%p · 결제 -5.4%p"
persona_source: "content_studio r1249"
ogImage: /og/market/2026-12-13-crypto-close--crypto--10_suspicious.jpg
altUrl: /market/2026-12-13-crypto-close-en/
altLang: en
---

**전일 판단 (2026-12-12, `crypto-2026-12-12-structure-hold`): 적중** — 판단: 2026-12-12 스냅샷의 시장 구조 상태 = 약세 (`bearish`), 다음 스냅샷에서도 같다. 근거: get_market_context self.structure_regime.regime = 약세 (`bearish`), 스냅샷 2026-12-13.

### 어제와 달라진 점 — 확정된 상태 전환

- 레짐 전환 없음 — 이 시장·글로벌 매크로·매크로 분야 모두 새로 확정된 전환이 없습니다.

_새 상태가 일별 스냅샷 2번(그룹은 3번) 연속 유지돼야 확정이라 장중 움직임보다 늦게 잡힙니다. 유지율은 같은 전환이 과거에 3일 이상 이어진 비율이지 시장 방향 적중률이 아닙니다._

_출처: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-13T11:50:14.829318+00:00 · MCP 2.0.0 · 확정 시각 12-12 00:00 UTC 초과 ~ 12-13 00:00 UTC 이하 (스냅샷 2026-12-12까지)._


### 오늘의 판단 — 내일 규칙으로 채점

- **판단** (`crypto-2026-12-13-structure-hold`): 2026-12-13 일별 스냅샷의 시장 구조 상태 = 약세 (`bearish`). 다음 일별 스냅샷에서도 같은 값이다.
- **무효화 조건**: 다음 스냅샷의 `self.structure_regime.regime` 값이 `bearish` 와 다르면 무효.
- 아래 '레짐 한눈에'의 국면과는 다른 칸입니다. 그 표는 종목별 레짐을 모아 강세·약세 비율로 요약한 값이고, 여기 시장 구조 상태는 MCP 가 시장 전체에 매기는 구조 분석 값이라 둘이 다를 수 있습니다.
- MCP 기준율: 옮길 값 없음 — get_regime_changes(최근 72시간)에 이 시장(level=market)이 `bearish` 로 확정된 전환 기록이 없습니다. 블로그가 따로 만들지 않습니다.
- 모델이 쓴 판단이 아니라 MCP 응답에서 고정 규칙으로 뽑았습니다. 다음 시황 글 첫 줄에서 적중 / 무효 / 판정 불가(새 스냅샷 없음·조회 실패 — 숨기지 않음)로 채점합니다.

_출처: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### 레짐 한눈에

| 영역 | 국면 | 강세 | 약세 | 추세 |
|---|---|---|---|---|
| 코인 | sideways_bearish | 25.9% | 52.2% | stable |
| 국장 | sideways_bullish | 54.2% | 26.9% | improving |
| 미장 | sideways_bearish | 18.1% | 65.5% | improving |
| 변동성 | neutral | 0.0% | 25.0% | stable |
| 채권 | bullish | 62.5% | 25.0% | stable |
| 신용 | neutral | 25.0% | 0.0% | stable |
| 외환 | bearish | 50.0% | 50.0% | stable |
| 유동성 | neutral | 0.0% | 0.0% | stable |
| 원자재 | bearish | 60.0% | 30.0% | stable |
| 인플레 | neutral | 0.0% | 25.0% | stable |

**섹터·바스켓** — 강세: 디파이, 밈 · 약세: 기타, 결제, 레이어1 · 도미넌스: 비트코인 쏠림

### 거래대금 흐름 — 평소 대비·섹터 비중

- **거래대금 온도**: 2026-12-12 (KST 하루) 우리 고정 종목 묶음(444종목) 거래대금 3,027억원 — 직전 20거래일 평균(4,563억원)의 **0.66배**.

| 섹터 | 그날 비중 | 직전 20일 비중 | 변화 |
|---|---|---|---|
| 분류 없음 | 59.6% | 41.5% | +18.1%p |
| 디파이 | 1.8% | 0.4% | +1.4%p |
| 게임 | 1.4% | 0.2% | +1.2%p |
| 실물자산(RWA) | 1.1% | 0.8% | +0.3%p |
| AI 인프라 | 0.5% | 0.6% | -0.1%p |
| 스토리지 | 0.0% | 0.1% | -0.1%p |
| 밈 | 0.4% | 0.9% | -0.5%p |
| 레이어2 | 1.3% | 2.3% | -1.0%p |
| 레이어1 | 5.9% | 7.0% | -1.1%p |
| 결제 | 10.1% | 15.5% | -5.4%p |
| 대형 (BTC·ETH·BNB) | 17.9% | 30.7% | -12.8%p |

_거래대금은 사고판 양쪽이 같이 잡히는 손바뀜 양이라, 비중이 늘었다는 건 그 섹터에서 거래가 더 활발했다는 뜻이지 돈이 순유입됐다는 뜻이 아닙니다. 범위: FELPRA 가 데이터를 모으는 종목 중 21거래일 모두 데이터가 온전한 444종목(전체 453), 빗썸 원화 마켓, 일봉 거래대금, 완결된 거래일만(수집 구멍 난 날은 뺌). 섹터: FELPRA 종목 분류, 분류가 없는 종목은 '분류 없음'. 세 시장을 더하거나 통화를 환산하지 않습니다._

### 이번 주 주요 일정

- 🔴 12-17 22:15 KST — ECB Interest Rate Decision
- 🟡 12-15 22:30 KST — US PPI Release

_공개 캘린더 출처(BLS·연준·거래소 등) — 일정 안내이지 시그널이 아닙니다._

_관측 각주: 이 시장 누적 최다 레짐 전이: sideways_bullish → sideways_bearish (129회 관측)_

## 데스크 패널
- **러블(글로벌):** 오늘 헤드라인은 ECB 금리 인상 전망과 인플레이션 완화 소식이 같은 날 나왔다는 점입니다. 변동성은 어느 쪽으로도 방향을 잡지 못했습니다. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="러블" />
- **브숏(채권):** 채권은 강세 쪽에 무게가 실려 있습니다. 신용은 중립에서 움직이지 않았고, 아직 위험 신호로 읽을 만한 기울기는 없습니다. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="브숏" />
- **샤암(외환):** 브숏이 말한 채권 강세 옆에서 외환은 약세 쪽입니다. 다만 강세와 약세가 팽팽해 쏠림은 약합니다. 유동성은 중립으로, 자금이 한쪽으로 빠지는 흐름은 보이지 않습니다. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="샤암" />
- **노웰(원자재):** 채권이 강세인 같은 날, 원자재는 약세가 우위입니다. 인플레이션은 중립에 머물러 있어, 가격 압력이 실물에서 아직 움직임을 만들지 못했습니다. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="노웰" />
- **벵갈(코인):** 코인은 횡보 속 약세입니다. 섹터에서는 디파이와 밈만 강세이고, 레이어1과 결제는 약세입니다. 돈은 비트코인으로 몰립니다. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="벵갈" />

## 교차시장과 범의 종합
**범(의장):** 코인은 추세 변화가 없고, 국장과 미장은 개선 중입니다. 세 시장이 같은 방향으로 가지 않는다는 점이 오늘 남은 쟁점입니다. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="범" />

**연결된 기록**
- 직전 주간 트랙레코드: [2026-12-07](/track-record/2026-12-07-weekly-hitrate/)
- 누적 트랙레코드: [/track-record/all-time/](/track-record/all-time/)

---

_기준일: 2026-12-13 (KST) · as of 2026-12-13._

> **면책:** FELPRA 수치는 **모의 매매(paper-trading)** 리서치이며 **투자 자문이 아닙니다**. 과거 모의 성과는 미래 실현 수익을 보장하지 않습니다. (Paper-trading research, **not investment advice**.)

**FELPRA를 보는 3가지 층** — 이 글은 *종합* 입니다:
- **실시간** — [라이브 대시보드](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (시스템 화면 24/7 송출)
- **종합** — [blog.felpra.ai](https://blog.felpra.ai) (일일 시황·매매일지·트랙레코드)
- **직접 조회** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (AI가 라이브 데이터 직접 연결)
