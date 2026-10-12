package com.platform.system.settings;

import org.junit.jupiter.api.Test;

import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * {@link TemplateRenderer} 单测：占位符提取、渲染、缺省占位符行为。
 */
class TemplateRendererTest {

    @Test
    void extractsUniquePlaceholdersInOrder() {
        String template = "您好 {{businessKey}}，金额 {{amount}}，合同 {{businessKey}}";
        assertThat(TemplateRenderer.extractPlaceholders(template))
                .containsExactly("businessKey", "amount");
    }

    @Test
    void supportsSpacesAndDottedPlaceholders() {
        String template = "{{ entity.name }} / {{amount}} / {{unknown_key}}";
        assertThat(TemplateRenderer.extractPlaceholders(template))
                .containsExactly("entity.name", "amount", "unknown_key");
    }

    @Test
    void rendersKnownPlaceholdersAndKeepsMissingOnes() {
        Map<String, Object> variables = new HashMap<>();
        variables.put("businessKey", "采购合同");
        variables.put("amount", 1000);

        String rendered = TemplateRenderer.render("{{businessKey}} 金额 {{amount}}，审批人 {{approver}}", variables);

        // 已提供变量被替换；缺失变量原样保留，便于发现未传入的变量
        assertThat(rendered).isEqualTo("采购合同 金额 1000，审批人 {{approver}}");
    }

    @Test
    void nullOrEmptyVariablesReturnTemplateUnchanged() {
        assertThat(TemplateRenderer.render("{{a}}", null)).isEqualTo("{{a}}");
        assertThat(TemplateRenderer.render("{{a}}", Map.of())).isEqualTo("{{a}}");
        assertThat(TemplateRenderer.render(null, Map.of("a", "b"))).isNull();
    }

    @Test
    void extractFromNullOrEmptyReturnsEmptySet() {
        assertThat(TemplateRenderer.extractPlaceholders(null)).isEmpty();
        assertThat(TemplateRenderer.extractPlaceholders("")).isEmpty();
        assertThat(TemplateRenderer.extractPlaceholders("没有占位符")).isEmpty();
    }

    @Test
    void replacementValueContainingDollarIsNotTreatedAsGroupReference() {
        Map<String, Object> variables = Map.of("price", "$100");
        assertThat(TemplateRenderer.render("价格 {{price}}", variables)).isEqualTo("价格 $100");
    }
}
