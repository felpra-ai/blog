---
title: "2026-12-09 코인 시황 — 벵갈"
date: 2026-12-09T21:00:01+09:00
description: "코인 시황: sideways_bearish 국면 · 매크로 배경·교차시장 (FELPRA 리서치)"
category: market
markets: [crypto]
tags: [regime, close]
lang: ko
draft: false
data_as_of: 2026-12-09
metrics:
  changes_source: "get_regime_changes"
  changes_count: 3
  changes_since: "2026-12-08T00:00:00Z"
  changes_through: "2026-12-09T00:00:00Z"
  changes_checked_through: "2026-12-08"
  changes_as_of: "2026-12-09T11:51:58.258940+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-09-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-09"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-08-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-09"
persona_source: "content_studio r256"
ogImage: /og/market/2026-12-09-crypto-close--crypto--08_defensive.jpg
altUrl: /market/2026-12-09-crypto-close-en/
altLang: en
---

**전일 판단 (2026-12-08, `crypto-2026-12-08-structure-hold`): 적중** — 판단: 2026-12-08 스냅샷의 시장 구조 상태 = 약세 (`bearish`), 다음 스냅샷에서도 같다. 근거: get_market_context self.structure_regime.regime = 약세 (`bearish`), 스냅샷 2026-12-09.

### 어제와 달라진 점 — 확정된 상태 전환

| 대상 | 이전 → 현재 | 첫 관측 | 확정 | 과거 3일+ 유지율 |
|---|---|---|---|---|
| 매크로 · forex (1d) | sideways_bullish → bullish | 2026-12-07 | 12-09 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · inflation | bearish → neutral | 2026-12-07 | 12-09 00:00 UTC | 표본 부족 (n=0) |
| 매크로 · vix (1d) | extreme_bearish → neutral | 2026-12-07 | 12-09 00:00 UTC | 표본 부족 (n=0) |

_새 상태가 일별 스냅샷 2번(그룹은 3번) 연속 유지돼야 확정이라 장중 움직임보다 늦게 잡힙니다. 유지율은 같은 전환이 과거에 3일 이상 이어진 비율이지 시장 방향 적중률이 아닙니다._

_출처: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-09T11:51:58.258940+00:00 · MCP 2.0.0 · 확정 시각 12-08 00:00 UTC 초과 ~ 12-09 00:00 UTC 이하 (스냅샷 2026-12-08까지)._


### 오늘의 판단 — 내일 규칙으로 채점

- **판단** (`crypto-2026-12-09-structure-hold`): 2026-12-09 일별 스냅샷의 시장 구조 상태 = 약세 (`bearish`). 다음 일별 스냅샷에서도 같은 값이다.
- **무효화 조건**: 다음 스냅샷의 `self.structure_regime.regime` 값이 `bearish` 와 다르면 무효.
- 아래 '레짐 한눈에'의 국면과는 다른 칸입니다. 그 표는 종목별 레짐을 모아 강세·약세 비율로 요약한 값이고, 여기 시장 구조 상태는 MCP 가 시장 전체에 매기는 구조 분석 값이라 둘이 다를 수 있습니다.
- MCP 기준율: 옮길 값 없음 — get_regime_changes(최근 72시간)에 이 시장(level=market)이 `bearish` 로 확정된 전환 기록이 없습니다. 블로그가 따로 만들지 않습니다.
- 모델이 쓴 판단이 아니라 MCP 응답에서 고정 규칙으로 뽑았습니다. 다음 시황 글 첫 줄에서 적중 / 무효 / 판정 불가(새 스냅샷 없음·조회 실패 — 숨기지 않음)로 채점합니다.

_출처: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### 레짐 한눈에

