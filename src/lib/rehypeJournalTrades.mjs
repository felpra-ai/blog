import rehypeRaw from "rehype-raw";

// Upgrade only public, post-cutover long journals with their own five-column export.
const asset = /^\/data\/journal\/(\d{4}-\d{2}-\d{2}-(?:crypto|kr|us)-mapflow)\.csv$/;
const el = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });
const txt = value => ({type: 'text', value});
const has = (node, cls) => node?.properties?.className?.includes(cls);
const textOf = node => node?.type === 'text' ? node.value : (node?.children ?? []).map(textOf).join('');
const cell = (tagName, value) => el(tagName, {}, [txt(value)]);
export function rehypeJournalTrades() {
  return (tree, file) => {
    const slug = String(file.path ?? '').split(/[\\/]/).at(-1)?.match(/^(\d{4}-\d{2}-\d{2}-(?:crypto|kr|us)-mapflow)-journal(-en)?\.md$/);
    if (!slug) return;
    const en = Boolean(slug[2]);
    const walk = node => {
      if (!has(node, 'ls-panel-long')) {
        (node.children ?? []).forEach(walk);
        return;
      }
      const children = node.children;
      const ci = children.findIndex(n => n.tagName === 'p' && n.children?.some(a => a.tagName === 'a' && asset.exec(a.properties.href)?.[1] === slug[1]));
      if (ci < 0) return;
      const p = children[ci];
      const url = p.children.find(a => a.tagName === 'a' && asset.exec(a.properties.href)?.[1] === slug[1]).properties.href;
      const ti = children.slice(0, ci).findLastIndex(n => n.tagName === 'table');
      const hi = children.slice(0, ti).findLastIndex(n => /^h[23]$/.test(n.tagName));
      if (ti < 0 || hi < 0 || !/^(?:대표 거래|Notable trades|Representative trades)/i.test(textOf(children[hi]))) return;
      const table = children[ti];
      const head = table.children.find(n => n.tagName === 'thead')?.children.find(n => n.tagName === 'tr');
      const body = table.children.find(n => n.tagName === 'tbody');
      const columnCount = head?.children.filter(n => n.tagName === 'th').length;
      if (!body || ![4, 5].includes(columnCount)) return;
      table.properties.className = [...new Set([...(table.properties.className ?? []), 'trades'])];
      if (columnCount === 4) {
        head.children.unshift(cell('th', en ? 'Result' : '결과'));
        for (const tr of body.children.filter(n => n.tagName === 'tr')) {
          const pnl = tr.children.filter(n => n.tagName === 'td')[1];
          const n = Number(textOf(pnl).trim().replace(/%$/, '').replace('−', '-'));
          if (!Number.isFinite(n)) continue;
          const kind = n > 0 ? 0 : n < 0 ? 1 : 2;
          const result = cell('td', (en ? ['Win','Loss','Flat'] : ['이익','손실','보합'])[kind]);
          result.properties.className = ['res'];
          pnl.properties.className = ['pnl'];
          pnl.children = [txt((n > 0 && n.toFixed(2) !== '0.00' ? '+' : '') + (Math.abs(n) < .005 ? '0.00' : n.toFixed(2)) + '%')];
          tr.children.unshift(result);
          if (kind < 2) tr.properties.className = [kind === 0 ? 't-win' : 't-loss'];
        }
      }
      const mcp = p.children.find(n => n.tagName === 'a' && n.properties.href === 'https://github.com/felpra-ai/felpra-trading-mcp');
      if (mcp) p.children = [txt(en ? 'Related market context: ' : '관련 시장 정보: '), mcp];
      else children.splice(ci, 1);
      children.splice(ti, 1, el('div', { className: ['journal-trade-view'], dataJournalTrades: url }, [table]));
    };
    const parsed = rehypeRaw()(tree, file);
    walk(parsed);
    return parsed;
  };
}
