package com.platform.template.dto;

import lombok.Data;

/**
 * 模板内容解析结果（平台底座）。
 *
 * <p>给定主模板 + locale，返回最终应使用的标题与正文：
 * 优先取该 locale 的<b>启用中</b>变体；若不存在则回退主模板基线，
 * 并把 {@code fallback} 置为 {@code true}、{@code source} 置为 {@code MASTER_BASELINE}，
 * 让调用方（前端预览、业务侧起草）能明确知道当前用的是回退内容。</p>
 */
@Data
public class TemplateResolveResult {

    /** 主模板ID */
    private Long templateId;

    /** 主模板编码 */
    private String templateCode;

    /** 主模板名称 */
    private String templateName;

    /** 请求解析的 locale */
    private String locale;

    /** 最终使用的标题 */
    private String title;

    /** 最终使用的正文 */
    private String content;

    /** 是否回退到主模板基线（true=该 locale 无启用变体） */
    private boolean fallback;

    /** 内容来源：LOCALE_VARIANT / MASTER_BASELINE */
    private String source;

    /** 命中的变体ID（回退时为 null） */
    private Long variantId;

    /** 命中内容版本号（变体版本号或基线版本号） */
    private Integer versionNo;
}