| 영역 | 국면 | 강세 | 약세 | 추세 |
|---|---|---|---|---|
| 코인 | sideways_bearish | 10.9% | 77.1% | deteriorating |
| 국장 | sideways_bullish | 75.4% | 12.0% | improving |
| 미장 | sideways_bullish | 40.8% | 37.8% | stable |
| 변동성 (12-08 세션 기준) | neutral | 0.0% | 50.0% | stable |
| 채권 | sideways_bullish | 62.5% | 0.0% | stable |
| 신용 (12-08 세션 기준) | neutral | 0.0% | 25.0% | stable |
| 외환 (12-08 세션 기준) | sideways_bearish | 50.0% | 50.0% | stable |
| 유동성 (12-08 세션 기준) | bearish | 0.0% | 75.0% | stable |
| 원자재 (12-08 세션 기준) | neutral | 40.0% | 20.0% | stable |
| 인플레 (12-08 세션 기준) | neutral | 0.0% | 0.0% | stable |

**섹터·바스켓** — 강세: — · 약세: other, oracle infra, exchange · 도미넌스: btc_dominant

### 이번 주 주요 일정

- 🔴 12-10 04:00 KST — FOMC Meeting
- 🔴 12-10 22:30 KST — US CPI Release
- 🟡 12-15 22:30 KST — US PPI Release

_공개 캘린더 출처(BLS·연준·거래소 등) — 일정 안내이지 시그널이 아닙니다._

_관측 각주: 이 시장 누적 최다 레짐 전이: sideways_bullish → sideways_bearish (117회 관측)_

## 데스크 패널
- **러블(글로벌):** 연준이 금리 인상을 예고했고, 뉴질랜드 중앙은행도 점진적 긴축을 내비쳤습니다. 같은 날 트럼프는 연준 이사들에게 금리 인하를 요구했다는 보도가 나와 신호가 서로 부딪칩니다. 변동성은 아직 어느 쪽으로도 방향을 잡지 않았습니다. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="러블" />
- **브숏(채권):** 신용은 중립에 머물러 있고, 아직 경고등은 켜지지 않았습니다. 채권은 횡보하는 가운데 강세 쪽 비중이 더 큽니다. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="브숏" />
- **샤암(외환):** 브숏이 말한 대로 채권은 횡보 속 강세입니다. 외환은 횡보하면서 약세로 기울었고, 유동성은 분명한 약세입니다. 돈이 빠지는 쪽으로 방향이 잡혀 있습니다. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="샤암" />
- **노웰(원자재):** 원자재도 인플레이션도 중립입니다. 바람이 멎은 들판처럼 실물 쪽에서는 아직 가격을 밀어 올릴 기운이 올라오지 않았습니다. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="노웰" />
- **벵갈(코인):** 코인은 횡보 속 약세이고, 추세는 악화 중입니다. 샤암이 짚은 유동성 약세와 같은 날 코인도 아래쪽을 향합니다. 오라클 인프라와 거래소 바스켓이 약세에 섰고, 강세 섹터는 하나도 없습니다. 도미넌스는 비트코인 쪽으로 쏠려 있습니다. <img class="emoji-char" src="/characters/v2/crypto/face/08_defensive.png" alt="벵갈" />

## 교차시장과 범의 종합
**범(의장):** 코인은 악화 중이고 국장은 개선 중이며 미장은 변화가 없습니다. 같은 하루에 세 시장이 각기 다른 걸음을 걸었습니다. 금리를 두고 엇갈린 뉴스가 이 차이를 얼마나 벌릴지는 아직 남은 쟁점입니다. <img class="emoji-char" src="/characters/v2/orchestrator/face/08_defensive.png" alt="범" />

**연결된 기록**
- 직전 주간 트랙레코드: [2026-12-07](/track-record/2026-12-07-weekly-hitrate/)
- 누적 트랙레코드: [/track-record/all-time/](/track-record/all-time/)

---

_기준일: 2026-12-09 (KST) · as of 2026-12-09._

> **면책:** FELPRA 수치는 **모의 매매(paper-trading)** 리서치이며 **투자 자문이 아닙니다**. 과거 모의 성과는 미래 실현 수익을 보장하지 않습니다. (Paper-trading research, **not investment advice**.)

**FELPRA를 보는 3가지 층** — 이 글은 *종합* 입니다:
- **실시간** — [라이브 대시보드](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (시스템 화면 24/7 송출)
- **종합** — [blog.felpra.ai](https://blog.felpra.ai) (일일 시황·매매일지·트랙레코드)
- **직접 조회** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (AI가 라이브 데이터 직접 연결)
