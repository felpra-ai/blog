---
title: "2026-12-18 코인 시황 — 벵갈"
date: 2026-12-18T21:00:02+09:00
description: "코인 시황: sideways_bullish 국면 · 매크로 배경·교차시장 (FELPRA 리서치)"
category: market
markets: [crypto]
tags: [regime, close]
lang: ko
draft: false
data_as_of: 2026-12-18
metrics:
  changes_source: "get_regime_changes"
  changes_count: 2
  changes_since: "2026-12-17T00:00:00Z"
  changes_through: "2026-12-18T00:00:00Z"
  changes_checked_through: "2026-12-17"
  changes_as_of: "2026-12-18T11:47:52.624525+00:00"
  mcp_version: "2.0.0"
  claim_id: "crypto-2026-12-18-structure-hold"
  claim_target: "crypto:self.structure_regime.regime"
  claim_value: "bearish"
  claim_as_of: "2026-12-18"
  claim_condition: "next snapshot self.structure_regime.regime == bearish"
  claim_tool: "get_market_context"
  prev_claim_id: "crypto-2026-12-17-structure-hold"
  prev_claim_verdict: "hit"
  prev_claim_now_value: "bearish"
  prev_claim_now_as_of: "2026-12-18"
  turnover_status: "ok"
  turnover_date: "2026-12-17"
  turnover_ratio_20d: 0.82
  turnover_n_fixed: 448
  turnover_up: "분류 없음 +2.2%p · 게임 +0.9%p"
  turnover_down: "결제 -2.4%p · 레이어2 -1.3%p"
persona_source: "content_studio r1858 · voice s2/b9a53ea9"
ogImage: /og/market/2026-12-18-crypto-close--crypto--07_confident.jpg
altUrl: /market/2026-12-18-crypto-close-en/
altLang: en
---

**전일 판단 (2026-12-17, `crypto-2026-12-17-structure-hold`): 적중** — 판단: 2026-12-17 스냅샷의 시장 구조 상태 = 약세 (`bearish`), 다음 스냅샷에서도 같다. 근거: get_market_context self.structure_regime.regime = 약세 (`bearish`), 스냅샷 2026-12-18.

### 어제와 달라진 점 — 확정된 상태 전환

| 대상 | 이전 → 현재 | 첫 관측 | 확정 | 과거 3일+ 유지율 |
|---|---|---|---|---|
| 매크로 · inflation (1d) | sideways_bearish → neutral | 2026-12-16 | 12-18 00:00 UTC | 표본 부족 (n=1) |
| 매크로 · inflation | bearish → neutral | 2026-12-16 | 12-18 00:00 UTC | 표본 부족 (n=1) |

_새 상태가 일별 스냅샷 2번(그룹은 3번) 연속 유지돼야 확정이라 장중 움직임보다 늦게 잡힙니다. 유지율은 같은 전환이 과거에 3일 이상 이어진 비율이지 시장 방향 적중률이 아닙니다._

_출처: get_regime_changes(market=crypto, hours_back=72) · as_of 2026-12-18T11:47:52.624525+00:00 · MCP 2.0.0 · 확정 시각 12-17 00:00 UTC 초과 ~ 12-18 00:00 UTC 이하 (스냅샷 2026-12-17까지)._


### 오늘의 판단 — 내일 규칙으로 채점

- **판단** (`crypto-2026-12-18-structure-hold`): 2026-12-18 일별 스냅샷의 시장 구조 상태 = 약세 (`bearish`). 다음 일별 스냅샷에서도 같은 값이다.
- **무효화 조건**: 다음 스냅샷의 `self.structure_regime.regime` 값이 `bearish` 와 다르면 무효.
- 아래 '레짐 한눈에'의 국면과는 다른 칸입니다. 그 표는 종목별 레짐을 모아 강세·약세 비율로 요약한 값이고, 여기 시장 구조 상태는 MCP 가 시장 전체에 매기는 구조 분석 값이라 둘이 다를 수 있습니다.
- MCP 기준율: 옮길 값 없음 — get_regime_changes(최근 72시간)에 이 시장(level=market)이 `bearish` 로 확정된 전환 기록이 없습니다. 블로그가 따로 만들지 않습니다.
- 모델이 쓴 판단이 아니라 MCP 응답에서 고정 규칙으로 뽑았습니다. 다음 시황 글 첫 줄에서 적중 / 무효 / 판정 불가(새 스냅샷 없음·조회 실패 — 숨기지 않음)로 채점합니다.

