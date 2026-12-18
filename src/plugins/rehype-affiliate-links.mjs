// Marks links in Markdown content:
// - affiliate links (/go/...) get rel="sponsored nofollow" (UK advertising rules
//   expect paid links to be identifiable; "sponsored" tells search engines too)
//   and the buy-link class;
// - tables get a "Rank" label on an empty first header, and each cell gets a
//   data-label so rows can stack as labelled cards on phones.
// Links open in the same tab (no target="_blank"), so nobody is moved to a new
// tab without warning.

function walk(node, fn, parent) {
  fn(node, parent);
  if (node.children) node.children.forEach((child) => walk(child, fn, node));
}

function text(node) {
  if (node.type === 'text') return node.value;
  return (node.children || []).map(text).join('');
}

export default function rehypeAffiliateLinks() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element') return;
      if (node.tagName === 'a') {
        const href = String(node.properties?.href ?? '');
        if (href.startsWith('/go/')) {
          node.properties.rel = ['sponsored', 'nofollow'];
          const cls = node.properties.className ?? [];
          node.properties.className = [...cls, 'buy-link'];
        }
      }
      if (node.tagName === 'table') {
        const cls = node.properties.className ?? [];
        node.properties.className = [...cls, 'stack'];
        // Explicit roles keep table semantics when CSS stacks the rows on phones.
        node.properties.role = 'table';
        walk(node, (n) => {
          if (n.type !== 'element') return;
          if (n.tagName === 'thead' || n.tagName === 'tbody') n.properties.role = 'rowgroup';
          if (n.tagName === 'tr') n.properties.role = 'row';
          if (n.tagName === 'th') n.properties.role = 'columnheader';
          if (n.tagName === 'td') n.properties.role = 'cell';
        });
        const rows = [];
        walk(node, (n) => { if (n.type === 'element' && n.tagName === 'tr') rows.push(n); });
        if (!rows.length) return;
        const heads = rows[0].children.filter((c) => c.type === 'element');
        const labels = heads.map((h, i) => {
          const t = text(h).trim();
          if (!t && i === 0) {
            h.children = [{ type: 'text', value: 'Rank' }];
            return 'Rank';
          }
          return t;
        });
        rows.slice(1).forEach((r) => {
          r.children.filter((c) => c.type === 'element').forEach((c, i) => {
            c.properties = c.properties || {};
            c.properties.dataLabel = labels[i] || '';
            if (/^price/i.test(labels[i] || '')) {
              if (heads[i]) { const hc = heads[i].properties.className ?? []; if (!hc.includes('price')) heads[i].properties.className = [...hc, 'price']; }
              const cc = c.properties.className ?? [];
              c.properties.className = [...cc, 'price'];
            }
          });
        });
      }
    });
  };
}
