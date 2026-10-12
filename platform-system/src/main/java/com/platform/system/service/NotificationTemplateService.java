package com.platform.system.service;

import com.platform.common.exception.BusinessException;
import com.platform.system.dto.NotificationTemplateRequest;
import com.platform.system.dto.NotificationTemplateResponse;
import com.platform.system.dto.TemplateRenderResponse;
import com.platform.system.entity.SysNotificationTemplate;
import com.platform.system.repository.SysNotificationTemplateRepository;
import com.platform.system.settings.TemplateRenderer;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 通知模板服务（平台底座，通用）。
 *
 * <p>提供模板增删改查、占位符提取与渲染；不感知任何具体业务对象，
 * 变量由调用方以 Map 传入。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationTemplateService {

    /** 支持的语言（与前端 locale 对齐） */
    public static final Set<String> SUPPORTED_LOCALES = Set.of("zh-CN", "en-US");

    private final SysNotificationTemplateRepository repository;

    /** 模板列表，可按语言筛选；按模板键、语言排序。 */
    @Transactional(readOnly = true)
    public List<NotificationTemplateResponse> list(String locale) {
        List<SysNotificationTemplate> templates;
        String normalizedLocale = trimToNull(locale);
        if (normalizedLocale == null) {
            templates = repository.findAllByOrderByTemplateKeyAscLocaleAsc();
        } else {
            templates = repository.findByLocaleOrderByTemplateKeyAsc(normalizedLocale);
        }
        List<NotificationTemplateResponse> result = new ArrayList<>();
        for (SysNotificationTemplate template : templates) {
            result.add(toResponse(template));
        }
        return result;
    }

    @Transactional(readOnly = true)
    public NotificationTemplateResponse get(Long id) {
        return toResponse(find(id));
    }

    @Transactional
    public NotificationTemplateResponse create(NotificationTemplateRequest request) {
        String key = validate(request);
        String locale = request.getLocale().trim();
        if (repository.existsByTemplateKeyAndLocale(key, locale)) {
            throw BusinessException.badRequest("该模板键在所选语言下已存在: " + key + " (" + locale + ")");
        }
        SysNotificationTemplate template = new SysNotificationTemplate();
        apply(template, request, key, locale);
        SysNotificationTemplate saved = repository.save(template);
        log.info("通知模板已创建: id={}, key={}, locale={}", saved.getId(), key, locale);
        return toResponse(saved);
    }

    @Transactional
    public NotificationTemplateResponse update(Long id, NotificationTemplateRequest request) {
        SysNotificationTemplate template = find(id);
        String key = validate(request);
        String locale = request.getLocale().trim();
        if (!key.equals(template.getTemplateKey()) || !locale.equals(template.getLocale())) {
            if (repository.existsByTemplateKeyAndLocale(key, locale)) {
                throw BusinessException.badRequest("该模板键在所选语言下已存在: " + key + " (" + locale + ")");
            }
        }
        apply(template, request, key, locale);
        SysNotificationTemplate saved = repository.save(template);
        log.info("通知模板已更新: id={}, key={}, locale={}", id, key, locale);
        return toResponse(saved);
    }

    @Transactional
    public void delete(Long id) {
        SysNotificationTemplate template = find(id);
        repository.delete(template);
        log.info("通知模板已删除: id={}, key={}", id, template.getTemplateKey());
    }

    /** 对已保存模板按 id 渲染。 */
    @Transactional(readOnly = true)
    public TemplateRenderResponse render(Long id, Map<String, Object> variables) {
        SysNotificationTemplate template = find(id);
        return renderRaw(template.getTitleTemplate(), template.getBodyTemplate(), variables);
    }

    /** 对任意（未保存的）模板内容渲染，用于设置中心预览。 */
    public TemplateRenderResponse renderRaw(String titleTemplate, String bodyTemplate, Map<String, Object> variables) {
        TemplateRenderResponse response = new TemplateRenderResponse();
        response.setTitle(TemplateRenderer.render(titleTemplate, variables));
        response.setBody(TemplateRenderer.render(bodyTemplate, variables));
        List<String> placeholders = new ArrayList<>(TemplateRenderer.extractPlaceholders(titleTemplate));
        for (String placeholder : TemplateRenderer.extractPlaceholders(bodyTemplate)) {
            if (!placeholders.contains(placeholder)) {
                placeholders.add(placeholder);
            }
        }
        response.setPlaceholders(placeholders);
        return response;
    }

    /** 列出模板内容中用到的占位符。 */
    public List<String> placeholders(String content) {
        return new ArrayList<>(TemplateRenderer.extractPlaceholders(content));
    }

    private SysNotificationTemplate find(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("通知模板不存在"));
    }

    private String validate(NotificationTemplateRequest request) {
        if (request == null) {
            throw BusinessException.badRequest("请求体不能为空");
        }
        String key = trimToNull(request.getTemplateKey());
        if (key == null) {
            throw BusinessException.badRequest("模板键不能为空");
        }
        String locale = trimToNull(request.getLocale());
        if (locale == null || !SUPPORTED_LOCALES.contains(locale)) {
            throw BusinessException.badRequest("语言非法，仅支持 zh-CN / en-US");
        }
        if (trimToNull(request.getTitleTemplate()) == null) {
            throw BusinessException.badRequest("标题模板不能为空");
        }
        if (trimToNull(request.getBodyTemplate()) == null) {
            throw BusinessException.badRequest("正文模板不能为空");
        }
        return key;
    }

    private void apply(SysNotificationTemplate template, NotificationTemplateRequest request, String key, String locale) {
        template.setTemplateKey(key);
        template.setLocale(locale);
        template.setTitleTemplate(request.getTitleTemplate().trim());
        template.setBodyTemplate(request.getBodyTemplate());
        template.setDescription(trimToNull(request.getDescription()));
        template.setStatus(request.getStatus() == null ? 1 : request.getStatus());
    }

    private NotificationTemplateResponse toResponse(SysNotificationTemplate template) {
        NotificationTemplateResponse response = new NotificationTemplateResponse();
        response.setId(template.getId());
        response.setTemplateKey(template.getTemplateKey());
        response.setLocale(template.getLocale());
        response.setTitleTemplate(template.getTitleTemplate());
        response.setBodyTemplate(template.getBodyTemplate());
        response.setDescription(template.getDescription());
        response.setStatus(template.getStatus());
        response.setCreatedAt(template.getCreatedAt());
        response.setUpdatedAt(template.getUpdatedAt());
        List<String> placeholders = placeholders(template.getTitleTemplate());
        for (String placeholder : placeholders(template.getBodyTemplate())) {
            if (!placeholders.contains(placeholder)) {
                placeholders.add(placeholder);
            }
        }
        response.setPlaceholders(placeholders);
        return response;
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
