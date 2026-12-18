// Adds rel="sponsored nofollow noopener" to affiliate links (/go/...) and
// rel="noopener" + target="_blank" to other external links in Markdown content.
// UK advertising rules expect affiliate links to be clearly marked; the
// "sponsored" rel value also tells search engines they are paid links.

function walk(node, fn) {
  fn(node);
  if (node.children) node.children.forEach((child) => walk(child, fn));
}

export default function rehypeAffiliateLinks() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'a') return;
      const href = String(node.properties?.href ?? '');
      if (href.startsWith('/go/')) {
        node.properties.rel = ['sponsored', 'nofollow', 'noopener'];
        node.properties.target = '_blank';
        const cls = node.properties.className ?? [];
        node.properties.className = [...cls, 'buy-link'];
      } else if (/^https?:\/\//.test(href)) {
        node.properties.rel = ['noopener'];
        node.properties.target = '_blank';
      }
    });
  };
}
