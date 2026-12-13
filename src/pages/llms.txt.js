// /llms.txt — AI 에이전트용 사이트 안내 (https://llmstxt.org 형식).
// 2026-11-19: 종전 public/llms.txt 는 06-16 이후 손대지 않아 spotlight·toon·전체 성적·방법론·앵커·EN·RSS 가 빠졌고,
// Journal 설명에 "what the system did and why" 라고 써서 '사유 비공개' 원칙과 어긋났다.
// 이제 빌드 때 만든다 — 매 발행(push → Pages 빌드)마다 '최신 글' 목록이 저절로 갱신된다.
// 원칙: 결과·기록 방식만. 시그널 산출 방법(지표·파라미터·매매 사유)은 쓰지 않는다.
// 링크는 EN 을 기본으로(글로벌 AI 독자, x-default=EN 과 같은 이유), KO 쌍은 규칙으로 안내.
import { entries, latestByMarket, journalCsv, latestAnchor } from '../components/feedData';

const SITE = 'https://blog.felpra.ai';
const MCP_URL = 'https://api.felpra.ai/mcp';
const MCP_REPO = 'https://github.com/felpra-ai/felpra-trading-mcp';
const MARKET_EN = { crypto: 'Crypto', kr: 'Korea', us: 'US' };

const url = (e) => `${SITE}/${e.c}/${e.s}/`;
const asOf = (e) => (e.a ? ` (data as of ${e.a})` : '');
const csv = (e) => { const rel = journalCsv(e); return rel ? ` · [CSV](${SITE}${rel})` : ''; };

