// 2026-12-14 국장 매매일지(한영) 형식 복구 — 옛 2026-12-10 일지와 같은 화면, 숫자는 공개 CSV 에서 다시 계산해 대조.
//
//   node --test tests/journal_layout_2026_12_14.test.mjs      (빌드 없음 · 의존성 없음)
//
// (1) 탭 위 롱·숏 마감 비교 + 종합 회고  (2) 탭 안 핵심 요약 · 지표 · 본전 기준
// (3) 캐릭터 회고 · 다음을 위해 · 전량 분포 · CSV · MCP  (4) 대표 거래 = 결과 | 종목명(코드) | 손익(둘째 자리) | 보유 | 진입→청산
// (5) 기준 · 안내 · 정정 기록 맨 아래 · 주소 · 정정일 · 앵커 유지 · 숏 준비 중(0건 단정 · 개별 행 없음) · 트랙레코드 · 내부 이름 없음.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const J = path.join(ROOT, 'src/content/journal');
const CSV = path.join(ROOT, 'public/data/journal/2026-12-14-kr-mapflow.csv');
const md = (en) => fs.readFileSync(path.join(J, `2026-12-14-kr-mapflow-journal${en ? '-en' : ''}.md`), 'utf8');

const csvText = fs.readFileSync(CSV, 'utf8');
const [HEAD, ...LINES] = csvText.trimEnd().split('\n');
const ROWS = LINES.map((l) => {
  const [symbol, pnl, hours, entry, exit] = l.split(',');
  return { symbol, raw: pnl, pnl: Number(pnl), hours, entry: new Date(entry), exit: new Date(exit) };
});

