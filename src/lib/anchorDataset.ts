// 원장 앵커 페이지의 Dataset JSON-LD 보완 (2026-11-29 — Search Console 'Dataset.description 누락' 등).
//
// 앵커 페이지(src/pages/anchors/<day>[-en].astro)는 맥미니 ledger_anchor_publisher 가 만든다.
// 게시기가 내는 anchorLd 에는 name·dateCreated·inLanguage·felpra:anchor 만 있어 Google 이
// description(필수)·creator·license 를 누락으로 본다. 여기서 페이지에 실제로 보이는 값만으로 채운다.
// 페이지에 연결하는 것은 scripts/anchor_ld.mjs(prebuild)가 한다 — 게시기를 고치지 않아도 새 앵커가 따라온다.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://blog.felpra.ai';
const ORG = { '@type': 'Organization', name: 'FELPRA', url: 'https://felpra.ai' };
// 실제 이용 조건 = FELPRA 이용약관(데이터 재배포·대량 수집 제한 포함). 오픈 라이선스를 선언하지 않는다.
const TERMS = 'https://felpra.ai/terms';

type AnchorLd = Record<string, any>;

export function anchorDataset(ld: AnchorLd): AnchorLd {
  const a = ld['felpra:anchor'] ?? {};
  const day: string | undefined = a.anchor_day;
  if (!day) return ld; // 앵커 정보가 없으면 손대지 않는다
  const en = ld.inLanguage === 'en';
  const hash: string = a.latest_chain_hash ?? '';
  const first: string | undefined = a.chain_first_day;
  const range = first ? `${first} ~ ${day}` : day;

  const description = en
    ? `Weekly integrity anchor of the FELPRA prediction ledger (${range}). Publishes the latest chain hash ${hash}, ` +
      `the anchor text file, its OpenTimestamps Bitcoin timestamp proof (.ots) and a CSV snapshot of the hash chain ` +
      `at anchor time. Anyone can recompute the chain from raw ledger rows with the recipe returned by MCP get_ledger_integrity and compare.`
    : `FELPRA 예측 원장(${range})의 주간 무결성 앵커. 최신 체인 해시 ${hash} 와 앵커 텍스트 파일, ` +
      `OpenTimestamps 비트코인 타임스탬프 증명(.ots), 앵커 시점 해시체인 CSV 스냅샷을 공개한다. ` +
      `MCP get_ledger_integrity 의 recipe 로 원장 원시 행에서 체인을 재계산해 누구나 대조할 수 있다.`;

  // 실제로 배포되는 파일만 distribution 에 싣는다.
  const files: Array<[string, string]> = [
    [`anchor_${day}.txt`, 'text/plain'],
    [`anchor_${day}.txt.ots`, 'application/octet-stream'],
    [`prediction_ledger_chain_${day}.csv`, 'text/csv'],
  ];
  const distribution = files
    .filter(([f]) => existsSync(join(process.cwd(), 'public', 'anchors', f)))
    .map(([f, fmt]) => ({ '@type': 'DataDownload', encodingFormat: fmt, contentUrl: `${SITE}/anchors/${f}` }));

  const { 'felpra:anchor': anchor, ...base } = ld;
  return {
    ...base,
    description,
    url: `${SITE}/anchors/${day}${en ? '-en' : ''}/`,
    ...(hash ? { identifier: hash } : {}),
    ...(first ? { temporalCoverage: `${first}/${day}` } : {}),
    creator: ORG,
    publisher: ORG,
    license: TERMS,
    isAccessibleForFree: true,
    ...(distribution.length ? { distribution } : {}),
    'felpra:anchor': anchor,
  };
}
