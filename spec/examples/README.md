# 示例 · 自然语言 → AML

三个示例覆盖三种典型文章。agent 的工作：把自然语言**设计**成 AML——
结构识别、关键词下划线、区块编排，规则见 [SPEC.md](../SPEC.md)。

## 示例 1 · 观点/深度分析

自然语言：

```text
标题：排版工具实测
导语：排版工具很多，但真正能一键出片的很少。
第一部分：为什么难。公众号对 HTML 限制很严格，不能用 flex、grid。
第二部分：我们做了什么。把排版做成一门语言，agent 读懂就能设计排版稿。
金句：排版不是装饰，是信息的呼吸节奏。
```

AML：

```text
::template|kenba-breath

# 排版工具实测
::kicker|实测
::lead|排版工具很多，但真正能一键出片的很少。

## 为什么难
公众号对 HTML 的限制非常严格，不能用 flex、grid、样式表。所以大多数工具只能给++套模板++级别的体验。

## 我们做了什么
我们把排版做成了一门语言。agent 读懂这门语言，就能把任何文章设计成++排版稿++。

::pullquote|排版不是装饰，是信息的呼吸节奏。

::signature|—— 你的署名
```

## 示例 2 · 数据复盘

自然语言：

```text
标题：2026 年度复盘
全年发布 48 篇，总阅读 320 万，涨粉 12 万。
最受欢迎的是系列 A，占阅读量的四成。
年初定的三个目标完成了两个：更新频率达标，深度内容没达标。
明年重点：把深度内容做成固定栏目。
```

AML：

```text
::template|tech-minimal

# 2026 年度复盘
::dateline|2026.12 · 约 900 字

| 指标 | 数值 |
| --- | --- |
| 全年发布 | 48 篇 |
| 总阅读 | 320 万 |
| 涨粉 | 12 万 |

## 目标完成度
年初定的三个目标完成了两个。

::checklist
✓更新频率达标
✗深度内容没达标
:::

## 明年计划
把++深度内容++做成固定栏目，++系列 A++ 继续加码。

::signature|—— 年度复盘组
```

## 示例 3 · 教程（含代码与步骤）

自然语言：

```text
标题：三分钟接入 AML
第一步：注册站点拿到 API Key。
第二步：把 Key 配进 MCP 客户端。
第三步：把文章丢给 agent，它读规范后设计成 AML 并渲染。
注意：渲染前必须先读契约。
```

AML：

```text
::template|life-blue

# 三分钟接入 AML

::steps
注册站点|拿到 API Key
配置 MCP|把 Key 放进 Authorization: Bearer 头
丢文章|agent 读规范，设计成 AML 并渲染
:::

::callout|tip|渲染类工具首次调用前必须读契约（template_contract），按账户记忆，不读会被拒绝。

::code|bash
curl -X POST https://example.com/mcp \
  -H "Authorization: Bearer $KEY"
::code|

::signature|—— AML 团队
```
