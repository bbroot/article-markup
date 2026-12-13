# AML 模板 AI 生成规范 · Template Spec v1.3.0

> 给 AI 看的规范：把「一套模板」生成成**固定结构、可直接注册使用**的 JSON。
> 创始人 bbroot。统一规范 ≠ 没有个性——规范定骨架，vibe/source 定气质。
> 任何 AI 按本规范生成的模板，渲染结果都统一、可用、有自己的特点。

## 核心契约

模板 = 一份结构化 JSON（不是散文、不是截图）。AI 生成模板的工作流：

```text
1. 读本规范 + 看一个同类现有模板（renderers/*/templates.json 里挑一个参照）
2. 按固定字段生成模板 JSON（字段名、层级、单位全部按本规范）
3. 自检（lint + 渲染测试 + 对比度）通过后交付
4. 注册：::template|模板ID 引用；渲染器读注册表
```

**一篇文章只用一套模板；一套模板服务所有文章类型**（类目只是气质标签，不是限制）。

## 模板固定结构（字段规范）

```jsonc
{
  "id": "kebab-case 英文 ID，唯一，不可与现有模板重名",
  "name": "中文名（2–6 字，有画面感，如「青蓝慢读」「夜读暖红」）",
  "category": "通用 | 生活美学 | 科技技术 | 新闻深度 | 读书人文（可自定义新类目）",
  "version": 1,
  "license": "free | premium（premium 需定价字段）",
  "vibe": "一句话气质描述（10–25 字：什么场景、什么感觉，如「青蓝图注、2em 行距、居中章节，慢读感」）",
  "source": "灵感来源（如「三联生活周刊」「Coolors · Ocean Blue Serenity」）——真实出处，不编",
  "layout": "magazine | card | zen | minimal | editorial | newspaper | dark | handnote | plain（9 种结构之一）",
  "fontFamily": "字体栈（平台白名单内，第一个是主字体）",
  "colors": {
    "body": "正文色（rgba(0,0,0,0.9) 或 #hex，禁纯黑 #000000）",
    "head": "标题色（比正文深或同深，禁纯黑）",
    "accent": "强调色（唯一主强调，全模板只用这一个 accent）",
    "muted": "弱化色（图注/出处/时间行）"
  },
  "sizes": { "body": 15, "h2": 18, "h3": 16, "caption": 12, "lead": 15 },
  "lineHeight": "行距（em 或 px，如 '2em'；正文 1.6–2.2em）",
  "letterSpacing": "字距（如 '0.5px'；正文 0–1px）",
  "align": "justify | left（正文对齐）",
  "indent": "首行缩进（'0em' 或 '2em'）",
  "h2Style": "center | bar | emoji | bold（章节标题样式）",
  "h3Style": "bold | accent（小节标题样式）",
  "leadStyle": "bold | accent | normal（导语样式）",
  "quoteStyle": "accent | dark | left-bar（引用样式）",
  "emphasis": "accent | bold（行内强调色）",
  "divider": "分割线字符或 SVG 说明（如 '━━━━'）",
  "ending": true
}
```

**字段缺失 = 模板无效**。AI 不得增删字段、不得改字段名；新增能力走版本号 + Issue。

## 生成规则（AI 必须遵守）

### 配色

| 规则 | 说明 |
| --- | --- |
| accent 唯一 | 一套模板只有一个 accent 色（按钮/强调条/引用/下划线全用它）；双色强调 = 气质分裂 |
| 对比度 | body 对背景 ≥ 7:1；accent 对背景 ≥ 4.5:1（图注文字用 muted ≥ 4.5:1）；**生成后必须算对比度，不达标回改** |
| 来源真实 | accent/head/body 配色方案注明真实来源（Coolors/ColorHunt/杂志/品牌色板）；禁止凭空编「灵感来自大自然」 |
| 明暗一致 | 颜色在浅底（#fff/#fafafa）成立；微信明暗模式都可见，禁渐变、禁双色 |
| 气质匹配 | 类目定气质基调：生活美学=暖/低饱和、科技=冷/高对比、新闻=黑灰+单色强调、读书人文=纸感/衬线 |

### 字体

| 规则 | 说明 |
| --- | --- |
| 平台白名单 | 微信：PingFang SC / Microsoft YaHei / Hiragino Sans GB / Songti SC / Kaiti SC / Georgia（SimSun/KaiTi 单独用会被剥离）；通用：任意系统字体栈 |
| 主字体唯一 | fontFamily 第一个是主字体，全模板统一；衬线（书卷感）与无衬线（现代感）二选一，不混 |
| 字号层级 | body 14–16；h2 = body+3~5；h3 = body+1~3；caption = body−3；lead = body 或 body+1。层级差要肉眼可辨 |

### 结构与组件

| 规则 | 说明 |
| --- | --- |
| layout 八选一 | 结构决定渲染骨架：magazine（杂志留白）/ card（卡片）/ zen（禅意极简）/ minimal（极简）/ editorial（社论）/ newspaper（报纸）/ dark（深色金句）/ handnote（手记）——**先选 layout 再配细节** |
| 组件全支持 | 模板必须覆盖全部组件（标题/章节/正文/引用/图注/列表/表格/分割/签名）；某组件不适配时降级不隐藏 |
| 大留白合法 | zen/minimal 类目允许疏朗（行距 2em+），但阅读 30 秒必须能感到节奏——留白不是空白 |
| ending | 末尾 END 分割线 + 签名位；dark 类目的 ending 可用反色 |

### 个性（统一规范下的特点）

| 维度 | 怎么做出个性 |
| --- | --- |
| vibe 一句话 | 必须写出**可感知的差异**（「2em 行距 + 居中章节」），不写「优雅大气」这类空话 |
| source 真实 | 灵感来源写具体（杂志名/色板名/城市），这是模板的身份证 |
| h2Style/quoteStyle | 同一 layout 下靠这两个字段分气质（center 杂志感 / bar 社论感 / emoji 轻松感） |
| accent 色相 | 同类目模板靠 accent 色相差分家（生活美学的青蓝 vs 烟火暖橙） |

## 配套规范（必须同时产出）

生成模板 = 结构 JSON **+ 发文要求**两件事：

1. 结构 JSON 按本规范固定字段；
2. 发文要求按 [template-requirements.md](./template-requirements.md)：每套模板必须写明**适用文体（类目）+ 硬性排版参数表**（字号/行高/缩进/对齐/强调/H2 样式/引用样式/分割符），渲染时逐字执行，不得"参考风格"式自由发挥。

## 自检清单（AI 交付前逐条过）

① 字段齐全、命名与规范一致吗？② accent 唯一且对比度达标吗？③ 字号层级肉眼可辨吗？
④ layout 与 vibe 匹配吗（禅意别配 card 结构）？⑤ 全部组件覆盖了吗？⑥ source 真实吗？
⑦ lint 通过吗（模板 JSON 至少能解析）？⑧ 渲染测试：一篇真实文章套上模板，30 秒能感到节奏吗？
⑨ 发文要求表齐全吗（类目 + 十项硬参数）？

## 交付格式

```jsonc
// 单个模板（注册表条目）
{ ...固定结构字段... }

// 批量生成（N 套时按类目分布：通用/生活/科技/新闻/读书 各至少考虑一次）
[ 模板1, 模板2, ... ]
```

生成后登记：`renderers/<target>/templates.json`（微信全量字段）或自定义注册表
（参考渲染器只取 colors/sizes/spacing 可移植字段）。
