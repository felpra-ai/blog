const header = 'symbol,pnl_pct_after_costs,holding_hours,entry_kst,exit_kst';
const stamp = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?\+09:00$/;
export const pageSize = 25;

export function parseTrades(source) {
  const [columns, ...lines] = source.trim().replace(/^\ufeff/, '').split(/\r?\n/);
  if (columns !== header) throw new Error('Unexpected public journal columns');
  return lines.map((line, index) => {
    const cols = line.split(',');
    const [symbol, rawPnl, rawHours, entry, exit] = cols;
    const pnl = Number(rawPnl), hours = Number(rawHours);
    if (cols.length !== 5 || !symbol || !rawPnl || !rawHours ||
        !Number.isFinite(pnl) || !Number.isFinite(hours) || hours < 0 ||
        !stamp.test(entry) || !stamp.test(exit) || !Number.isFinite(Date.parse(entry)) ||
        !Number.isFinite(Date.parse(exit)) || Date.parse(entry) > Date.parse(exit)) {
      throw new Error('Invalid public journal row');
    }
    return { symbol, pnl, hours, entry, exit, index };
  });
}

export function tradePage(rows, {query = '', order = 'recent', page = 0} = {}) {
  const fold = s => s.normalize('NFC').toLocaleLowerCase().replace(/\s+/gu, '');
  const q = fold(query);
  const recent = (a, b) => Date.parse(b.exit) - Date.parse(a.exit) || a.index - b.index;
  const filtered = rows.filter(r => fold(r.label ?? r.symbol).includes(q) || fold(r.symbol).includes(q));
  filtered.sort(order === 'profit' ? (a,b) => b.pnl - a.pnl || recent(a,b) :
    order === 'loss' ? (a,b) => a.pnl - b.pnl || recent(a,b) : recent);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const at = Math.max(0, Math.min(page, pages - 1));
  return { rows: filtered.slice(at * pageSize, (at + 1) * pageSize), count: filtered.length, page: at, pages };
}

const strings = {
  ko: ['대표 거래','전체 거래','종목 검색','정렬','최근 청산순','손익 높은순','손익 낮은순','이전','다음','불러오는 중…','거래를 불러오지 못했어. 다시 눌러줘.','일치하는 거래가 없어요.','이익','손실','보합','거래 보기'],
  en: ['Notable trades','All trades','Search symbols','Sort','Latest close','Highest P&L','Lowest P&L','Previous','Next','Loading…','Could not load trades. Select All trades to retry.','No matching trades.','Win','Loss','Flat','Trade view'],
};

export function labelTrades(rows, metadata, lang, fallback = new Map()) {
  return rows.map(row => {
    const pair = metadata && Object.hasOwn(metadata, row.symbol) ? metadata[row.symbol] : null;
    const preferred = pair?.[lang];
    const label = typeof preferred === 'string' && preferred.endsWith('(' + row.symbol + ')') ?
      preferred : fallback.get(row.symbol) ?? row.symbol;
    return {...row, label};
  });
}