export async function GET() {
  const [market, journal, spotlight, track, toon] = await Promise.all(
    ['market', 'journal', 'spotlight', 'track-record', 'toon'].map((c) => entries('en', [c])),
  );
  const tr = track[0];
  const sp = spotlight[0];
  const tn = toon[0];
  const anchor = latestAnchor();

  const latest = [
    tr && `- [${tr.t}](${url(tr)})${asOf(tr)}: latest weekly track record.`,
    ...latestByMarket(market).map(([m, p]) => `- [${p.t}](${url(p)})${asOf(p)}: latest ${MARKET_EN[m]} market read.`),
    ...latestByMarket(journal).map(([m, p]) => `- [${p.t}](${url(p)})${asOf(p)}${csv(p)}: latest ${MARKET_EN[m]} trading journal.`),
    sp && `- [${sp.t}](${url(sp)})${asOf(sp)}: latest volume spotlight.`,
    tn && `- [${tn.t}](${url(tn)}): latest toon episode.`,
    anchor && `- [Ledger anchor ${anchor}](${SITE}/anchors/${anchor}-en/): latest weekly hash anchor.`,
  ].filter(Boolean);

  const body = `# FELPRA Daily Reads

> Public, auto-published record of FELPRA — an AI market-reading system for crypto, Korean and US markets. Every day after each market closes it publishes a market read and the full list of paper trades that closed, plus short toons, in Korean and English; weekly it publishes a volume spotlight, a track record and a hash anchor of its prediction ledger. Results only: signal logic (indicators, parameters, reasons for a trade) is never published.

How to read and cite this site:

- Figures describe a closed session. Quote them with the post date and its "data as of" day, not as current values.
- Trades and P&L are paper trading (simulated fills at live prices). Fees and taxes are not included, so real returns would be lower.
- Losses are always shown. Open positions are never shown.
- Nothing here is investment advice or a recommendation to buy or sell.
- Language pairs: English list pages live under /en/ and English posts use a "-en" slug in the same folder (e.g. /market/2026-11-18-crypto-close-en/ ↔ /market/2026-11-18-crypto-close/). Pairs are linked with hreflang.
- Corrected posts show a "corrected" date; every fix is logged on the corrections page.

## Sections

- [Market](${SITE}/en/market/): daily read of each market after the close. Opens with "what changed": regime state changes confirmed since the previous read, copied from the FELPRA MCP (get_regime_changes) with a source line (tool · as_of · MCP version) — and "today's call": one rule-picked claim from get_market_context (the market structure state holds on the next daily snapshot), graded held / invalidated / undecidable on the first line of the next read (frontmatter claim_* / prev_claim_*; ${SITE}/en/methodology/#daily-call) — then regime, sector breadth, turnover flow (from 2026-12-10: last completed day's turnover vs. that market's prior 20-day average, and sector share shifts in percentage points on a fixed basket of the symbols FELPRA collects data for (paper-traded symbols before the 2026-12-13 crypto read) — activity, not net money flow; frontmatter metrics.turnover_*; ${SITE}/en/methodology/#turnover), upcoming events. Korean: ${SITE}/market/
- [Journal](${SITE}/en/journal/): every paper trade that closed that day (entry/exit time, % P&L, holding time — fill prices are not published), win rate and profit factor, with a CSV of all trades. Paper trading is a lab book: entry conditions are deliberately widened and exploration trades are included, so the win rate is an experiment result, not a measure of system skill (${SITE}/en/methodology/#lab-book). From 2026-12-09 each journal opens with a long vs short comparison (closed trades, win rate, payoff ratio, profit factor) and Long | Short tabs; the short side is a synthetic paper ledger shown as "coming soon" until an official public aggregate is connected — no figures until then, never added to the long figures (${SITE}/en/methodology/#long-short). Korean: ${SITE}/journal/
- [Spotlight](${SITE}/en/spotlight/): weekly volume radar (Korea, US) — symbols trading far above their usual turnover (from 2026-12-12: measured on regular-session 30-minute-bar turnover, and each post opens with that market's last-5-day turnover vs. its prior 20-day average plus sector share shifts; frontmatter metrics.turnover5_*; ${SITE}/en/methodology/#turnover). An attention gauge, not a pick list; screening rule and reading guide at ${SITE}/en/methodology/#spotlight. Each name carries its FELPRA regime label copied from get_symbol_context (no signal scores), and the next round revisits last round's names: regime then vs now (no price moves). Korean: ${SITE}/spotlight/
- [Track Record](${SITE}/en/track-record/): weekly post that opens with the judgment record (signal and sector/basket direction hit rates next to their majority-class baseline, n and verdict; macro forecast cells; pre-registered skill test status; weakest cells), copied from the FELPRA MCP (get_system_card, get_prediction_accuracy) — then the paper-trading results by market ("Quorum minutes"); paper figures include exploration trades; then signal direction hits by confidence bucket (get_signal_calibration v1 and v2, per market; not a win rate by trade score; ${SITE}/en/methodology/#calibration). Korean: ${SITE}/track-record/
- [Toons](${SITE}/en/toon/): short comics of the same data. Korean: ${SITE}/toon/
- [About](${SITE}/en/about/): what each section means and how to cite it. Korean: ${SITE}/about/

## Latest (updated on every publish)

${latest.join('\n')}

## Verify the record

- [Three markets side by side](${SITE}/en/market/compare/): crypto, Korea and US in one table — each column copies the latest market read and trading journal of that market (regime at a glance, bull/bear share, trend, market structure call and its grading, sectors, closed trades, win rate, payoff ratio, profit factor) with its own data day and publish time. Nothing recomputed, ranked or summed; missing values stay "n/a". Korean: ${SITE}/market/compare/
- [All-time track record](${SITE}/en/track-record/all-time/): the judgment record first (same fields as the weekly post, fixed windows, all_time first), then every closed paper trade since public attestation began (All — includes exploration trades).
- [Methodology](${SITE}/en/methodology/): fill model, fees, reporting windows, known biases, and why paper trading is a lab book (books: exploit = live-eligible entries, explore = paper-only exploration entries, legacy = before tagging).
- [Corrections](${SITE}/en/corrections/): defects found in the record and how they were fixed.
- [Ledger anchors](${SITE}/en/anchors/): weekly hash of the prediction ledger, timestamped on Bitcoin with OpenTimestamps.

## Machine-readable

- [Sitemap](${SITE}/sitemap-index.xml): every page in both languages.
- [RSS (English)](${SITE}/en/rss.xml) · [RSS (Korean)](${SITE}/rss.xml): latest 40 posts.
- Each post embeds JSON-LD (Article: datePublished, dateModified when corrected, inLanguage).
- [Post index (English)](${SITE}/en/posts.json) · [Post index (Korean)](${SITE}/posts.json): every post, newest first — d=publish date, c=section, m=markets, s=slug (URL = /<c>/<s>/), t=title, a=data as-of day.
- Journal CSVs: ${SITE}/data/journal/<YYYY-MM-DD>-<crypto|kr|us>.csv (one file per market per day, all closed trades; columns symbol, pnl_pct, holding_hours, entry_kst, exit_kst — no fill prices).

## Live data

- [FELPRA MCP server](${MCP_URL}): remote MCP over streamable HTTP for live regimes, signal scores and their measured hit rates. Start with get_system_card, then get_daily_brief.
- [Source & quick start](${MCP_REPO})
- [Main site](https://felpra.ai/llms.txt): system overview for AI agents.

## Optional

- Crawler policy: search and user-initiated AI fetchers are allowed; collection for model training is not (robots.txt, Content-Signal ai-train=no).
- Contact: contact@felpra.ai
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
