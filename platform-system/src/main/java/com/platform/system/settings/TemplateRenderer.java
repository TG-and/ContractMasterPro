package com.platform.system.settings;

import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * 通知模板占位符工具（平台底座，通用）。
 *
 * <p>占位符语法：<code>{{businessKey}}</code>，允许内部出现字母、数字、下划线、
 * 中点和短横线（如 <code>{{entity.amount}}</code>）。</p>
 *
 * <p>{@link #render(String, Map)} 对**缺失**的占位符保持原样输出
 * （例如 <code>{{unknown}}</code> 仍原样保留），便于管理员发现未传入的变量；
 * 需要严格模式时可先调用 {@link #extractPlaceholders(String)} 校验。</p>
 */
public final class TemplateRenderer {

    private static final Pattern PLACEHOLDER_PATTERN =
            Pattern.compile("\\{\\{\\s*([A-Za-z0-9_.\\-]+)\\s*}}");

    private TemplateRenderer() {
    }

    /**
     * 提取模板中出现的占位符（保持出现顺序、去重）。
     */
    public static Set<String> extractPlaceholders(String template) {
        Set<String> placeholders = new LinkedHashSet<>();
        if (template == null || template.isEmpty()) {
            return placeholders;
        }
        Matcher matcher = PLACEHOLDER_PATTERN.matcher(template);
        while (matcher.find()) {
            placeholders.add(matcher.group(1));
        }
        return placeholders;
    }

    /**
     * 用变量渲染模板；缺失的占位符原样保留。
     */
    public static String render(String template, Map<String, ?> variables) {
        if (template == null) {
            return null;
        }
        if (variables == null || variables.isEmpty()) {
            return template;
        }
        Matcher matcher = PLACEHOLDER_PATTERN.matcher(template);
        StringBuffer buffer = new StringBuffer();
        while (matcher.find()) {
            Object value = variables.get(matcher.group(1));
            if (value == null) {
                matcher.appendReplacement(buffer, Matcher.quoteReplacement(matcher.group(0)));
            } else {
                matcher.appendReplacement(buffer, Matcher.quoteReplacement(String.valueOf(value)));
            }
        }
        matcher.appendTail(buffer);
        return buffer.toString();
    }
}
