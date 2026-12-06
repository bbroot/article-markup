# WordPress 插件 · AML 短代码

[aml.php](aml.php) —— AML（Article Markup Language）WordPress 插件 v1.3.0。
把 AML 指令渲染成 WP shortcode 输出；创始人 bbroot，MIT。

## 安装

1. 插件目录放 `aml.php`（或打包成 zip 上传后台「插件 → 安装 → 上传」）
2. 激活
3. 写文章时用 AML 语法（规范：https://github.com/bbroot/article-markup/blob/main/spec/SPEC.md）：

```text
::note|这是提示卡片

::callout|tip|这是一个技巧提示

::steps
注册|填写邮箱和密码
配置|把 Key 放进 Bearer 头
:::
```

## 支持的 shortcode

| AML 语法 | shortcode | 输出 |
| --- | --- | --- |
| `::note\|内容` | `[aml_note]` | 提示卡片 aside |
| `::pullquote\|金句` | `[aml_pullquote]` | 大字引用 |
| `::highlight\|内容` | `[aml_highlight]` | 高亮块 |
| `::callout\|kind\|内容` | `[aml_callout kind="tip"]` | 彩色信息框 |
| `::quote\|引用` | `[aml_quote]` | 引用块 |
| `::stat\|数据` | `[aml_stat]` | 数据行 |
| `::placeholder\|图标\|说明` | `[aml_placeholder icon="🖼"]` | 占位板块 |
| `::author\|名字\|简介` | `[aml_author name="张三"]` | 作者卡片 |
| `::signature\|落款` | `[aml_signature]` | 落款 |
| `::steps` 围栏 | `[aml_steps]…[/aml_steps]` | 步骤列表 |
| `::checklist` 围栏 | `[aml_checklist]…[/aml_checklist]` | 清单 |
| `::timeline` 围栏 | `[aml_timeline]…[/aml_timeline]` | 时间轴 |

## 远端渲染服务（可选）

后台「AML 渲染服务」页可配置渲染端点 + token：
编辑器里粘贴 AML 全文 → 服务渲染成 HTML → 存入 post_content。
适合：把渲染交给更强引擎（微信合规渲染、agent 设计排版）的场景。

## 自定义样式

shortcode 输出的 class（`aml-note`、`aml-pullquote`…）挂你主题的 CSS：
插件只负责结构，主题负责样式——与 AML「结构声明、排版渲染分离」的原则一致。

## 与 agent 的协作

文章写作流：agent 读 SPEC.md → 设计成 AML → 你贴进 WP（shortcode 或远端渲染）。
语法统一后，WP 文章与公众号文章可以共用同一份 AML 源文件。
