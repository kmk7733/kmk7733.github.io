// Footnotes ([^1] in Markdown) for the bilingual "book" pages.
// The Korean and English versions of a post are rendered on the same page, so their
// footnote ids would collide. This prefixes every id and in-page link in *.en.md files
// with "en-", and gives each language its own (screen-reader only) footnote heading.

const visit = (node, fn) => {
  fn(node);
  for (const child of node.children ?? []) visit(child, fn);
};

export default function rehypeFootnotes() {
  return (tree, file) => {
    const path = String(file.path ?? file.history?.[0] ?? '');
    const en = path.endsWith('.en.md');
    const prefix = en ? 'en-' : '';

    visit(tree, (node) => {
      if (node.type !== 'element') return;
      const p = node.properties ?? {};

      if (prefix) {
        if (typeof p.id === 'string') p.id = prefix + p.id;
        if (typeof p.href === 'string' && p.href.startsWith('#')) p.href = '#' + prefix + p.href.slice(1);
        if (Array.isArray(p.ariaDescribedBy)) p.ariaDescribedBy = p.ariaDescribedBy.map((x) => prefix + x);
      }

      if (node.tagName === 'h2' && p.id === prefix + 'footnote-label') {
        node.children = [{ type: 'text', value: en ? 'Notes' : '주석' }];
      }
    });
  };
}