_출처: get_market_context(market=crypto, view=compact) → self.structure_regime.regime · MCP 2.0.0._

### 레짐 한눈에

| 영역 | 국면 | 강세 | 약세 | 추세 |
|---|---|---|---|---|
| 코인 | sideways_bullish | 37.4% | 33.8% | stable |
| 국장 | sideways_bullish | 41.3% | 38.4% | improving |
| 미장 | sideways_bearish | 23.9% | 62.2% | deteriorating |
| 변동성 (12-17 세션 기준) | bearish | 0.0% | 75.0% | stable |
| 채권 | neutral | 25.0% | 25.0% | stable |
| 신용 (12-17 세션 기준) | neutral | 0.0% | 0.0% | stable |
| 외환 (12-17 세션 기준) | extreme_bullish | 62.5% | 37.5% | stable |
| 유동성 (12-17 세션 기준) | neutral | 50.0% | 0.0% | stable |
| 원자재 (12-17 세션 기준) | neutral | 60.0% | 10.0% | stable |
| 인플레 (12-17 세션 기준) | neutral | 0.0% | 25.0% | stable |

**섹터·바스켓** — 강세: 밈, 스토리지, 기타, 디파이 · 약세: 거래소 코인 · 도미넌스: 비트코인 쏠림

### 거래대금 흐름 — 평소 대비·섹터 비중

- **거래대금 온도**: 2026-12-17 (KST 하루) 우리 고정 종목 묶음(448종목) 거래대금 3,959억원 — 직전 20거래일 평균(4,816억원)의 **0.82배**.

| 섹터 | 그날 비중 | 직전 20일 비중 | 변화 |
|---|---|---|---|
| 분류 없음 | 47.8% | 45.6% | +2.2%p |
| 게임 | 1.1% | 0.2% | +0.9%p |
| 밈 | 1.7% | 1.4% | +0.3%p |
| AI 인프라 | 0.8% | 0.5% | +0.3%p |
| 실물자산(RWA) | 1.0% | 0.8% | +0.2%p |
| 레이어1 | 6.7% | 6.6% | +0.1%p |
| 스토리지 | 0.1% | 0.0% | +0.1%p |
| 대형 (BTC·ETH·BNB) | 28.5% | 28.6% | -0.1%p |
| 디파이 | 0.3% | 0.5% | -0.2%p |
| 레이어2 | 1.1% | 2.4% | -1.3%p |
| 결제 | 11.0% | 13.4% | -2.4%p |

_거래대금은 사고판 양쪽이 같이 잡히는 손바뀜 양이라, 비중이 늘었다는 건 그 섹터에서 거래가 더 활발했다는 뜻이지 돈이 순유입됐다는 뜻이 아닙니다. 범위: FELPRA 가 데이터를 모으는 종목 중 21거래일 모두 데이터가 온전한 448종목(전체 456), 빗썸 원화 마켓, 일봉 거래대금, 완결된 거래일만(수집 구멍 난 날은 뺌). 섹터: FELPRA 종목 분류, 분류가 없는 종목은 '분류 없음'. 세 시장을 더하거나 통화를 환산하지 않습니다._

### 이번 주 주요 일정

- 🔴 12-23 22:30 KST — US PCE Price Index
- 🔴 12-23 22:30 KST — US GDP Release

_공개 캘린더 출처(BLS·연준·거래소 등) — 일정 안내이지 시그널이 아닙니다._

