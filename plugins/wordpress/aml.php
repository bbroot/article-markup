<?php
/**
 * Plugin Name: AML Article Markup Language
 * Description: AML (Article Markup Language) shortcodes for WordPress —— 新一代文章标记语法。创始人 bbroot，规范 https://github.com/bbroot/article-markup
 * Version: 1.3.0
 * Author: bbroot
 * License: MIT
 *
 * AML = 目标中立的通用文章标记语法。WP 插件把 AML 指令渲染成 shortcode 输出。
 * 语法规范：spec/SPEC.md（与仓库保持一致）；机器可读契约：spec/grammar.json。
 */

// ---------- 行内指令 shortcode ----------
add_shortcode('aml_note', function ($a) { return '<aside class="aml-note">' . wp_kses_post($a['content'] ?? '') . '</aside>'; });
add_shortcode('aml_pullquote', function ($a) { return '<blockquote class="aml-pullquote">' . wp_kses_post($a['content'] ?? '') . '</blockquote>'; });
add_shortcode('aml_highlight', function ($a) { return '<section class="aml-highlight">' . wp_kses_post($a['content'] ?? '') . '</section>'; });
add_shortcode('aml_callout', function ($a) {
    $kind = esc_attr($a['kind'] ?? 'info');
    return "<aside class=\"aml-callout aml-callout-{$kind}\">" . wp_kses_post($a['content'] ?? '') . '</aside>';
});
add_shortcode('aml_quote', function ($a) { return '<blockquote class="aml-quote">' . wp_kses_post($a['content'] ?? '') . '</blockquote>'; });
add_shortcode('aml_stat', function ($a) { return '<p class="aml-stat">' . wp_kses_post($a['content'] ?? '') . '</p>'; });
add_shortcode('aml_placeholder', function ($a) {
    $icon = esc_attr($a['icon'] ?? '📎');
    return "<section class=\"aml-placeholder\"><span class=\"aml-icon\">{$icon}</span><p>" . wp_kses_post($a['content'] ?? '') . '</p></section>';
});
add_shortcode('aml_author', function ($a) { return '<section class="aml-author"><strong>' . esc_html($a['name'] ?? '') . '</strong></section>'; });
add_shortcode('aml_signature', function ($a) { return '<p class="aml-signature">' . wp_kses_post($a['content'] ?? '') . '</p>'; });

// ---------- 区块 shortcode（嵌套围栏） ----------
add_shortcode('aml_steps', function ($a, $content = '') {
    $items = preg_split('/\n/', (string) $content);
    $lis = '';
    foreach ($items as $item) {
        $item = trim($item);
        if ($item === '') continue;
        [$t, $d] = array_pad(explode('|', $item, 2), 2, '');
        $lis .= '<li><strong>' . esc_html($t) . '</strong>' . ($d !== '' ? '<span>' . wp_kses_post($d) . '</span>' : '') . '</li>';
    }
    return '<ol class="aml-steps">' . $lis . '</ol>';
});
add_shortcode('aml_checklist', function ($a, $content = '') {
    $lis = '';
    foreach (preg_split('/\n/', (string) $content) as $item) {
        $item = trim($item);
        if ($item === '') continue;
        $done = str_starts_with($item, '✓');
        $lis .= '<li class="' . ($done ? 'aml-done' : 'aml-todo') . '">' . wp_kses_post($item) . '</li>';
    }
    return '<ul class="aml-checklist">' . $lis . '</ul>';
});
add_shortcode('aml_timeline', function ($a, $content = '') {
    $items = '';
    foreach (preg_split('/\n/', (string) $content) as $item) {
        $item = trim($item);
        if ($item === '') continue;
        [$t, $e] = array_pad(explode('|', $item, 2), 2, '');
        $items .= '<div class="aml-tl-item"><time>' . esc_html($t) . '</time><p>' . wp_kses_post($e ?? '') . '</p></div>';
    }
    return $items;
});

// ---------- 渲染端点配置（可选：把 AML 全文交给远端渲染服务） ----------
// 站点后台填 endpoint + token，编辑器里粘贴 AML 全文 → 服务渲染成 HTML 存进 post_content。
add_action('admin_menu', function () {
    add_options_page('AML 渲染服务', 'AML', 'manage_options', 'aml-render-service', function () {
        if (!current_user_can('manage_options')) return;
        settings_errors('aml');
        echo '<div class="wrap"><h1>AML 渲染服务</h1><form method="post" action="options.php">';
        settings_fields('aml_render_service');
        do_settings_fields('aml_render_service');
        submit_button();
        echo '</form></div>';
    });
});
register_setting('aml_render_service', 'aml_render_endpoint', ['type' => 'string']);
register_setting('aml_render_service', 'aml_render_token', ['type' => 'string', 'sanitize_callback' => 'esc_html']);
