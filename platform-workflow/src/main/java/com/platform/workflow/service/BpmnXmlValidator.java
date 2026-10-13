package com.platform.workflow.service;

import com.platform.common.exception.BusinessException;
import org.springframework.stereotype.Component;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;
import org.xml.sax.ErrorHandler;
import org.xml.sax.InputSource;
import org.xml.sax.SAXException;
import org.xml.sax.SAXParseException;

import javax.xml.XMLConstants;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.parsers.ParserConfigurationException;
import java.io.IOException;
import java.io.StringReader;

/**
 * BPMN XML 合法性校验（平台底座）。
 *
 * <p>部署前先做一层与业务无关的静态校验：XML 必须格式良好、根节点为 {@code <definitions>}、
 * 至少包含一个带 {@code id} 的 {@code <process>}。校验失败抛出可读的
 * {@link BusinessException}（400），而不是让 Flowable 解析异常冒泡成 500。</p>
 *
 * <p>已禁用 DOCTYPE / 外部实体，避免 XXE。</p>
 */
@Component
public class BpmnXmlValidator {

    /**
     * 校验 BPMN XML，返回其中的流程定义 id（用于缺省 key）。
     *
     * @param bpmnXml 待校验的 BPMN 2.0 XML
     * @return 其中第一个 {@code <process id="...">} 的 id
     * @throws BusinessException 校验失败（400，可读消息）
     */
    public String validate(String bpmnXml) {
        if (bpmnXml == null || bpmnXml.isBlank()) {
            throw BusinessException.badRequest("BPMN XML 不能为空");
        }

        Document document = parse(bpmnXml);

        Element root = document.getDocumentElement();
        if (root == null || !"definitions".equals(root.getLocalName())) {
            throw BusinessException.badRequest("BPMN XML 根节点必须是 <definitions>");
        }

        NodeList processes = document.getElementsByTagNameNS("*", "process");
        if (processes.getLength() == 0) {
            throw BusinessException.badRequest("BPMN XML 缺少 <process> 流程定义");
        }
        for (int i = 0; i < processes.getLength(); i++) {
            Element process = (Element) processes.item(i);
            String id = process.getAttribute("id");
            if (id != null && !id.isBlank()) {
                return id.trim();
            }
        }
        throw BusinessException.badRequest("BPMN XML 的 <process> 缺少 id 属性");
    }

    private Document parse(String bpmnXml) {
        try {
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            factory.setNamespaceAware(true);
            factory.setExpandEntityReferences(false);
            setFeatureQuietly(factory, XMLConstants.FEATURE_SECURE_PROCESSING, true);
            setFeatureQuietly(factory, "http://apache.org/xml/features/disallow-doctype-decl", true);

            DocumentBuilder builder = factory.newDocumentBuilder();
            builder.setErrorHandler(new StrictErrorHandler());
            return builder.parse(new InputSource(new StringReader(bpmnXml)));
        } catch (SAXException e) {
            throw BusinessException.badRequest("BPMN XML 不是合法的 XML: " + e.getMessage());
        } catch (IOException e) {
            throw BusinessException.badRequest("BPMN XML 读取失败: " + e.getMessage());
        } catch (ParserConfigurationException e) {
            throw BusinessException.badRequest("BPMN XML 解析器初始化失败: " + e.getMessage());
        }
    }

    private void setFeatureQuietly(DocumentBuilderFactory factory, String feature, boolean value) {
        try {
            factory.setFeature(feature, value);
        } catch (ParserConfigurationException ignored) {
            // 不同 XML 解析实现可能不支持该特性，忽略即可（不影响主校验）
        }
    }

    /** 把可恢复错误也视为非法，避免"带错误但能解析"的 XML 进入部署。 */
    private static class StrictErrorHandler implements ErrorHandler {
        @Override
        public void warning(SAXParseException exception) {
            // 警告不阻断
        }

        @Override
        public void error(SAXParseException exception) throws SAXException {
            throw exception;
        }

        @Override
        public void fatalError(SAXParseException exception) throws SAXException {
            throw exception;
        }
    }
}
