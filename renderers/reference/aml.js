/*!
 * AML Reference Renderer v1.3.1
 * 新一代文章标记语法（Article Markup Language）· 参考渲染器（核心子集 → 标准 HTML5）
 * 目标中立：零依赖、无构建、无全局污染（UMD）。所有平台适配器的起点。
 * 规范：https://github.com/bbroot/article-markup/blob/main/spec/SPEC.md
 * 创始人 bbroot · MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AMLRender = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const inline = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/==(.+?)==/g, '<mark>$1</mark>')
    .replace(/\+\+(.+?)\+\+/g, '<u>$1</u>')
    .replace(/~~(.+?)~~/g, '<del>$1</del>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');

  const INLINE_DIRECTIVES = {
    note: (c) => `<aside class="aml-note">${inline(c)}</aside>`,
    pullquote: (c) => `<blockquote class="aml-pullquote">${inline(c)}</blockquote>`,
    highlight: (c) => `<section class="aml-highlight">${inline(c)}</section>`,
    callout: (c) => {
      const [kind, body] = c.split('|');
      return `<aside class="aml-callout aml-callout-${esc((kind || 'info').trim())}">${inline(body || c)}</aside>`;
    },
    quote: (c) => `<blockquote class="aml-quote">${c.split(/\n|\|/).map((s) => inline(s.trim())).filter(Boolean).join('<br>')}</blockquote>`,
    'quote-author': (c) => {
      const parts = c.split('|');
      const author = parts.length > 1 ? parts.pop() : '';
      const text = parts.join('|');
      return text
        ? `<blockquote class="aml-pullquote">${inline(text)}<footer class="aml-quote-author">—— ${esc(author)}</footer></blockquote>`
        : `<p class="aml-quote-author">${inline(c)}</p>`;
    },
    toc: (c) => `<nav class="aml-toc"><ol>${c.split('|').map((t) => `<li>${inline(t)}</li>`).join('')}</ol></nav>`,
    stat: (c) => `<p class="aml-stat">${inline(c)}</p>`,
    divider: () => '<hr class="aml-divider">',
    'divider-gradient': () => '<hr class="aml-divider aml-divider-gradient">',
    svgicon: (c) => {
      const [icon, label] = c.split('|');
      const icons = { check: '✓', star: '★', heart: '♥', bolt: '⚡', arrow: '→', dot: '●', info: 'ℹ', warn: '⚠', tip: '💡', rocket: '🚀', shield: '🛡', book: '📖', pen: '✎', eye: '👁', clock: '🕐', calendar: '📅', target: '◎', flag: '⚑', gear: '⚙', link: '🔗', code: '⌨', quote: '❝', image: '🖼', plus: '+', minus: '−', zap: '⚡' };
      return `<p class="aml-svgicon"><span class="aml-icon" aria-hidden="true">${icons[icon] || '●'}</span>${label ? inline(label) : ''}</p>`;
    },
    placeholder: (c) => {
      const [icon, body] = c.split('|');
      return `<section class="aml-placeholder"><span class="aml-icon">${esc(icon || '📎')}</span><p>${inline(body || '')}</p></section>`;
    },
    kicker: (c) => `<p class="aml-kicker">${inline(c)}</p>`,
    lead: (c) => `<p class="aml-lead">${inline(c)}</p>`,
    subtitle: (c) => `<p class="aml-subtitle">${inline(c)}</p>`,
    dateline: (c) => `<p class="aml-dateline">${inline(c)}</p>`,
    epigraph: (c) => `<p class="aml-epigraph">${inline(c)}</p>`,
    author: (c) => {
      const [name, bio] = c.split('|');
      return `<section class="aml-author"><strong>${esc(name)}</strong>${bio ? `<span>${inline(bio)}</span>` : ''}</section>`;
    },
    signature: (c) => `<p class="aml-signature">${inline(c)}</p>`,
    footer: (c) => `<footer class="aml-footer">${inline(c)}</footer>`,
    share: (c) => `<p class="aml-share">${inline(c)}</p>`,
    progress: (c) => {
      const [pct, label] = c.split('|');
      const p = Math.max(0, Math.min(100, parseFloat(pct) || 0));
      return `<div class="aml-progress"><div class="aml-progress-bar" style="width:${p}%"></div><span>${inline(label || p + '%')}</span></div>`;
    },
    'beforeafter': (c) => {
      const [before, after] = c.split('|');
      return `<section class="aml-beforeafter"><div class="aml-ba-col"><h4>改前</h4>${inline(before || '')}</div><div class="aml-ba-col"><h4>改后</h4>${inline(after || '')}</div></section>`;
    },
  };

  const FENCE_DIRECTIVES = {
    timeline: { item: (l) => { const [t, e] = l.split('|'); return `<div class="aml-tl-item"><time>${esc(t)}</time><p>${inline(e || '')}</p></div>`; } },
    steps: { item: (l) => { const [t, d] = l.split('|'); return `<li><strong>${esc(t)}</strong>${d ? `<span>${inline(d)}</span>` : ''}</li>`; }, wrap: (items) => `<ol class="aml-steps">${items}</ol>` },
    compare: { item: (l) => { const parts = l.split('||'); return `<div class="aml-cmp">${parts.map((p) => { const [t, b] = p.split('|'); return `<div><h4>${esc(t || '')}</h4>${inline(b || '')}</div>`; }).join('')}</div>`; } },
    checklist: { item: (l) => { const done = l.trim().startsWith('✓'); return `<li class="${done ? 'aml-done' : 'aml-todo'}">${inline(l.trim())}</li>`; }, wrap: (items) => `<ul class="aml-checklist">${items}</ul>` },
    columns: { item: (l) => { const [ratio, body] = l.split('|'); return `<div class="aml-col" style="flex:${parseFloat(ratio) || 1}">${inline(body || '')}</div>`; }, wrap: (items) => `<div class="aml-columns">${items}</div>` },
    code: { item: (l) => esc(l), wrap: (items, lang) => `<pre class="aml-code"><code${lang ? ` class="language-${esc(lang)}"` : ''}>${items.join('\n')}</code></pre>` },
    related: { item: (l) => { const [t, url] = l.split('|'); return `<li><a href="${esc(url || '#')}">${esc(t)}</a></li>`; }, wrap: (items) => `<ul class="aml-related">${items}</ul>` },
  };

  function render(md, opts) {
    const o = Object.assign({ accent: '#007AAA', baseClass: 'aml', template: null }, opts || {});
    // 模板：colors/sizes/spacing 覆盖默认（注册表见 templates.json）
    if (o.template) {
      if (o.template.accent) o.accent = o.template.accent;
      if (o.template.colors?.accent) o.accent = o.template.colors.accent;
    }
    const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let fence = null, fenceKind = '', buf = [], title = null;

    const flushFence = () => {
      const spec = FENCE_DIRECTIVES[fenceKind];
      if (!spec) { out.push(buf.join('\n')); }
      else if (fenceKind === 'code') {
        const lang = fence[0] && !/^[｜|]/.test(fence[0]) ? fence.shift() : '';
        out.push(spec.wrap(buf.map(spec.item).join(''), lang));
      } else out.push(spec.wrap ? spec.wrap(buf.map((l) => spec.item(l)).join('')) : buf.map((l) => spec.item(l)).join(''));
      fence = null; fenceKind = ''; buf = [];
    };

    for (const raw of lines) {
      const line = raw.trim();
      if (fence) {
        if (line === ':::') { flushFence(); continue; }
        buf.push(raw); continue;
      }
      if (line === ':::') continue;
      const fenceStart = line.match(/^::(\w+)$/);
      if (fenceStart) { fenceKind = fenceStart[1]; fence = true; continue; }
      const dir = line.match(/^::([\w-]+)\|(.*)$/);
      if (dir && INLINE_DIRECTIVES[dir[1]]) { out.push(INLINE_DIRECTIVES[dir[1]](dir[2])); continue; }
      if (line === '---') { out.push('<hr>'); continue; }
      if (line.startsWith('# ')) { title = inline(line.slice(2)); out.push(`<header class="aml-hero"><h1>${title}</h1></header>`); continue; }
      if (line.startsWith('## ')) { out.push(`<h2>${inline(line.slice(3))}</h2>`); continue; }
      if (line.startsWith('### ')) { out.push(`<h3>${inline(line.slice(4))}</h3>`); continue; }
      if (line.startsWith('> ')) { out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`); continue; }
      if (line.startsWith('|')) { out.push(renderTable(lines, lines.indexOf(raw))); continue; }
      if (line.startsWith('- ')) { out.push(`<ul><li>${inline(line.slice(2))}</li></ul>`); continue; }
      if (/^\d+\.\s/.test(line)) { out.push(`<ol><li>${inline(line.replace(/^\d+\.\s/, ''))}</li></ol>`); continue; }
      if (line === '') continue;
      out.push(`<p>${inline(line)}</p>`);
    }
    if (fence) flushFence();

    const style = `
.aml-hero{border-bottom:2px solid ${o.accent};margin-bottom:24px;padding-bottom:12px}
.aml-hero h1{margin:0;font-size:28px}
.aml h2{font-size:20px;margin:32px 0 12px}
.aml h3{font-size:16px;margin:24px 0 8px}
.aml p{margin:12px 0;line-height:1.8}
.aml-note{border-left:4px solid ${o.accent};background:#f6f8fa;padding:12px 16px;margin:16px 0;border-radius:0 8px 8px 0}
.aml-pullquote{font-size:20px;font-weight:600;text-align:center;margin:24px 0;color:${o.accent}}
.aml-quote-author{display:block;font-size:14px;font-weight:400;text-align:right;color:#888;margin-top:8px}
.aml-quote{border-left:4px solid ${o.accent};padding:8px 16px;color:#555;margin:16px 0}
.aml-stat{font-size:18px;font-weight:600;color:${o.accent};margin:16px 0}
.aml-progress{background:#eee;border-radius:99px;height:14px;position:relative;margin:12px 0}
.aml-progress-bar{background:${o.accent};border-radius:99px;height:100%}
.aml-toc{background:#f6f8fa;border-radius:8px;padding:12px 20px;margin:16px 0}
.aml-placeholder{border:1px dashed #bbb;border-radius:8px;padding:32px;text-align:center;color:#888;margin:24px 0}
.aml-beforeafter{display:flex;gap:16px;margin:16px 0}
.aml-beforeafter>div{flex:1;background:#f6f8fa;border-radius:8px;padding:12px}
.aml-columns{display:flex;gap:16px;margin:16px 0}
.aml-col{flex:1}
.aml-steps,.aml-checklist,.aml-related{padding-left:20px;margin:12px 0}
.aml-code{background:#f6f8fa;border-radius:8px;padding:12px 16px;overflow-x:auto;font-family:Consolas,monospace;font-size:13px}
.aml-footer{margin-top:32px;padding-top:12px;border-top:1px solid #e8e8e8;color:#888;font-size:13px}
.aml-signature{color:#888}`;
    return { title, html: `<article class="${o.baseClass}">${out.join('\n')}</article><style>${style}</style>` };
  }

  function renderTable(lines, start) {
    const rows = [];
    for (let i = start; i < lines.length && lines[i].trim().startsWith('|'); i++) {
      const cells = lines[i].trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
      rows.push(cells);
    }
    if (!rows.length) return '';
    const n = Math.max(...rows.map((r) => r.length));
    const pad = (r) => `<tr>${[...r, ...Array(n - r.length).fill('')].map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`;
    return `<table>${rows.map(pad).join('')}</table>`;
  }

  return { render, version: '1.3.0', esc, inline };
});
