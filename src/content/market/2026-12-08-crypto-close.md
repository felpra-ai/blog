---
title: "2026-12-08 코인 시황 — 벵갈"
date: 2026-12-08T21:00:01+09:00
description: "코인 시황: sideways_bearish 국면 · 매크로 배경·교차시장 (FELPRA 리서치)"
category: market
markets: [crypto]
tags: [regime, close]
lang: ko
draft: false
data_as_of: 2026-12-08
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-07T00:00:00Z"
  changes_through: "2026-12-08T00:00:00Z"
  changes_checked_through: "2026-12-07"
  changes_as_of: "2026-12-08T11:14:25.407729+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-08-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-08"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-07-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-08"
persona_source: "content_studio r256"
ogImage: /og/market/2026-12-08-crypto-close--crypto--08_defensive.jpg
altUrl: /market/2026-12-08-crypto-close-en/
altLang: en
---

**전일 판단 (2026-12-07, `crypto-2026-12-07-structure-hold`): 적중** — 판단: 2026-12-07 스냅샷의 시장 구조 상태 = 약세 (`bearish`), 다음 스냅샷에서도 같다. 근거: get_market_context self.structure_regime.regime = 약세 (`bearish`), 스냅샷 2026-12-08.

### 어제와 달라진 점 — 확정된 상태 전환

| 대상 | 이전 → 현재 | 첫 관측 | 확정 | 과거 3일+ 유지율 |
|---|---|---|---|---|
| 매크로 · commodities (1d) | bullish → sideways_bearish | 2026-12-04 | 12-08 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · inflation (1d) | sideways_bearish → neutral | 2026-12-04 | 12-08 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · liquidity (1d) | extreme_bearish → bearish | 2026-12-04 | 12-08 00:00 UTC | 표본 부족 (n=0) |

_새 상태가 일별 스냅샷 2번(그룹은 3번) 연속 유지돼야 확정이라 장중 움직임보다 늦게 잡힙니다. 유지율은 같은 전환이 과거에 3일 이상 이어진 비율이지 시장 방향 적중률이 아닙니다._

_출처: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-08T11:14:25.407729+00:00 · MCP 2.0.0 · 확정 시각 12-07 00:00 UTC 초과 ~ 12-08 00:00 UTC 이하 (스냅샷 2026-12-07까지)._


### 오늘의 판단 — 내일 규칙으로 채점

- **판단** (`crypto-2026-12-08-structure-hold`): 2026-12-08 일별 스냅샷의 시장 구조 상태 = 약세 (`bearish`). 다음 일별 스냅샷에서도 같은 값이다.
- **무효화 조건**: 다음 스냅샷의 `self.structure_regime.regime` 값이 `bearish` 와 다르면 무효.
- MCP 기준율: 옮길 값 없음 — get_regime_changes(최근 72시간)에 이 시장(level=market)이 `bearish` 로 확정된 전환 기록이 없습니다. 블로그가 따로 만들지 않습니다.
- 모델이 쓴 판단이 아니라 MCP 응답에서 고정 규칙으로 뽑았습니다. 다음 시황 글 첫 줄에서 적중 / 무효 / 판정 불가(새 스냅샷 없음·조회 실패 — 숨기지 않음)로 채점합니다.

_출처: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### 레짐 한눈에

| 영역 | 국면 | 강세 | 약세 | 추세 |
|---|---|---|---|---|
| 코인 | sideways_bearish | 11.6% | 74.5% | deteriorating |
| 국장 | sideways_bullish | 77.7% | 11.5% | stable |
| 미장 | sideways_bullish | 39.8% | 36.3% | stable |
| 변동성 (12-07 세션 기준) | neutral | 0.0% | 25.0% | stable |
| 채권 | neutral | 50.0% | 0.0% | stable |
| 신용 (12-07 세션 기준) | neutral | 0.0% | 25.0% | stable |
| 외환 (12-07 세션 기준) | bullish | 50.0% | 50.0% | stable |
| 유동성 (12-07 세션 기준) | bearish | 0.0% | 75.0% | stable |
| 원자재 (12-07 세션 기준) | neutral | 30.0% | 20.0% | stable |
| 인플레 (12-07 세션 기준) | neutral | 25.0% | 0.0% | stable |

**섹터·바스켓** — 강세: payments, meme · 약세: layer2, other, layer1 · 도미넌스: btc_dominant

### 이번 주 주요 일정

- 🔴 12-10 04:00 KST — FOMC Meeting
- 🔴 12-10 22:30 KST — US CPI Release

_공개 캘린더 출처(BLS·연준·거래소 등) — 일정 안내이지 시그널이 아닙니다._

_관측 각주: 이 시장 누적 최다 레짐 전이: sideways_bullish → sideways_bearish (116회 관측)_

## 데스크 패널
- **러블(글로벌):** 중동발 소식이 먼저입니다. 카타르가 이란의 LNG 탱커 공격을 비난했고, 독일 동부에서는 극우 세력이 처음으로 주정부를 잡았습니다. 변동성 쪽은 아직 어느 방향으로도 기울지 않았습니다. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="러블" />
- **브숏(채권):** 채권과 신용 모두 중립입니다. 신용 쪽에 약세 비중이 일부 잡혀 있으나 방향을 바꿀 정도는 아니고, 채권은 약세 쪽이 비어 있습니다. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="브숏" />
- **샤암(외환):** 외환은 강세, 유동성은 약세입니다. 유동성은 약세 쪽으로 꽤 확실히 기울어 있습니다. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="샤암" />
- **노웰(원자재):** 원자재와 인플레이션 모두 중립입니다. 원자재는 강세 쪽이 조금 더 두텁지만 아직 계절이 바뀌었다고 할 날씨는 아닙니다. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="노웰" />
- **벵갈(코인):** 코인은 횡보 속 약세이고, 추세는 악화 중입니다. 약세 쪽이 압도적입니다. 그 안에서 payments와 meme은 강세, layer1·layer2는 약세이고 도미넌스는 BTC 쪽입니다. 샤암이 말한 유동성 약세와 코인 약세가 같은 날 나란히 놓였습니다. <img class="emoji-char" src="/characters/v2/crypto/face/08_defensive.png" alt="벵갈" />

## 교차시장과 범의 종합
**범(의장):** 시장별로 갈렸습니다. 코인은 악화 중이고, 국장과 미장은 변화가 없습니다. 같은 날 한쪽만 기울고 나머지는 제자리에 머문 셈입니다. <img class="emoji-char" src="/characters/v2/orchestrator/face/08_defensive.png" alt="범" />

**연결된 기록**
- 직전 주간 트랙레코드: [2026-12-07](/track-record/2026-12-07-weekly-hitrate/)
- 누적 트랙레코드: [/track-record/all-time/](/track-record/all-time/)

---

_기준일: 2026-12-08 (KST) · as of 2026-12-08._

> **면책:** FELPRA 수치는 **모의 매매(paper-trading)** 리서치이며 **투자 자문이 아닙니다**. 과거 모의 성과는 미래 실현 수익을 보장하지 않습니다. (Paper-trading research, **not investment advice**.)

**FELPRA를 보는 3가지 층** — 이 글은 *종합* 입니다:
- **실시간** — [라이브 대시보드](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (시스템 화면 24/7 송출)
- **종합** — [blog.felpra.ai](https://blog.felpra.ai) (일일 시황·매매일지·트랙레코드)
- **직접 조회** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (AI가 라이브 데이터 직접 연결)
