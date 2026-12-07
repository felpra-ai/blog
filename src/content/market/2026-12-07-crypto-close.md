---
title: "2026-12-07 코인 시황 — 벵갈"
date: 2026-12-07T21:00:01+09:00
description: "코인 시황: sideways_bearish 국면 · 매크로 배경·교차시장 (FELPRA 리서치)"
category: market
markets: [crypto]
tags: [regime, close]
lang: ko
draft: false
data_as_of: 2026-12-07
metrics:
  changes_source: "get_regime_changes"
  changes_count: 0
  changes_since: "2026-12-06T00:00:00Z"
  changes_through: "2026-12-07T00:00:00Z"
  changes_checked_through: "2026-12-06"
  changes_as_of: "2026-12-07T11:14:17.499861+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-07-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-07"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
persona_source: "content_studio r256"
ogImage: /og/market/2026-12-07-crypto-close--crypto--10_suspicious.jpg
altUrl: /market/2026-12-07-crypto-close-en/
altLang: en
---

### 어제와 달라진 점 — 확정된 상태 전환

- 레짐 전환 없음 — 이 시장·글로벌 매크로·매크로 분야 모두 새로 확정된 전환이 없습니다.

_새 상태가 일별 스냅샷 2번(그룹은 3번) 연속 유지돼야 확정이라 장중 움직임보다 늦게 잡힙니다. 유지율은 같은 전환이 과거에 3일 이상 이어진 비율이지 시장 방향 적중률이 아닙니다._

_출처: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-07T11:14:17.499861+00:00 · MCP 2.0.0 · 확정 시각 12-06 00:00 UTC 초과 ~ 12-07 00:00 UTC 이하 (스냅샷 2026-12-06까지)._


### 오늘의 판단 — 내일 규칙으로 채점

- **판단** (`crypto-2026-12-07-structure-hold`): 2026-12-07 일별 스냅샷의 시장 구조 상태 = 약세 (`bearish`). 다음 일별 스냅샷에서도 같은 값이다.
- **무효화 조건**: 다음 스냅샷의 `self.structure_regime.regime` 값이 `bearish` 와 다르면 무효.
- MCP 기준율: 옮길 값 없음 — get_regime_changes(최근 72시간)에 이 시장(level=market)이 `bearish` 로 확정된 전환 기록이 없습니다. 블로그가 따로 만들지 않습니다.
- 모델이 쓴 판단이 아니라 MCP 응답에서 고정 규칙으로 뽑았습니다. 다음 시황 글 첫 줄에서 적중 / 무효 / 판정 불가(새 스냅샷 없음·조회 실패 — 숨기지 않음)로 채점합니다.

_출처: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### 레짐 한눈에

| 영역 | 국면 | 강세 | 약세 | 추세 |
|---|---|---|---|---|
| 코인 | sideways_bearish | 10.0% | 80.0% | stable |
| 국장 | sideways_bullish | 64.2% | 16.0% | improving |
| 미장 | sideways_bullish | 48.9% | 30.9% | improving |
| 변동성 (12-04 세션 기준) | neutral | 0.0% | 50.0% | stable |
| 채권 | sideways_bullish | 62.5% | 0.0% | stable |
| 신용 (12-04 세션 기준) | neutral | 0.0% | 0.0% | stable |
| 외환 (12-04 세션 기준) | bullish | 37.5% | 50.0% | stable |
| 유동성 (12-04 세션 기준) | bearish | 0.0% | 75.0% | stable |
| 원자재 (12-04 세션 기준) | sideways_bearish | 60.0% | 20.0% | stable |
| 인플레 (12-04 세션 기준) | neutral | 25.0% | 25.0% | stable |

**섹터·바스켓** — 강세: — · 약세: layer2, storage, gaming nft · 도미넌스: btc_dominant

### 이번 주 주요 일정

- 🔴 12-10 04:00 KST — FOMC Meeting
- 🔴 12-10 22:30 KST — US CPI Release

_공개 캘린더 출처(BLS·연준·거래소 등) — 일정 안내이지 시그널이 아닙니다._

_관측 각주: 이 시장 누적 최다 레짐 전이: sideways_bullish → sideways_bearish (114회 관측)_

## 데스크 패널
- **러블(글로벌):** 변동성 방향이 뚜렷하지 않은 가운데 연준과 캐나다은행의 금리 결정, 그리고 식품 가격 하락에도 불구하고 높은 인플레이션 위험이 뉴스에 잡힙니다. <img class="emoji-char" src="/characters/v2/news/face/06_neutral.png" alt="러블" />
- **브숏(채권):** 채권은 횡보 속 강세이며 신용은 중립입니다. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="브숏" />
- **샤암(외환):** 외환은 강세이나 유동성은 약세입니다. 채권 횡보 속 강세와 외환 강세, 유동성 약세가 동시에 관측됩니다. <img class="emoji-char" src="/characters/v2/forex/face/10_suspicious.png" alt="샤암" />
- **노웰(원자재):** 원자재는 횡보 속 약세이며 인플레이션은 중립입니다. 채권 횡보 속 강세와 원자재 횡보 속 약세가 함께 나타납니다. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="노웰" />
- **벵갈(코인):** 코인은 횡보 속 약세이며 추세 변화는 없습니다. 레이어2, 스토리지, 게이밍 NFT 섹터가 약세입니다. <img class="emoji-char" src="/characters/v2/crypto/face/10_suspicious.png" alt="벵갈" />

## 교차시장과 범의 종합
**범(의장):** 코인 시장은 변화가 없으나 국장과 미장은 개선되는 추세입니다. 시장마다 걸음이 다른 하루입니다. <img class="emoji-char" src="/characters/v2/orchestrator/face/10_suspicious.png" alt="범" />

**연결된 기록**
- 직전 주간 트랙레코드: [2026-12-07](/track-record/2026-12-07-weekly-hitrate/)
- 누적 트랙레코드: [/track-record/all-time/](/track-record/all-time/)

---

_기준일: 2026-12-07 (KST) · as of 2026-12-07._

> **면책:** FELPRA 수치는 **모의 매매(paper-trading)** 리서치이며 **투자 자문이 아닙니다**. 과거 모의 성과는 미래 실현 수익을 보장하지 않습니다. (Paper-trading research, **not investment advice**.)

**FELPRA를 보는 3가지 층** — 이 글은 *종합* 입니다:
- **실시간** — [라이브 대시보드](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (시스템 화면 24/7 송출)
- **종합** — [blog.felpra.ai](https://blog.felpra.ai) (일일 시황·매매일지·트랙레코드)
- **직접 조회** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (AI가 라이브 데이터 직접 연결)
