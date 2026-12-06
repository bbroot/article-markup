# Agent 接入指南 · 任何 LLM 客户端都能用 AML

AML 的用户是 agent。你（LLM）拿到本页或 [../spec/SPEC.md](../spec/SPEC.md) 后，
就能把用户的自然语言文章设计成 AML 排版稿。三种接入方式，从轻到重：

## 方式一：给 agent 一个链接（最常见）

把以下链接放进系统提示词，或让 agent 自行获取：

```text
规范（人读）：https://raw.githubusercontent.com/bbroot/article-markup/main/spec/SPEC.md
语法表（机读）：https://raw.githubusercontent.com/bbroot/article-markup/main/spec/grammar.json
图标注册表：https://raw.githubusercontent.com/bbroot/article-markup/main/spec/icons.json
AI 入口索引：https://raw.githubusercontent.com/bbroot/article-markup/main/llms.txt
```

agent 的工作流：

```text
1. 读 SPEC.md（语法 + 设计规则 + 配方 + 反模式）
2. 判断文章主语言 → 选标点集（中文全角 / 英文半角 / 日文全角+中点…）
3. 把自然语言设计成 AML：结构识别（步骤→::steps、数据→::stat、引语→::quote…）
   + 每段 1–3 处 ++关键词++ + 锚点层 ≤5 处
4. 渲染 + 校验（lint 自愈：失败按 fix_hints 修正重试，最多 2 次）
5. 交付：HTML + 校验结论 + 设计说明
```

## 方式二：vendor grammar.json（离线/内网/私有 agent）

把 [../spec/grammar.json](../spec/grammar.json) 拷进你的系统，agent 直接吃结构化契约
（62 条指令 + 设计规则 + 配方），无需读散文。适合：内网部署、离线 agent、
不想让 agent 访问外网的场景。

## 方式三：MCP 服务接入（渲染交给服务方）

把 AML 渲染服务配成 MCP 端点（Streamable HTTP + Bearer 鉴权，符合 MCP 规范）：

```text
POST https://你的服务/mcp
Headers: Authorization: Bearer <key>
工具：template_contract（读契约）→ render_article（渲染）→ validate_html（校验）
兜底：smart_layout（自然语言一键排版）
```

首个线上示例（微信渲染器）：`POST https://layout.404w.com/mcp`
——注册站点拿 `wxmp_` 开头 Key，按「我的专属连接」页的话术接入即可。

## 渲染器选择

| 目标 | 用哪个 |
| --- | --- |
| 微信公众号 | [../renderers/wechat/README.md](../renderers/wechat/README.md)（合规子集） |
| 标准 HTML5（博客/落地页） | vendor [../renderers/reference/aml.js](../renderers/reference/aml.js)（零依赖 JS 库） |
| WordPress | [../../plugins/wordpress/README.md](../../plugins/wordpress/README.md) |
| 其他平台 | 参照参考渲染器自建，遵守「目标中立」原则 |

## 设计红线（违反即排版事故）

1. 每段 1–3 处 `++关键词++`，整段划线等于没重点
2. 锚点层（加粗/高亮/金句）全文 ≤5 处
3. 代码一律 `::code`，绝不塞进普通段落
4. 标点集与文章语言匹配（中文全角、英文半角）
5. `# 标题` 是第一屏 Hero 块，只排正文不排标题 = 排版残缺
6. 签名/CTA 有且仅有末尾一处；一篇文章一套模板
