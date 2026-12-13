# 参考渲染器 · 零依赖 JS 库（所有平台适配器的起点）

[aml.js](aml.js) —— AML 核心子集 → 标准 HTML5。零依赖、UMD、无构建、无全局污染。
任何平台（博客引擎、WordPress、邮件、文档站）适配 AML 的第一步：vendor 本文件或走 CDN。

## 三种引用方式

**1. CDN 直接引用**（jsDelivr，无需等 npm 发布，随时引用 GitHub 仓库）：

```html
<script src="https://cdn.jsdelivr.net/gh/bbroot/article-markup@main/renderers/reference/aml.js"></script>
<script>
  const { title, html } = AMLRender.render(amlSource, { accent: '#007AAA' });
</script>
```

**2. vendor 进项目**（内网/离线/私有系统）：

```bash
curl -o lib/aml.js https://raw.githubusercontent.com/bbroot/article-markup/main/renderers/reference/aml.js
```

```js
import { render } from './lib/aml.js';
// 或 CommonJS：const { render } = require('./lib/aml.js');
```

**3. npm 发布跟进**：`bbroot/article-markup` 正式发 npm 包后 `npm i @bbroot/aml`（仓库先 hand-roll，CDN 可用性不等 npm）。

## API

```js
render(amlSource, { accent = '#007AAA', baseClass = 'aml', template = null }) → { title, html }
```

- `title`：`# 标题` 的文本（给 `<title>` 标签用）
- `html`：`<article class="aml">…</article>` + 自带 `<style>`（可直接挂主题 CSS）
- `template`：注册表条目（[templates.json](templates.json)），`colors.accent` 自动覆盖 accent
- 语言无关：中文/英文/日文文章同一套语法；标点集由写作侧决定，渲染器不管标点

## 覆盖范围（核心子集）

| 已支持 | 未支持（平台适配器扩展） |
| --- | --- |
| 行内（加粗/高亮/下划线/删除线/代码/链接） | 微信合规约束（禁 flex/grid）→ wechat 渲染器 |
| 结构（# / ## / ### / > / 表格 / 列表 / ---） | 模板系统（21 套）→ wechat 渲染器 |
| 指令（note/pullquote/highlight/callout/quote/stat/toc/placeholder/author/signature/footer/progress/beforeafter/svgicon…） | 配色主题（20 组）→ wechat 渲染器 |
| 区块（timeline/steps/compare/checklist/columns/code/related） | SVG 指令（svgdiv/barchart/ring/reveal/stars）→ wechat 渲染器（平台合规清洗） |

**扩展原则**：平台适配器在 `render()` 之上加平台约束（微信加合规、博客加 CSS 变量），
核心解析逻辑不动——一套解析，多端渲染。

## 与微信渲染器的关系

参考渲染器 = 目标中立核心；[../wechat/README.md](../wechat/README.md) = 微信平台合规子集。
博客/站点/邮件适配器参照本文件扩展，不需要微信约束。
