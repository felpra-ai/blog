import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { parseTrades, tradePage, pageSize } from '../src/scripts/journalTrades.mjs';
const read = name => readFileSync(name, 'utf8');
const dir = 'public/data/journal';
const files = readdirSync(dir).filter(name => name.endsWith('-mapflow.csv'));
test('each approved CSV gives every eligible row exactly once across pages', () => {
  for (const file of files) {
    const rows = parseTrades(read(dir+'/'+file));
    const first = tradePage(rows);
    assert.equal(first.count, rows.length);
    assert.equal(first.rows.length, Math.min(pageSize, rows.length));
    const all = Array.from({length:first.pages},(_,page)=>tradePage(rows,{page}).rows).flat();
    assert.equal(new Set(all.map(x=>x.index)).size, rows.length);
    assert.ok(all.every((v,i)=>!i || Date.parse(v.exit) <= Date.parse(all[i-1].exit)));
    for (const [order,sign] of [['profit',-1],['loss',1]]) {
      const r = tradePage(rows,{order}).rows;
      assert.ok(r.every((v,i)=>!i || sign*(v.pnl-r[i-1].pnl)>=0));
    }
  }
});
test('search uses symbol or available name, trims input and clamps pages', () => {
  const rows = parseTrades(read(dir+'/2026-12-14-crypto-mapflow.csv'));
  assert.equal(rows.length,471);
  const row = rows.find(r=>r.symbol==='UP');
  row.label='슈퍼폼(UP)';
  for (const query of ['up',' 슈퍼폼 ']) assert.ok(tradePage(rows,{query,page:999}).count>0);
  assert.deepEqual(tradePage(rows,{query:'xxxx__none',page:2}),{rows:[],count:0,page:0,pages:1});
});
test('raw prices and IDs are not accepted as extra columns', () => {
  const csv=read(dir+'/2026-12-14-crypto-mapflow.csv');
  assert.throws(()=>parseTrades(csv.replace('holding_hours','price')));
  assert.throws(()=>parseTrades(csv.replace(/\n/,'\nwrong,row\n')));
});
if (process.env.CHECK_JOURNAL_DIST === '1') test('each built KO/EN journal has one table control in the long panel and no CSV link', () => {
  for(const file of files) for(const suffix of ['','-en']) {
    const html=read('dist/journal/'+file.replace('.csv','-journal')+suffix+'/index.html');
    const at = html.indexOf('data-journal-trades="/data/journal/'+file+'"');
    assert.ok(at>0 && at>html.indexOf('ls-panel ls-panel-long') && at<html.indexOf('ls-panel ls-panel-short'),file+suffix);
    assert.ok(!html.includes('href="/data/journal/'+file+'"'),file+suffix);
    assert.equal((html.match(/data-journal-trades="/g)||[]).length,1);
  }
  assert.ok(!read('dist/journal/2026-12-10-kr-journal/index.html').includes('data-journal-trades="/'));
});

test('language-specific metadata labels non-representative trades without changing trade fields', async () => {
  const { labelTrades } = await import('../src/scripts/journalTrades.mjs');
  const rows = parseTrades(read(dir+'/2026-12-14-crypto-mapflow.csv'));
  const metadata = JSON.parse(read(dir+'/2026-12-14-crypto-mapflow.names.json'));
  const ko = labelTrades(rows, metadata, 'ko');
  assert.equal(ko.length, 471);
  assert.ok(tradePage(ko,{query:'엑스알피'}).rows.some(r=>r.symbol==='XRP'));
  assert.ok(tradePage(ko,{query:'리플'}).rows.every(r=>r.symbol==='XRP'));
  assert.deepEqual(ko.map(({label,...row})=>row),rows);
  const en = labelTrades(rows, metadata, 'en');
  assert.ok(tradePage(en,{query:'리플'}).count === 0);
  assert.equal(labelTrades([{symbol:'ABC'}],{ABC:{ko:'Wrong(ZZZ)'}},'ko')[0].label,'ABC');
});
test('each existing journal’s name asset contains only names of published symbols', () => {
  for(const file of files) {
    const rows = parseTrades(read(dir+'/'+file));
    const symbols = new Set(rows.map(r=>r.symbol));
    const map = JSON.parse(read(dir+'/'+file.replace('.csv','.names.json')));
    assert.ok(Object.keys(map).length > symbols.size * .9,file);
    for(const [sym,labels] of Object.entries(map)) {
      assert.ok(symbols.has(sym),file+' '+sym);
      for(const [lang,label] of Object.entries(labels)) {
        assert.ok(['ko','en'].includes(lang) && typeof label==='string' && label.endsWith('('+sym+')'));
        if(lang==='en') assert.doesNotMatch(label,/[가-힣]/);
      }
    }
  }
});
