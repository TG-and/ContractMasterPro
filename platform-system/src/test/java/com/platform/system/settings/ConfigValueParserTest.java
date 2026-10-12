package com.platform.system.settings;

import com.platform.common.exception.BusinessException;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * {@link ConfigValueParser} 单测：四种值类型解析 + 非法值/非法类型。
 */
class ConfigValueParserTest {

    @Test
    void stringTypeKeepsRawValue() {
        assertThat(ConfigValueParser.parse("string", "hello")).isEqualTo("hello");
        // 历史类型 text 等价 string
        assertThat(ConfigValueParser.normalizeType("text")).isEqualTo(ConfigValueParser.TYPE_STRING);
        assertThat(ConfigValueParser.parse(null, "任意值")).isEqualTo("任意值");
    }

    @Test
    void numberTypeParsesBigDecimal() {
        assertThat(ConfigValueParser.parse("number", "42")).isEqualTo(new BigDecimal("42"));
        assertThat(ConfigValueParser.parse("NUMBER", " 3.14 ")).isEqualTo(new BigDecimal("3.14"));
    }

    @Test
    void numberTypeRejectsNonNumeric() {
        assertThatThrownBy(() -> ConfigValueParser.parse("number", "abc"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("数字");
    }

    @Test
    void booleanTypeAcceptsCommonForms() {
        assertThat(ConfigValueParser.parse("boolean", "true")).isEqualTo(Boolean.TRUE);
        assertThat(ConfigValueParser.parse("boolean", "1")).isEqualTo(Boolean.TRUE);
        assertThat(ConfigValueParser.parse("boolean", "FALSE")).isEqualTo(Boolean.FALSE);
        assertThat(ConfigValueParser.parse("boolean", "0")).isEqualTo(Boolean.FALSE);
    }

    @Test
    void booleanTypeRejectsOtherValues() {
        assertThatThrownBy(() -> ConfigValueParser.parse("boolean", "yes"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("布尔");
    }

    @Test
    void jsonTypeParsesObjectAndArray() {
        Object object = ConfigValueParser.parse("json", "{\"enabled\":true,\"size\":10}");
        assertThat(object).isInstanceOf(Map.class);
        assertThat(((Map<?, ?>) object).get("enabled")).isEqualTo(Boolean.TRUE);
        assertThat(((Map<?, ?>) object).get("size")).isEqualTo(10);

        assertThat(ConfigValueParser.parse("json", "[1,2,3]")).asList().containsExactly(1, 2, 3);
    }

    @Test
    void jsonTypeRejectsMalformedJson() {
        assertThatThrownBy(() -> ConfigValueParser.parse("json", "{not-json"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("JSON");
    }

    @Test
    void unsupportedTypeRejected() {
        assertThatThrownBy(() -> ConfigValueParser.normalizeType("xml"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("不支持");
    }

    @Test
    void nullValueParsesToNull() {
        assertThat(ConfigValueParser.parse("number", null)).isNull();
        assertThat(ConfigValueParser.parse("json", null)).isNull();
    }
}
