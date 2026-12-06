# 博客引擎接入 · Hugo / Astro / Hexo / Next.js / Gatsby

博客引擎只需要**构建期预处理**：把 AML 文件渲染成 HTML，再交给模板系统。
AML 与 Markdown 的关系：AML 文件即内容源（`.aml`），构建期渲染成 HTML。

## 零依赖起步：vendor 参考渲染器

[../renderers/reference/aml.js](../renderers/reference/aml.js) 是零依赖 UMD JS 库，
任何构建管线直接引用：

```js
import { render } from './renderers/reference/aml.js';

const { title, html } = render(await fs.readFile('post.aml', 'utf8'), {
  accent: '#007AAA',
  baseClass: 'aml',
});
// html → 你的模板；title → <title> 标签
```

**CDN 直接引用**（jsDelivr，无需 npm 发布，随时引用 GitHub 仓库）：

```html
<script src="https://cdn.jsdelivr.net/gh/bbroot/article-markup@main/renderers/reference/aml.js"></script>
<script>
  const { title, html } = AMLRender.render(amlSource);
</script>
```

## 引擎适配表

| 引擎 | 接入方式 |
| --- | --- |
| **Astro** | `remark`-like 集成：把 `.aml` 文件在 `astro:build` 阶段用参考渲染器转成 `md`（或直接用 `Astro.glob` + 渲染器输出 HTML 组件） |
| **Hugo** | 把 `.aml` 渲染成 Markdown 方言（`::note|` → Hugo shortcode `{{< aml-note >}}`），或构建前跑 Node 脚本转换 |
| **Hexo** | 插件 `hexo-aml`：onGenerated 阶段渲染 `.aml`；参考渲染器 30 行接入 |
| **Next.js** | 构建期（`next build` 前）或 ISR 中间件渲染 `.aml` → React 组件 |
| **Gatsby** | `gatsby-transformer-aml`：source 插件读 `.aml`，transformer 输出 HTML 节点 |

## `.aml` 与 `.md` 的共存策略

- 新文章用 `.aml`；存量 `.md` 继续服务——AML 解析器对纯 Markdown 是超集兼容
  （行内语法、结构语法与 Markdown 一致，`::` 指令是增量）
- 渐进迁移：写作时逐步把 `> 金句` 升级成 `::pullquote|`、把列表升级成 `::steps`

## 渲染目标差异

博客是**标准 HTML5 + CSS** 的世界：参考渲染器输出语义化标签 + `<style>`，
可直接挂你的主题 CSS。公众号的合规约束（禁 flex/grid）在博客侧**不需要**——
`::columns` 在博客用 flex，在公众号由微信渲染器降级为 table 布局。

## 贡献引擎插件

实现 `docs/platforms/` 同级的新引擎文档 + 插件仓库，在 README 的接入表里登记。
