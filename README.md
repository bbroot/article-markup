# AML · 新一代文章标记语法

> **文章类的下一个 Markdown。人不学语法，agent 全包。**
> Article Markup Language —— 目标中立的通用文章标记语法，为 agent 时代重新设计。

[![License](https://img.shields.io/github/license/bbroot/article-markup)](LICENSE)
[![Version](https://img.shields.io/badge/spec-1.3.0-blue)](spec/SPEC.md)
[![Renderers](https://img.shields.io/badge/renderers-3%20%E5%AE%9A%E4%B9%89%20%C2%B7%201%E7%BA%BF%E4%B8%8A-success)](#渲染目标微信只是其中一个小类)
[![First User](https://img.shields.io/badge/first%20user-%E5%BE%AE%E4%BF%A1%E5%85%AC%E4%BC%97%E5%8F%B7%E6%8E%92%E7%89%88%E5%8A%A9%E6%89%8B-success)](https://layout.404w.com)

- **创始人**：bbroot
- **规范版本**：1.3.0
- **许可**：MIT —— 规范、语法表、示例、渲染器均可自由引用/vendor/再发布

**适用平台**：微信公众号 · 博客 · WordPress · 静态站点 · Newsletter —— 一套语法，所有文章类平台。

```text
用户（或 agent）给出自然语言文章
        ↓
agent 读懂 AML 规范，把文章设计成一篇 AML 排版稿
        ↓
渲染器输出目标平台 HTML（博客 / 网站 / 微信公众号 …）
```

## 30 秒速览

| 类别 | 写法 | 含义 |
| --- | --- | --- |
| 行内 | `**加粗**` | 锚点层强调 |
| 行内 | `==高亮==` | 锚点层（全文 ≤5 处） |
| 行内 | `++关键词++` | **标记层：每段 1–3 处，灵魂所在** |
| 行内 | `` `code` `` | 行内代码 |
| 行内 | `[文字](https://…)` | 超链接 |
| 结构 | `# 标题` | 文章标题（首屏 Hero 块） |
| 结构 | `## 章节` / `### 小节` | 章节层级 |
| 结构 | `> 引用` | 引用金句 |
| 结构 | `![图注](URL)` | 图片+图注 |
| 结构 | `\| a \| b \|` | 表格 |
| 结构 | `- 项` / `1. 项` | 列表 |
| 指令 | `::note\|内容` | 提示卡片 |
| 指令 | `::pullquote\|金句` | 大字装饰引用 |
| 指令 | `::callout\|kind\|内容` | 彩色信息框 |
| 指令 | `::quote\|引用` | 引用块 |
| 指令 | `::quote-author\|—— 出处` | 引用出处 |
| 指令 | `::stat\|1.2 万\|阅读量` | 数据统计行（数字\|简短说明） |
| 指令 | `::toc\|章1\|章2` | 章节目录 |
| 指令 | `::steps`（区块） | 步骤卡片 |
| 指令 | `::timeline`（区块） | 时间轴 |
| 指令 | `::compare`（区块） | 左右对比 |
| 指令 | `::checklist`（区块） | 清单核对 |
| 指令 | `::columns`（区块） | 双栏 |
| 指令 | `::code`（围栏） | 代码块 |
| 指令 | `::svgicon\|check\|文字` | SVG 图标行 |
| 指令 | `::barchart\|60\|70\|85\|90` | SVG 柱状图 |
| 指令 | `::ring\|75` | SVG 环形进度 |
| 指令 | `::reveal\|问题\|答案` | SVG 点击揭示卡 |
| 指令 | `::stars\|4.5` | SVG 星级评分 |
| 指令 | `::placeholder\|图标\|说明` | 待补素材占位 |
| 指令 | `::author\|名字\|简介\|头像` | 作者卡片 |
| 指令 | `::cta\|文案\|链接` | 行动引导（仅末尾一处） |
| 指令 | `::indent\|2em` | 段落首行缩进（中文排版空两格；`::indent\|none` 关闭） |
| 指令 | `::theme\|主题名` | 换配色不换结构 |
| 围栏 | `::` 开始 / `:::` 结束 | 多行区块 |

完整规范（63 条语法 + 设计规则 + 按类型配方 + 反模式）见 **[spec/SPEC.md](spec/SPEC.md)**；
机器可读语法表（agent 直接解析）见 **[spec/grammar.json](spec/grammar.json)**。

## 谁在用 / 谁能接入

| 接入方 | 状态 | 文档 |
| --- | --- | --- |
| **agent（任何 LLM 客户端）** | 立即可用 | [docs/platforms/agent.md](docs/platforms/agent.md) —— 系统提示词接入 / vendor grammar.json / MCP 三选一 |
| **WordPress** | 插件骨架已备 | [plugins/wordpress/](plugins/wordpress/README.md) —— 短代码渲染，自带配置化渲染端点 |
| **博客引擎（Hugo/Astro/Hexo）** | 立即可用 | [docs/platforms/blog-engines.md](docs/platforms/blog-engines.md) —— 构建期预处理，参考渲染器零依赖直接 vendor |
| **微信公众号** | 首个实现 · 线上运行 | [renderers/wechat/README.md](renderers/wechat/README.md) —— 合规子集 |
| **其他平台（Newsletter/邮件/文档站）** | 参照参考渲染器自建 | [renderers/reference/README.md](renderers/reference/README.md) |

你的平台想用 AML？三步：

1. **vendor 语法表**：把 [spec/grammar.json](spec/grammar.json) 拷进系统（agent 侧）或解析进渲染器（平台侧）
2. **选渲染路径**：vendor [renderers/reference](renderers/reference/README.md)（零依赖核心子集），或对接现成渲染服务（MCP）
3. **登记接入**：在本 README 的表里加一行，欢迎成为 adopters

## 为什么 Markdown 不够用了

Markdown 只能表达「段落、标题、列表」这些最粗的结构。它表达不了：

- 哪一句是**金句**（该大字装饰引用）
- 哪一行是**数据**（该大数字统计行）
- 哪几段是**步骤**（该步骤卡片）
- 引语有没有**署名**（该出处行）
- 哪里是**待补素材**（该占位板块）

于是 agent 写完 Markdown 之后，「怎么排版」仍然靠猜——猜出来的就是千篇一律的套模板。
AML 直接声明结构：**结构识别是语法的一部分，排版是渲染器的事。**

一篇博客、一篇公众号文章、一个产品落地页，骨架其实是同一套东西：
标题、章节、金句、引用、数据、步骤、清单、对比、时间线、代码、图片、签名。
AML 把「文章结构」声明出来，渲染器负责把它变成目标平台上的好看 HTML。

## 语言中立：支持所有语言体系

AML 的语法符号（`::`、`++`、`==`、`#`、`:::`）与内容语言**完全无关**——
中文、英文、日文、韩文、阿拉伯文、emoji 文章走同一套语法。

- **标点集按文章主语言选**：中文全角（，。！？：；）、英文半角（, . ! ? : ;）、日文全角+中点（、。」）……
  agent 排版时先判断文章语言，再套对应标点集；中英混排按主语言，代码内除外
- **关键词标记语言无关**：`++…++` 按该语言的语义短语标记（核心观点/结论/关键数据/专有名词，4–15 字或等长）
- **结构识别语言无关**：章节/步骤/引语/数据识别规则通用，「第X章/一、二、」与「Chapter 1 / 1.」都识别
- **grammar.json 语言中立**：任何语言的 agent 直接解析同一份契约

**agent 首步永远是判断文章语言**——标点集、断句、引用样式都跟语言走。
中文文章用半角标点 = 排版事故；英文文章用全角标点同样事故。

## 冒号隔离：用户的冒号 ≠ 我们的冒号

| 情形 | 规则 |
| --- | --- |
| 用户的冒号在句中（`注意：`、`see: https://…`） | **惰性内容，原样透传**——渲染器不解析、不改写、不转换 |
| 我们的冒号 = 行首 `::词\|` / `::词` / `:::` | 只在行首出现，且必须形如 `::word` 或 `::word\|`（word 为注册指令名） |
| 用户行首恰好写了 `::词\|`（如粘贴 `std::cout`） | 包进 `::code` 围栏（首选）或改全角冒号；lint 警告「行首疑似指令」 |
| agent 的职责 | 用户的冒号一律留在内容区，绝不升格成语法；需要语法时 agent 自己写 `::` |

**一句话**：用户不知道 AML 的存在——他的冒号是他的，渲染器只认行首 `::词|` 形状的机器语法。

## 图标系统

图标是机器可读资产——**命名注册表 + 渲染器映射**，不内联 SVG 字符串：

- **命名**：kebab-case 英文名（`check`、`arrow-right`、`info`），语言无关
- **内置集 v1**：`check` `star` `heart` `bolt` `arrow` `dot` `plus` `minus` `info` `warn` `tip` `gear` `link` `code` `quote` `image` `clock` `calendar` `target` `flag` `rocket` `shield` `book` `pen` `eye` `zap`（完整表：[spec/icons.json](spec/icons.json)）
- **用法**：`::svgicon\|图标名\|文字`（文字可省略）；`::divider\|rocket`；`::placeholder\|image\|说明`
- **自定义**：围栏 ` ```svg ` 贴原始 SVG，或渲染器注册表扩展；**先注册再引用**
- **降级**：未注册图标名 → 降级为 `dot` 圆点，**禁止渲染失败**
- **主题**：图标纯色跟随主题色（accent），明暗模式一致；禁双色/渐变图标

## 模板系统：统一规范下的个性

模板 = 固定结构 JSON（不是散文）+ 发文要求。任何 AI 按 [docs/spec-template.md](docs/spec-template.md) 生成结构、按 [docs/template-requirements.md](docs/template-requirements.md) 执行硬参数
生成的模板都统一、可用、有自己的特点：规范定骨架（配色对比度/字体白名单/8 种 layout/
组件全覆盖），vibe + source 定气质。

- 微信模板全量（26 套）：[renderers/wechat/templates.json](renderers/wechat/templates.json)
- 通用可移植子集：[renderers/reference/templates.json](renderers/reference/templates.json)
- **用户自建模板**：把 colors/sizes/spacing/fontFamily 写成自己的 JSON，渲染时传入渲染器

## 设计规则（agent 必须遵守）

1. **三层视觉递进**：锚点层（加粗/高亮/金句，全文 ≤5）→ 标记层（`++关键词++`，每段 1–3 处）→ 容器层（提示框/引用/表格，按需）。
2. **关键词下划线是灵魂**：每段主动找出 1–3 个最重要短语标记——核心观点、结论、关键数据、专有名词，4–15 字。原文没有加粗也要主动加；整段划线等于没重点。
3. **只排正文不排标题 = 排版残缺**：`# 标题` 是文章第一屏（Hero 块），完整文章 = Hero → 正文 → END 分割线 → 签名。
4. **一篇文章只用一套模板**：`::template|` 只在文档首行声明一次；签名/CTA 有且仅有末尾一处。
5. **正文标点全角**（，。！？：；），代码内除外；代码绝不塞进普通段落。

## 渲染目标：微信只是其中一个小类

AML 是**目标中立**的：规范不绑定任何平台，渲染器按目标平台输出。

| 渲染器 | 状态 | 说明 |
| --- | --- | --- |
| **微信公众号渲染器** | 首个实现 · 线上运行 | [renderers/wechat/](renderers/wechat/README.md)：公众号 HTML 合规子集（禁 flex/grid、内联样式、纯色 SVG、域名转换、validate 规则） |
| **参考渲染器（零依赖）** | 已发布 | [renderers/reference/](renderers/reference/README.md)：核心子集 → 标准 HTML5，所有平台适配器的起点 |
| 博客渲染器 | 参照参考渲染器扩展 | 标准 HTML5 + 可选 CSS，语义化标签 |
| 静态站点渲染器 | 参照参考渲染器扩展 | 输出 Hugo/Astro 兼容方言 |
| WordPress 插件 | 骨架已备 | [plugins/wordpress/](plugins/wordpress/README.md)：短代码 + 渲染端点配置 |

**微信渲染器是规范的一个「小类」**：通用语法原样保留，只在微信侧追加平台合规约束。
任何站点接入 AML，只需要引用它需要的那个渲染器——不需要整份规范。

## AI 接入规范（让 agent 发现并正确使用本规范）

- **`llms.txt`**：https://raw.githubusercontent.com/bbroot/article-markup/main/llms.txt —— agent 入口索引
- **`spec/grammar.json`**：机器可读语法契约，agent 无需读散文即可获得全部指令表
- **契约门禁**：渲染类工具首次调用前必须读契约（按账户记忆），防止 agent 凭印象瞎写
- **lint 自愈**：渲染校验失败时返回逐行 fix 建议，agent 自我修正后重试
- **两条路径**：`smart_layout`（自然语言一键兜底）/ `render_article`（agent 设计主路径）

## 第一个用户：微信公众号排版助手

[微信公众号排版助手](https://layout.404w.com)（创始人 bbroot）是 AML 的**第一个用户**：
它只引用规范里的**微信渲染器小类**——通用语法 + 微信合规约束，不引用其他渲染目标。

- 站点规范页：https://layout.404w.com/docs/wxml
- 站点 MCP 端点：`POST https://layout.404w.com/mcp`（Bearer 鉴权）
- 站点把 grammar.json 作为契约源，`template_contract` 返回的语法表与本仓库保持一致

## 贡献

- 规范勘误、新指令提案：开 Issue，语法变更走 SPEC.md 版本号
- 新渲染器（博客/站点/邮件 newsletter/WordPress 本地解析器）：实现 `renderers/<target>/`，遵守「目标中立」原则
- 新平台接入：把接入文档放进 docs/platforms/，并在 README 表里登记
- 设计规则修订需附真实反例（踩过的坑），不接受拍脑袋加指令

## 关键词

article markup language · AML · 文章标记语法 · 新一代文章语法 · 文章类的下一个 Markdown · AI 排版 · agent 排版 · agent 友好的排版语言 · 公众号排版 · 公众号排版助手 · 博客写作 · WordPress 插件 · Hugo · Astro · Hexo · Newsletter · 排版规范 · 排版语言 · 文章结构声明 · 机器可读语法契约 · grammar.json · MCP 排版服务

## License

MIT —— 规范、语法表、示例、渲染器均可自由引用/vendor/再发布。
