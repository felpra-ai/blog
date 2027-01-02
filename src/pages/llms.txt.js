// /llms.txt — AI 에이전트용 사이트 안내 (https://llmstxt.org 형식).
// 빌드 때 만들어 매 발행마다 '최신 호' 목록이 저절로 갱신된다. 링크는 EN 을 기본으로, KO 쌍은 규칙으로 안내한다.
import { archiveMonths, latestAnchor } from '../components/feedData';
import { ARCHIVED, endedOn } from '../lib/archive';
import { hrefOf, index } from '../lib/briefing';

const SITE = 'https://blog.felpra.ai';
const MCP_URL = 'https://api.felpra.ai/mcp';
const MCP_REPO = 'https://github.com/felpra-ai/felpra-trading-mcp';

export async function GET() {
  const { issues, claims } = index();
  const anchor = latestAnchor();
  const months = await archiveMonths('en');
  const n = Object.fromEntries(ARCHIVED.map((c) => [c, months.reduce((k, m) => k + (m.n[c] ?? 0), 0)]));
  const pending = claims.filter((c) => c.status === 'pending').length;

  const latest = issues.slice(0, 6).map((x) => `- [${x.display_id}: ${x.title.en}](${SITE}${hrefOf(x.issue, 'en')}): published ${x.when.published.en}. Korean: ${SITE}${hrefOf(x.issue, 'ko')}`);
  if (!latest.length) latest.push('- No issue has been published yet.');

  const body = `# FELPRA Daily Briefing

> A market briefing published twice a day in Korean and English by FELPRA, a public beta operated by an individual. It covers US, Asian and crypto markets and the macro backdrop. Public market numbers are explained in full, hypotheses are registered with fixed conditions, and every result is published whichever way it goes.

- AM issue: 08:00 KST, centred on the US close. PM issue: 16:30 KST, centred on the Asian close. Every day, weekends and holidays included.
- Issue ID: YYYY-MM-DD-AM or -PM by Korean date, shown as MMDD-AM.
- Korean page: ${SITE}/briefing/<YYYY-MM-DD>-<am|pm>/ · English page: the same path with -en
- An issue that could not be published is listed with the reason. It is never published later as if on time.

## Latest issues (updated on every publish)

${latest.join('\n')}

## Sections

- [Briefings](${SITE}/en/briefing/): every issue. Korean: ${SITE}/briefing/
- [Checks](${SITE}/en/checks/): every hypothesis registered in a briefing or posted on Threads, with its result (${pending} pending now). Korean: ${SITE}/checks/
- [Methodology](${SITE}/en/methodology/): how values are filled in, the five labels, how hypotheses are settled, what to keep in mind when reading. Korean: ${SITE}/methodology/
- [Archive](${SITE}/en/archive/): earlier formats, ended on ${endedOn()}. Korean: ${SITE}/archive/
- [About](${SITE}/en/about/): schedule, checking, how to cite. Korean: ${SITE}/about/
- [Where to start](https://felpra.ai/start/?lang=en): the four FELPRA channels (live stream on YouTube, short posts on Threads, these briefings, comics on Instagram) and what each is for. Korean: https://felpra.ai/start/

## Reading a briefing

Every block carries one of five labels. Do not merge them when quoting:

- Observation: a value received from FELPRA MCP, with its data time.
- Hypothesis: an expectation that has not been checked yet. Not an observed fact, not evidence of cause.
- Interpretation: our reading of observed values.
- Official schedule: a release confirmed in the issuing agency's own schedule. Not MCP data.
- News report: a short summary of a press report. Not observed by FELPRA.

Settling hypotheses (${SITE}/en/methodology/#briefing-checks):

- Each hypothesis has an ID shared with our Threads posts (HYP-<YYYYMMDD>-<market>-<topic>). Wording, check time and conditions are fixed at registration. Code decides the result, not a language model.
- Results: pending, supported, partly supported, refuted, unconfirmed, withdrawn. The first issue holding data from after the check time carries the result, once.
- Results may differ from the grading in the FELPRA prediction ledger. There is no combined success rate; do not compute one and attribute it to FELPRA.
- Bullish, neutral and bearish describe the current state. They are not forecasts, and each issue says how past states did as directions against a simple benchmark.
- Issues up to 1226-PM (December 26, 2026) also carry a "signal reliability" grade per market (high, normal, caution). It sums up that same check. It is not a probability and does not rate the briefing or its figures.

## How to cite

- Name the issue and give each value with its own data time (shown next to it, and in the verification block at the end of each issue). Markets in one issue can have different data times; intraday values are provisional.
- Macro positions (low, below the middle, in the middle, above the middle, high) describe the indicator itself: low volatility means volatility indexes are at a low level now, not that they are falling.
- Phrases such as "mostly up" say which way most listed names lean. They are not probabilities or accuracy figures.
- Nothing here is investment advice or a recommendation to buy or sell. Signal logic and engine values (scores, weights, intervals, sample sizes, coefficients) are never published.
- Corrected pages keep their address and show the date; both languages change together (${SITE}/en/corrections/).

## Archive

Published until ${endedOn()}, kept at the same addresses. Not current analysis. Changes made when archiving: ${SITE}/en/corrections/#archive

- [Market reads](${SITE}/en/market/) (${n.market}): regime, sector breadth and turnover after each close. [Three markets side by side](${SITE}/en/market/compare/) is fixed at the last data.
- [Spotlights](${SITE}/en/spotlight/) (${n.spotlight}): weekly list of symbols trading far above their usual turnover. Not a pick list.
- By month: ${SITE}/en/archive/<YYYY-MM>/

## Verify the record

- [Corrections](${SITE}/en/corrections/): what was wrong and how it was fixed.
- [Ledger anchors](${SITE}/en/anchors/)${anchor ? ` (latest ${anchor})` : ''}: weekly hash of the prediction ledger, timestamped on Bitcoin with OpenTimestamps.

## Machine-readable

- [Sitemap](${SITE}/sitemap-index.xml) · [RSS (English)](${SITE}/en/rss.xml) · [RSS (Korean)](${SITE}/rss.xml)
- [Post index (English)](${SITE}/en/posts.json) · [Post index (Korean)](${SITE}/posts.json): newest first. d=publish date, c=section ("briefing" for issues), m=markets, s=slug (URL = /<c>/<s>/), t=title, a=data day.
- Each page embeds JSON-LD (Article with datePublished, dateModified, and correction when corrected).

## Live data

- [FELPRA MCP server](${MCP_URL}): remote MCP over streamable HTTP. Start with get_system_card, then get_daily_brief. Each briefing ends with the data times and request IDs it was built from.
- [Source & quick start](${MCP_REPO})
- [Main site](https://felpra.ai/llms.txt): system overview for AI agents.

## Optional

- Crawler policy: search and user-initiated AI fetchers are allowed; collection for model training is not (robots.txt, Content-Signal ai-train=no).
- Contact: contact@felpra.ai
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