const sgn = (v) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`;
const kst = (d) => {
  const k = new Date(d.getTime() + 9 * 3600e3);
  const p = (n) => String(n).padStart(2, '0');
  return `${p(k.getUTCMonth() + 1)}-${p(k.getUTCDate())} ${p(k.getUTCHours())}:${p(k.getUTCMinutes())}`;
};

// 표본 = 마감 501건 전량 (비용 차감 뒤)
const pnls = ROWS.map((r) => r.pnl).sort((a, b) => a - b);
const wins = pnls.filter((p) => p > 0);
const losses = pnls.filter((p) => p < 0);
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const aw = sum(wins) / wins.length;
const al = -sum(losses) / losses.length;
const q = (p) => pnls[Math.min(pnls.length - 1, Math.floor(p * pnls.length))];
const S = {
  n: pnls.length, wins: wins.length, losses: losses.length, flat: pnls.length - wins.length - losses.length,
  winRate: (Math.round((wins.length / pnls.length) * 1000) / 10).toFixed(1),
  exp: sgn(sum(pnls) / pnls.length), aw: sgn(aw), al: sgn(-al),
  pf: (sum(wins) / -sum(losses)).toFixed(2), rr: (aw / al).toFixed(2),
  beWr: `${((al / (aw + al)) * 100).toFixed(1)}%`, beRr: ((pnls.length - wins.length) / wins.length).toFixed(2),
  best: sgn(pnls.at(-1)), worst: sgn(pnls[0]),
  dist: [pnls[0], q(0.25), q(0.5), q(0.75), pnls.at(-1)].map(sgn),
};

// 대표 거래 종목명 — 옛 국장 일지가 같은 원천(symbol_master)으로 이미 실은 이름 (모르면 코드만)
const NAMES = {
  '053800': ['안랩', 'Anraep'], '298380': ['에이비엘바이오', 'Eibielbaio'], '475830': ['오름테라퓨틱', 'Oreumterapyutik'],
  '141080': ['리가켐바이오', 'Rigakembaio'], '214430': ['아이쓰리시스템', 'Aisseurisiseutem'],
  '124500': ['아이티센글로벌', 'Aitisengeullobeol'], '090710': ['휴림로봇', 'Hyurimrobot'],
  '000240': ['한국앤컴퍼니', 'Hangugaenkeompeoni'], '006650': ['대한유화', 'Daehanyuhwa'],
  '006800': ['미래에셋증권', 'Miraeesetjeunggwon'],
};

describe('공개 CSV 는 그대로', () => {
  test('501행 · 5열 · 행별 원정밀도 · 글의 건수와 같음', () => {
    assert.equal(HEAD, 'symbol,pnl_pct_after_costs,holding_hours,entry_kst,exit_kst');
    assert.equal(ROWS.length, 501);
    for (const l of LINES) assert.equal(l.split(',').length, 5, l);
    assert.ok(ROWS.filter((r) => /\.\d{6,}/.test(r.raw)).length > 400, '손익률이 반올림되지 않았다');
    assert.equal(ROWS.find((r) => r.symbol === '053800' && r.pnl > 0).raw, '16.37773420479303');
    assert.deepEqual([S.n, S.wins, S.losses, S.flat], [501, 131, 370, 0]);
    for (const en of [false, true]) {
      const m = md(en);
      assert.match(m, /^\s+closed_trades: 501$/m);
      assert.match(m, /^\s+wins: 131$/m);
      assert.match(m, /^\s+losses: 370$/m);
      assert.match(m, /^\s+win_rate_pct: 26\.1$/m);
      assert.match(m, /^\s+avg_pnl_pct: -0\.394$/m);
      assert.match(m, new RegExp(`^\\s+profit_factor: ${S.pf}$`, 'm'));
      assert.match(m, new RegExp(`^\\s+payoff_ratio: ${S.rr}$`, 'm'));
    }
  });
});

for (const en of [false, true]) {
  const L = en ? 'en' : 'ko';
  describe(`2026-12-14 국장 매매일지 (${L})`, () => {
    const m = md(en);
    const body = m.split(/^---$/m).slice(2).join('---');

    test('주소 · 대응 글 · 정정일 · 갱신 시각 유지', () => {
      assert.match(m, en ? /^altUrl: \/journal\/2026-12-14-kr-mapflow-journal\/$/m : /^altUrl: \/journal\/2026-12-14-kr-mapflow-journal-en\/$/m);
      assert.match(m, /^updated: 2026-12-14T20:\d{2}:\d{2}\+09:00$/m);
      assert.match(m, /^date: 2026-12-14T17:00:00\+09:00$/m);
      assert.match(m, en ? /^> \*\*2026-12-14 correction\*\*: Re-checked against the first public run/m : /^> \*\*2026-12-14 정정\*\*: 첫 공개 회차/m);
      assert.match(m, en ? /The URL is unchanged\.\n$/ : /주소는 그대로입니다\.\n$/, '정정 기록이 글 맨 끝');
    });

    test('순서: 비교 → 종합 회고 → 탭(요약 · 지표 · 회고 · 다음을 위해 · 대표 거래 · 분포 · CSV/MCP) → 숏 → 기준 · 안내 · 정정', () => {
      const order = en
        ? ['## Long vs short — closed trades', '### Overall recap (long and short not combined)', '<div class="ls-tabs">',
          '## Key takeaways', '### Metrics', '## Recap', '## For next time', '### Notable trades (top 5 wins · top 5 losses)',
          '_P&L distribution (all 501 closed long trades, after costs):', '**Full data**', '<div class="ls-panel ls-panel-short">',
          '\n---\n\n> Data as of 2026-12-14', '> **2026-12-14 correction**']
        : ['## 롱·숏 마감 비교', '### 종합 회고 (롱·숏 합산 아님)', '<div class="ls-tabs">', '## 핵심 요약', '### 지표',
          '## 마감 회고', '## 다음을 위해', '### 대표 거래 (이익 상위 5 · 손실 상위 5)',
          '_손익 분포 (롱 청산 501건 전량 기준, 비용 차감 뒤):', '**전체 데이터**', '<div class="ls-panel ls-panel-short">',
          '\n---\n\n> 기준: KST 2026-12-13 17:00:00', '> **2026-12-14 정정**'];
      const at = order.map((s) => body.indexOf(s));
      assert.ok(at.every((i) => i >= 0), JSON.stringify(order.filter((_, k) => at[k] < 0)));
      assert.deepEqual(at, [...at].sort((a, b) => a - b));
      assert.ok(body.startsWith(`\n\n${order[0]}\n`), '본문 첫 줄 = 비교 표 (긴 안내는 위에 없음)');
    });

    test('앵커: 기존 제목 그대로', () => {
      const heads = [...body.matchAll(/^#{2,3} .+$/gm)].map((x) => x[0]);
      const kept = en ? ['## Key takeaways', '## Recap', '## For next time', '### Notable trades (top 5 wins · top 5 losses)']
        : ['## 핵심 요약', '## 마감 회고', '## 다음을 위해', '### 대표 거래 (이익 상위 5 · 손실 상위 5)'];
      for (const h of kept) assert.equal(heads.filter((x) => x === h).length, 1, h);
      assert.ok(body.includes('id="ls-tab-long"') && body.includes('id="ls-tab-short"'));
    });

    test('(1) 롱·숏 마감 비교 · 종합 회고 — 숏은 준비 중', () => {
      const soon = en ? 'Coming soon' : '준비 중';
      const rows = en
        ? [`| Closed trades | ${S.n} | ${soon} |`, `| Win rate | ${S.winRate}% | ${soon} |`, `| Payoff ratio | ${S.rr} | ${soon} |`, `| Profit factor | ${S.pf} | ${soon} |`]
        : [`| 마감 건수 | ${S.n}건 | ${soon} |`, `| 승률 | ${S.winRate}% | ${soon} |`, `| 손익비 | ${S.rr} | ${soon} |`, `| 프로핏팩터 | ${S.pf} | ${soon} |`];
      for (const r of rows) assert.ok(body.includes(r), r);
      assert.ok(body.includes(en
        ? `- **Long**: ${S.n} closed trades · win rate ${S.winRate}% · payoff ratio ${S.rr} · profit factor ${S.pf} — below 1.00, so total losses exceeded total gains in this window.`
        : `- **롱**: 마감 ${S.n}건 · 승률 ${S.winRate}% · 손익비 ${S.rr} · 프로핏팩터 ${S.pf} — 1.00 보다 낮아 이 기간에는 손실 합이 이익 합보다 컸습니다.`));
      const short = body.split('<div class="ls-panel ls-panel-short">')[1].split('</div>')[0];
      assert.ok(short.includes(en ? 'coming soon' : '준비 중'));
      assert.equal((short.match(/\| — \| — \|/g) ?? []).length, 7);
      assert.doesNotMatch(short, /\d|<tr/, '숏 탭: 수치 · 0건 · 개별 행 없음');
      assert.doesNotMatch(body, en ? /0 short trades/ : /숏[^\n]*0건/);
    });

    test('(2) 핵심 요약 · 지표 · 본전 기준 = CSV 전량에서 다시 계산한 값', () => {
      const lines = en
        ? [`- **${S.n} closed long trades**, win rate **${S.winRate}%**, expectancy **${S.exp}** per trade — all after costs.`,
          `- Profit factor **${S.pf}** · avg win **${S.aw}** vs avg loss **${S.al}** (R:R **${S.rr}**).`,
          `- Best **${S.best}** / worst **${S.worst}** — every closed trade counted, losses included.`,
          `| Closed trades | ${S.n} (${S.wins}W / ${S.losses}L / ${S.flat} flat) | |`, `| Win rate | ${S.winRate}% | ${S.beWr} |`,
          `| Payoff ratio (avg win ÷ avg loss) | ${S.rr} | ${S.beRr} |`, `| Expectancy / trade | ${S.exp} | 0% |`,
          `| Profit factor | ${S.pf} | 1.00 |`, `| Avg win / avg loss | ${S.aw} / ${S.al} | |`, `| Best / worst | ${S.best} / ${S.worst} | |`]
        : [`- **롱 청산 ${S.n}건**, 승률 **${S.winRate}%**, 건당 기대손익 **${S.exp}** — 모두 비용 차감 뒤.`,
          `- 프로핏팩터 **${S.pf}** · 평균이익 **${S.aw}** vs 평균손실 **${S.al}** (손익비 **${S.rr}**).`,
          `- 최고 **${S.best}** / 최저 **${S.worst}** — 마감 거래 전량 집계, 손실 포함.`,
          `| 마감 거래 | ${S.n}건 (승 ${S.wins} / 패 ${S.losses} / 보합 ${S.flat}) | |`, `| 승률 | ${S.winRate}% | ${S.beWr} |`,
          `| 손익비 (평균이익 ÷ 평균손실) | ${S.rr} | ${S.beRr} |`, `| 건당 기대손익 | ${S.exp} | 0% |`,
          `| 프로핏팩터 | ${S.pf} | 1.00 |`, `| 평균이익 / 평균손실 | ${S.aw} / ${S.al} | |`, `| 최고 / 최저 | ${S.best} / ${S.worst} | |`];
      for (const l of lines) assert.ok(body.includes(l), l);
      assert.deepEqual([S.exp, S.aw, S.al, S.beWr, S.beRr, S.best, S.worst], ['-0.39%', '+1.30%', '-0.99%', '43.3%', '2.82', '+16.38%', '-10.24%']);
    });

    test('(3) 캐릭터 회고 · 분포(전량, 표본 정의) · CSV · MCP 링크', () => {
      const cname = en ? 'Kosho' : '코숏';
      assert.ok(body.includes(`alt="${cname}"`));
      const [mn, p25, p50, p75, mx] = S.dist;
      assert.ok(body.includes(en
        ? `_P&L distribution (all 501 closed long trades, after costs): min ${mn} · P25 ${p25} · median ${p50} · P75 ${p75} · max ${mx}_`
        : `_손익 분포 (롱 청산 501건 전량 기준, 비용 차감 뒤): 최소 ${mn} · P25 ${p25} · 중앙값 ${p50} · P75 ${p75} · 최대 ${mx}_`));
      assert.deepEqual(S.dist, ['-10.24%', '-1.03%', '-0.47%', '+0.02%', '+16.38%']);
      assert.ok(body.includes('(/data/journal/2026-12-14-kr-mapflow.csv)'));
      assert.ok(body.includes('[FELPRA MCP](https://github.com/felpra-ai/felpra-trading-mcp)'));
    });

    test('(4) 대표 거래 표 — 이익 5 · 손실 5 · 종목명(코드) · 손익 둘째 자리 · 보유 · KST', () => {
      const head = en
        ? '<thead><tr><th>Result</th><th>Symbol</th><th>P&L after costs</th><th>Held</th><th>Entry → Exit (KST)</th></tr></thead>'
        : '<thead><tr><th>결과</th><th>종목</th><th>손익(비용 차감 뒤)</th><th>보유</th><th>진입 → 청산 (KST)</th></tr></thead>';
      assert.ok(body.includes(head));
      const top = [...ROWS].filter((r) => r.pnl > 0).sort((a, b) => b.pnl - a.pnl).slice(0, 5);
      const bot = [...ROWS].filter((r) => r.pnl < 0).sort((a, b) => a.pnl - b.pnl).slice(0, 5);
      const want = [...top, ...bot].map((r) => {
        const win = r.pnl > 0;
        const nm = NAMES[r.symbol]?.[en ? 1 : 0];
        const held = ((r.exit - r.entry) / 3600e3).toFixed(2);
        return `<tr class="${win ? 't-win' : 't-loss'}"><td class="res">${win ? (en ? 'win' : '이익') : (en ? 'loss' : '손실')}</td>`
          + `<td>${nm ? `${nm}(${r.symbol})` : r.symbol}</td><td class="pnl">${sgn(r.pnl)}</td><td>${held}h</td>`
          + `<td>${kst(r.entry)} → ${kst(r.exit)}</td></tr>`;
      }).join('');
      assert.ok(body.includes(`<tbody>${want}</tbody>`), want);
      // 화면 손익은 둘째 자리 — 옛 표의 여섯째 자리(+16.377734%) 같은 값이 남지 않는다 (회고 문장의 -0.394% 는 기존 글 그대로)
      assert.doesNotMatch(body, /\d\.\d{4,}%/);
      if (en) assert.doesNotMatch(body.split('ls-panel-short')[0], /[가-힣]/);
    });

    test('노출 금지: 트랙레코드 · 내부 이름 · 비공개 필드', () => {
      assert.doesNotMatch(m, /track-record|트랙\s?레코드|track record/i);
      const visible = m.replace(/\]\([^)]*\)/g, '')
        .replace(/^\s*(altUrl|policy_version|source|ogImage|public_from):.*$/gm, '')
        .replace(/\/[\w/.-]*mapflow[\w/.-]*/g, '');
      assert.doesNotMatch(visible, /mapflow|signal_engine|cutover|엔진|\bengine\b|ss-v1|short-display|short_status/i);
      assert.doesNotMatch(m, /trade_id|entry_price|exit_price|gross|pnl_pct_before_costs/i);
    });
  });
}
