// 洛谷 Markdown 扩展 + VS Code 预览行为
// 语法参考：https://help.luogu.com.cn/rules/academic/handbook/markdown

const BOXES = { info: '提示', success: '成功', warning: '警告', error: '错误' };

const el = (hName, className, children, hProperties = {}) => ({
  type: 'luoguElement',
  data: { hName, hProperties: { ...(className && { className }), ...hProperties } },
  children,
});
const text = (value) => ({ type: 'text', value });

/** bilibili:BV…、bilibili:av…（可带 ?page=2&t=30）或视频页完整链接 → 播放器地址 */
export function bilibiliSrc(url) {
  const match = url.match(/^(?:bilibili:|https?:\/\/(?:www\.)?bilibili\.com\/video\/)(BV[0-9A-Za-z]+|av\d+|\d+)\/?(?:\?(.*))?$/i);
  if (!match) return null;
  const [, id, query = ''] = match;
  const input = new URLSearchParams(query);
  const params = new URLSearchParams(/^bv/i.test(id) ? { bvid: id } : { aid: id.replace(/^av/i, '') });
  params.set('page', input.get('page') || input.get('p') || '1');
  if (input.get('t')) params.set('t', input.get('t'));
  params.set('autoplay', '0');
  return `https://player.bilibili.com/player.html?${params}`;
}

export function remarkLuogu() {
  return (tree, file) => {
    const source = String(file.value);
    const raw = (node) => source.slice(node.position.start.offset, node.position.end.offset);

    const transform = (node) => {
      // 正文里的 “:xxx” 不是指令，原样还原
      if (node.type === 'textDirective') return text(raw(node));

      if (node.type === 'leafDirective') {
        return { type: 'paragraph', children: [text(raw(node))] };
      }

      if (node.type === 'containerDirective') {
        const hasLabel = node.children[0]?.data?.directiveLabel;
        const label = hasLabel ? node.children[0].children : null;
        const body = hasLabel ? node.children.slice(1) : node.children;
        const attrs = node.attributes || {};
        if (node.name in BOXES) {
          const summary = el('summary', null, label || [text(BOXES[node.name])]);
          const content = el('div', ['luogu-box-body'], body);
          return el('details', ['luogu-box', `box-${node.name}`], [summary, content], 'open' in attrs ? { open: true } : {});
        }
        if (node.name === 'align') {
          const side = 'right' in attrs ? 'right' : 'center';
          return el('div', [`align-${side}`], body);
        }
        if (node.name === 'epigraph') {
          return el('blockquote', ['epigraph'], label ? [...body, el('footer', null, label)] : body);
        }
        return el('div', null, node.children);
      }

      if (node.type === 'image') {
        const src = bilibiliSrc(node.url);
        if (src) {
          return el('iframe', ['bilibili'], [], {
            src, title: node.alt || 'Bilibili 视频', allowFullScreen: true, loading: 'lazy',
          });
        }
      }

      // 单独成段的 $$…$$ 按独立公式显示
      if (node.type === 'paragraph' && node.children.length === 1) {
        const [child] = node.children;
        if (child.type === 'inlineMath' && raw(child).startsWith('$$')) {
          child.data.hProperties = { className: ['language-math', 'math-display'] };
        }
      }

      // 表格单元格只写 ^ 或 < 表示向上 / 向左合并（\^ 和 \< 保持原文）
      if (node.type === 'tableCell' && node.children.length === 1 && node.children[0].type === 'text') {
        const { value } = node.children[0];
        if ((value === '^' || value === '<') && !raw(node).includes('\\')) {
          node.data = { ...node.data, hProperties: { dataMerge: value === '^' ? 'up' : 'left' } };
        }
      }

      // 指向同目录其他 .md 文件的链接，改为对应的文章地址
      if (node.type === 'link') {
        const match = node.url.match(/^(?:\.\/)?([^/:?#]+)\.mdx?(#.*)?$/i);
        if (match) node.url = `../${match[1].toLowerCase()}/${match[2] || ''}`;
      }
      return node;
    };

    const walk = (parent) => {
      let tuack = false;
      const children = [];
      for (const child of parent.children) {
        if (child.type === 'leafDirective' && child.name === 'cute-table') {
          tuack = 'tuack' in (child.attributes || {});
          continue;
        }
        if (child.children) walk(child);
        if (tuack && child.type === 'table') {
          child.data = { ...child.data, hProperties: { className: ['tuack'] } };
        }
        tuack = false;
        children.push(transform(child));
      }
      parent.children = children;
    };
    walk(tree);
  };
}

/** 按 data-merge 标记设置 rowSpan / colSpan */
export function rehypeTableMerge() {
  const isCell = (n) => n.type === 'element' && (n.tagName === 'td' || n.tagName === 'th');
  const mergeSection = (section) => {
    const rows = section.children.filter((n) => n.tagName === 'tr');
    const grid = []; // grid[r][c] = 实际占据该位置的单元格
    rows.forEach((row, r) => {
      grid[r] = [];
      const kept = [];
      row.children.filter(isCell).forEach((cell, c) => {
        const direction = cell.properties?.dataMerge;
        const owner = direction === 'up' ? grid[r - 1]?.[c] : direction === 'left' ? grid[r][c - 1] : null;
        if (cell.properties) delete cell.properties.dataMerge;
        if (!owner) {
          grid[r][c] = { cell, row: r, col: c };
          kept.push(cell);
          return;
        }
        grid[r][c] = owner;
        if (r > owner.row) owner.cell.properties.rowSpan = r - owner.row + 1;
        if (c > owner.col) owner.cell.properties.colSpan = Math.max(owner.cell.properties.colSpan || 1, c - owner.col + 1);
      });
      row.children = kept;
    });
  };
  const walk = (node) => {
    if (node.tagName === 'thead' || node.tagName === 'tbody') return mergeSection(node);
    node.children?.forEach(walk);
  };
  return walk;
}

/** 代码块参数：```cpp line-numbers lines=6-9 */
export const codeMeta = {
  name: 'luogu-code-meta',
  pre(node) {
    if (/(^|\s)line-numbers(\s|$)/.test(this.options.meta?.__raw || '')) this.addClassToHast(node, 'line-numbers');
  },
  line(node, number) {
    const match = (this.options.meta?.__raw || '').match(/(?:^|\s)lines=(\d+)(?:-(\d+))?/);
    if (match && number >= +match[1] && number <= +(match[2] || match[1])) this.addClassToHast(node, 'highlighted');
  },
};