export function initTradeView(root, lang, fetcher = fetch) {
  const en = lang === 'en';
  const s = strings[en ? 'en' : 'ko'];
  const table = root.querySelector('table');
  const body = table.tBodies[0];
  const original = [...body.children];
  const names = new Map(original.map(row => row.cells[1]?.textContent.trim()).filter(Boolean)
    .map(label => [label.match(/\(([^)]+)\)$/)?.[1] ?? label, label]));
  const make = (tag, text, props) => Object.assign(document.createElement(tag), {textContent: text}, props);
  const controls = make('div', '', {className:'journal-trade-controls'});
  const view = make('div','',{className:'journal-trade-buttons'});
  view.setAttribute('role','group'); view.setAttribute('aria-label',s[15]);
  const notable = make('button',s[0],{type:'button'});
  const all = make('button',s[1],{type:'button'});
  view.append(notable,all);
  const filters = make('div','',{className:'journal-trade-buttons'});
  const search = make('input','',{type:'search',placeholder:s[2]});
  const searchLabel = make('label',s[2]); searchLabel.append(search);
  const sort = make('select','');
  [['recent',s[4]],['profit',s[5]],['loss',s[6]]].forEach(([value,label]) => sort.add(make('option',label,{value})));
  const sortLabel = make('label',s[3]); sortLabel.append(sort);
  filters.append(searchLabel,sortLabel);
  const nav = make('div','',{className:'journal-trade-buttons journal-trade-nav'});
  const prev = make('button',s[7],{type:'button'}), next = make('button',s[8],{type:'button'});
  const count = make('span','',{className:'journal-trade-count'});
  count.setAttribute('role','status');
  nav.append(prev,count,next);
  const message = make('p','',{className:'journal-trade-message'}); message.setAttribute('role','status');
  controls.append(view,filters,message); root.prepend(controls); root.append(nav);
  let mode = 'notable', rows, request, page = 0;
  const pressed = () => {
    notable.setAttribute('aria-pressed',mode === 'notable' ? 'true' : 'false');
    all.setAttribute('aria-pressed',mode === 'all' ? 'true' : 'false');
  };
  const hideExtras = () => { filters.hidden = true; nav.hidden = true; };
  const shortTime = t => t.slice(5,16).replace('T',' ');
  function render() {
    const r = tradePage(rows,{query:search.value,order:sort.value,page});
    page = r.page;
    body.replaceChildren(...r.rows.map(x => {
      const kind = x.pnl > 0 ? 0 : x.pnl < 0 ? 1 : 2;
      const tr = make('tr','',{className:['t-win','t-loss',''][kind]});
      const pnl = (x.pnl >= .005 ? '+' : '') + (Math.abs(x.pnl) < .005 ? '0.00' : x.pnl.toFixed(2)) + '%';
      [s[12+kind],x.label,pnl,x.hours.toFixed(2)+'h',shortTime(x.entry)+' → '+shortTime(x.exit)]
        .forEach((v,i) => tr.append(make('td',v,{className:i===0?'res':i===2?'pnl':''})));
      return tr;
    }));
    message.textContent = r.count ? '' : s[11];
    count.textContent = (en ? r.count + ' trades' : r.count + '건') + ' · ' + (page+1) + '/' + r.pages;
    prev.disabled = page === 0; next.disabled = page + 1 >= r.pages;
    filters.hidden = false; nav.hidden = false;
  }
  function showNotable() {
    mode='notable'; pressed(); hideExtras(); message.textContent=''; body.replaceChildren(...original);
  }
  async function showAll() {
    mode='all'; pressed();
    if (rows) { render(); return; }
    message.textContent=s[9]; hideExtras();
    if (!request) request = (async () => {
      const url = root.dataset.journalTrades;
      const labels = (async () => {
        try {
          const data = await fetcher(url.replace(/\.csv$/, '.names.json'), {signal: AbortSignal.timeout(3000)});
          return data.ok ? await data.json() : null;
        } catch { return null; }
      })();
      const response = await fetcher(url);
      if (!response.ok) throw new Error('Journal unavailable');
      rows = labelTrades(parseTrades(await response.text()), await labels, en ? 'en' : 'ko', names);
      all.textContent = s[1] + ' (' + rows.length + ')';
    })().finally(() => {request=undefined;});
    try { await request; if (mode==='all') render(); }
    catch { if (mode==='all') {showNotable(); message.textContent=s[10];} }
  }
  notable.addEventListener('click',showNotable);
  all.addEventListener('click',showAll);
  [search,sort].forEach(control => control.addEventListener(control === search ? 'input' : 'change',() => { page=0; render(); }));
  prev.addEventListener('click',() => { page--; render(); });
  next.addEventListener('click',() => { page++; render(); });
  pressed(); hideExtras();
}