_관측 각주: 이 시장 누적 최다 레짐 전이: sideways_bullish → sideways_bearish (135회 관측)_

## 데스크 패널
- **러블(글로벌):** 변동성은 진정 쪽입니다. VIX는 약세이고, 이 값은 12-17 세션 기준이라 오늘 세션보다 앞선 숫자입니다. 무게 있는 뉴스는 카지미르 ECB 정책위원의 추가 조치 가능성 언급, 캐나다 은행의 금리 동결 전망, 베를린 해운 안보 논의입니다. ECB 쪽은 '필요할 수도'라는 단서가 붙은 위원 한 사람의 발언입니다. <img class="emoji-char" src="/characters/v2/news/face/10_suspicious.png" alt="러블" />
- **브숏(채권):** 채권과 신용은 둘 다 중립이고 추세도 바뀌지 않았습니다. 위험 신호부터 찾아봤지만, 오늘 표에서는 어느 한쪽으로 기운 흔적이 잡히지 않습니다. <img class="emoji-char" src="/characters/v2/bond/face/06_neutral.png" alt="브숏" />
- **샤암(외환):** 외환은 극단적 강세로 기울었고 유동성은 중립입니다. 다만 외환 바구니에는 방향이 다른 종목이 섞여 있습니다. 그래서 강세 쪽 비중이 크다는 데까지만 읽히고, 돈이 어느 통화로 향하는지는 이 숫자로 가릴 수 없습니다. <img class="emoji-char" src="/characters/v2/forex/face/06_neutral.png" alt="샤암" />
- **노웰(원자재):** 원자재와 인플레는 모두 중립입니다. 원자재 안에서는 강세 쪽이 더 많지만, 인플레 줄은 여전히 중립입니다. 철이 바뀌었다고 말할 만한 장면은 아직 보이지 않습니다. <img class="emoji-char" src="/characters/v2/commodity/face/06_neutral.png" alt="노웰" />
- **벵갈(코인):** 코인은 횡보 속 강세고 추세는 그대로예요. 밈·스토리지·디파이는 강하고 거래소 코인은 약해요. 흐름은 비트코인 쪽으로 쏠려 있고요. 샤암이 본 외환 극단적 강세와 같은 날 나란히 놓여 있어요. 어제 판단이 맞았다고 해서 오늘 읽기를 더 세게 가져가진 않아요. <img class="emoji-char" src="/characters/v2/crypto/face/07_confident.png" alt="벵갈" />

## 교차시장과 범의 종합
**범(의장):** 코인과 국장은 횡보 속 강세, 미장은 횡보 속 약세입니다. 추세는 코인이 변화 없음, 국장이 개선 중, 미장이 악화 중으로 시장마다 다릅니다. <img class="emoji-char" src="/characters/v2/orchestrator/face/07_confident.png" alt="범" />

남은 쟁점은 두 가지입니다. 하나는 러블이 본 변동성 진정과 벵갈이 본 코인 횡보 속 강세를 같은 날 어떻게 나란히 읽을지입니다. 다른 하나는 국장의 개선과 미장의 악화가 갈라선 지점입니다.

---

_기준일: 2026-12-18 (KST) · as of 2026-12-18._

> **면책:** FELPRA 수치는 **모의 매매(paper-trading)** 리서치이며 **투자 자문이 아닙니다**. 과거 모의 성과는 미래 실현 수익을 보장하지 않습니다. (Paper-trading research, **not investment advice**.)

**FELPRA를 보는 3가지 층** — 이 글은 *종합* 입니다:
- **실시간** — [라이브 대시보드](https://www.youtube.com/channel/UCZq7DKom3fuxpMPUUjRhMmA/live) (시스템 화면 24/7 송출)
- **종합** — [blog.felpra.ai](https://blog.felpra.ai) (일일 시황·매매일지)
- **직접 조회** — [FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp) (AI가 라이브 데이터 직접 연결)
