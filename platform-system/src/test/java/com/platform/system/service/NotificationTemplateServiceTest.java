package com.platform.system.service;

import com.platform.common.exception.BusinessException;
import com.platform.system.dto.NotificationTemplateRequest;
import com.platform.system.dto.NotificationTemplateResponse;
import com.platform.system.dto.TemplateRenderResponse;
import com.platform.system.entity.SysNotificationTemplate;
import com.platform.system.repository.SysNotificationTemplateRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

/**
 * {@link NotificationTemplateService} 单测：校验、唯一性、占位符提取与渲染。
 */
class NotificationTemplateServiceTest {

    private SysNotificationTemplateRepository repository;
    private NotificationTemplateService service;

    @BeforeEach
    void setUp() {
        repository = mock(SysNotificationTemplateRepository.class);
        service = new NotificationTemplateService(repository);
    }

    @Test
    void rejectsMissingRequiredFields() {
        assertThatThrownBy(() -> service.create(request(null, "zh-CN", "t", "b")))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("模板键");

        assertThatThrownBy(() -> service.create(request("k", "fr-FR", "t", "b")))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("语言");

        assertThatThrownBy(() -> service.create(request("k", "zh-CN", null, "b")))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("标题模板");

        assertThatThrownBy(() -> service.create(request("k", "zh-CN", "t", " ")))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("正文模板");
    }

    @Test
    void rejectsDuplicateKeyAndLocale() {
        when(repository.existsByTemplateKeyAndLocale("approval.created", "zh-CN")).thenReturn(true);
        assertThatThrownBy(() -> service.create(request("approval.created", "zh-CN", "t", "b")))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("已存在");
    }

    @Test
    void createsTemplateAndExposesPlaceholders() {
        when(repository.existsByTemplateKeyAndLocale(any(), any())).thenReturn(false);
        when(repository.save(any(SysNotificationTemplate.class))).thenAnswer(invocation -> invocation.getArgument(0));

        NotificationTemplateResponse created = service.create(
                request("approval.created", "zh-CN", "{{businessKey}} 审批", "您好 {{businessKey}}，金额 {{amount}}"));

        assertThat(created.getTemplateKey()).isEqualTo("approval.created");
        assertThat(created.getStatus()).isEqualTo(1);
        assertThat(created.getPlaceholders()).containsExactly("businessKey", "amount");
    }

    @Test
    void renderByIdReplacesVariablesAndKeepsUnknownPlaceholders() {
        SysNotificationTemplate template = new SysNotificationTemplate();
        template.setId(5L);
        template.setTemplateKey("approval.created");
        template.setLocale("zh-CN");
        template.setTitleTemplate("{{businessKey}} 审批通知");
        template.setBodyTemplate("您好 {{businessKey}}，金额 {{amount}}，审批人 {{approver}}");
        when(repository.findById(5L)).thenReturn(Optional.of(template));

        TemplateRenderResponse rendered = service.render(5L, Map.of("businessKey", "采购合同", "amount", 1000));

        assertThat(rendered.getTitle()).isEqualTo("采购合同 审批通知");
        assertThat(rendered.getBody()).isEqualTo("您好 采购合同，金额 1000，审批人 {{approver}}");
        assertThat(rendered.getPlaceholders()).containsExactly("businessKey", "amount", "approver");
    }

    @Test
    void renderRawSupportsUnsavedContentPreview() {
        TemplateRenderResponse rendered = service.renderRaw(
                "{{title}}", "正文 {{body}}", Map.of("title", "T", "body", "B"));

        assertThat(rendered.getTitle()).isEqualTo("T");
        assertThat(rendered.getBody()).isEqualTo("正文 B");
    }

    @Test
    void placeholdersListingReturnsUsedKeys() {
        List<String> placeholders = service.placeholders("{{a}} {{b}} {{a}}");
        assertThat(placeholders).containsExactly("a", "b");
    }

    private NotificationTemplateRequest request(String key, String locale, String title, String body) {
        NotificationTemplateRequest request = new NotificationTemplateRequest();
        request.setTemplateKey(key);
        request.setLocale(locale);
        request.setTitleTemplate(title);
        request.setBodyTemplate(body);
        return request;
    }
}
