package com.platform.workflow.service;

import com.platform.common.exception.BusinessException;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * {@link BpmnXmlValidator} 单测：合法 XML、格式错误、根节点错误、缺少 process、process 缺 id。
 */
class BpmnXmlValidatorTest {

    private final BpmnXmlValidator validator = new BpmnXmlValidator();

    private static final String MINIMAL_VALID = """
            <?xml version="1.0" encoding="UTF-8"?>
            <definitions xmlns="http://www.omg.org/spec/BPMN/20100524/MODEL"
                         xmlns:flowable="http://flowable.org/bpmn"
                         targetNamespace="http://example.com/bpmn">
              <process id="myProcess" name="My Process" isExecutable="true">
                <startEvent id="start"/>
                <endEvent id="end"/>
              </process>
            </definitions>
            """;

    @Test
    void acceptsValidBpmnAndReturnsProcessId() {
        assertThat(validator.validate(MINIMAL_VALID)).isEqualTo("myProcess");
    }

    @Test
    void rejectsBlankXml() {
        assertThatThrownBy(() -> validator.validate("   "))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("不能为空");
    }

    @Test
    void rejectsMalformedXml() {
        String malformed = "<definitions><process id=\"x\"></definitions>";
        assertThatThrownBy(() -> validator.validate(malformed))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("不是合法的 XML");
    }

    @Test
    void rejectsWrongRootElement() {
        assertThatThrownBy(() -> validator.validate("<foo/>"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("<definitions>");
    }

    @Test
    void rejectsXmlWithoutProcess() {
        String noProcess = """
                <definitions xmlns="http://www.omg.org/spec/BPMN/20100524/MODEL"></definitions>
                """;
        assertThatThrownBy(() -> validator.validate(noProcess))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("process");
    }

    @Test
    void rejectsProcessWithoutId() {
        String noId = """
                <definitions xmlns="http://www.omg.org/spec/BPMN/20100524/MODEL">
                  <process name="nameless" isExecutable="true"/>
                </definitions>
                """;
        assertThatThrownBy(() -> validator.validate(noId))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("id");
    }
}
