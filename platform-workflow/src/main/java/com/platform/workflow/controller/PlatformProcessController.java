package com.platform.workflow.controller;

import com.platform.common.dto.ApiResponse;
import com.platform.workflow.dto.ProcessDefinitionResponse;
import com.platform.workflow.dto.ProcessMappingRequest;
import com.platform.workflow.dto.ProcessMappingResponse;
import com.platform.workflow.service.ProcessDefinitionService;
import com.platform.workflow.service.ProcessMappingService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * 流程映射配置接口（平台底座，通用）。
 *
 * <p>提供两类能力，路径统一在 {@code /api/platform/process} 下：</p>
 * <ul>
 *     <li>流程定义浏览与部署状态（{@code /definitions}）：列出已部署定义、只读预览 BPMN XML、
 *     上传/部署 BPMN XML、挂起/激活；</li>
 *     <li>业务映射配置（{@code /mappings}）：业务类型 → 流程定义 Key 的增删改查、启停、设默认。</li>
 * </ul>
 * <p>返回统一响应体 {@link ApiResponse}，异常交 {@code GlobalExceptionHandler}；不感知任何合同业务。</p>
 */
@RestController
@RequestMapping("/api/platform/process")
@RequiredArgsConstructor
public class PlatformProcessController {

    private final ProcessDefinitionService processDefinitionService;
    private final ProcessMappingService processMappingService;

    // ==================== 流程定义 ====================

    /** 已部署流程定义列表（key / 名称 / 版本 / 部署ID / 挂起状态 / 部署时间） */
    @GetMapping("/definitions")
    public ResponseEntity<ApiResponse<List<ProcessDefinitionResponse>>> listDefinitions() {
        return ResponseEntity.ok(ApiResponse.success(processDefinitionService.listProcessDefinitions()));
    }

    /** 查看某流程定义的 BPMN XML（只读预览） */
    @GetMapping("/definitions/{processDefinitionId}/bpmn-xml")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getBpmnXml(@PathVariable String processDefinitionId) {
        return ResponseEntity.ok(ApiResponse.success(xmlBody(processDefinitionService.getBpmnXml(processDefinitionId))));
    }

    /** 按 Key 查看最新版本流程定义的 BPMN XML */
    @GetMapping("/definitions/key/{processDefinitionKey}/bpmn-xml")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getBpmnXmlByKey(@PathVariable String processDefinitionKey) {
        return ResponseEntity.ok(ApiResponse.success(xmlBody(processDefinitionService.getBpmnXmlByKey(processDefinitionKey))));
    }

    /** 部署 BPMN XML（先做合法性校验，非法 XML 返回可读的 400） */
    @PostMapping("/definitions/deploy")
    public ResponseEntity<ApiResponse<Map<String, Object>>> deploy(@RequestBody DeployRequest request) {
        Map<String, Object> result = processDefinitionService.deploy(
                request == null ? null : request.getName(),
                request == null ? null : request.getKey(),
                request == null ? null : request.getBpmnXml());
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(result));
    }

    /** 挂起流程定义 */
    @PostMapping("/definitions/{processDefinitionId}/suspend")
    public ResponseEntity<ApiResponse<Void>> suspend(@PathVariable String processDefinitionId) {
        processDefinitionService.suspend(processDefinitionId);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    /** 激活流程定义 */
    @PostMapping("/definitions/{processDefinitionId}/activate")
    public ResponseEntity<ApiResponse<Void>> activate(@PathVariable String processDefinitionId) {
        processDefinitionService.activate(processDefinitionId);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    // ==================== 业务映射 ====================

    /** 映射列表 */
    @GetMapping("/mappings")
    public ResponseEntity<ApiResponse<List<ProcessMappingResponse>>> listMappings() {
        return ResponseEntity.ok(ApiResponse.success(processMappingService.list()));
    }

    /** 映射详情 */
    @GetMapping("/mappings/{id}")
    public ResponseEntity<ApiResponse<ProcessMappingResponse>> getMapping(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(processMappingService.get(id)));
    }

    /** 新增映射 */
    @PostMapping("/mappings")
    public ResponseEntity<ApiResponse<ProcessMappingResponse>> createMapping(
            @RequestBody ProcessMappingRequest request) {
        ProcessMappingResponse created = processMappingService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(created));
    }

    /** 修改映射 */
    @PutMapping("/mappings/{id}")
    public ResponseEntity<ApiResponse<ProcessMappingResponse>> updateMapping(
            @PathVariable Long id, @RequestBody ProcessMappingRequest request) {
        return ResponseEntity.ok(ApiResponse.success(processMappingService.update(id, request)));
    }

    /** 启用/停用映射 */
    @PutMapping("/mappings/{id}/status")
    public ResponseEntity<ApiResponse<ProcessMappingResponse>> updateMappingStatus(
            @PathVariable Long id, @RequestBody Map<String, Integer> body) {
        Integer status = body == null ? null : body.get("status");
        return ResponseEntity.ok(ApiResponse.success(processMappingService.updateStatus(id, status)));
    }

    /** 设为该业务类型的默认映射（冲突明确报错） */
    @PutMapping("/mappings/{id}/default")
    public ResponseEntity<ApiResponse<ProcessMappingResponse>> setDefaultMapping(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(processMappingService.setDefault(id)));
    }

    /** 取消默认标记 */
    @DeleteMapping("/mappings/{id}/default")
    public ResponseEntity<ApiResponse<ProcessMappingResponse>> clearDefaultMapping(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(processMappingService.clearDefault(id)));
    }

    /** 删除映射 */
    @DeleteMapping("/mappings/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMapping(@PathVariable Long id) {
        processMappingService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    /**
     * 按业务类型解析应使用的流程定义 Key（业务侧接入点的只读展示）。
     * 命中返回 processDefinitionKey，未命中 resolved=false。
     */
    @GetMapping("/resolve")
    public ResponseEntity<ApiResponse<Map<String, Object>>> resolve(@RequestParam String bizType) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("bizType", bizType);
        String key = processMappingService.resolveProcessDefinitionKey(bizType).orElse(null);
        body.put("resolved", key != null);
        body.put("processDefinitionKey", key);
        return ResponseEntity.ok(ApiResponse.success(body));
    }

    private Map<String, Object> xmlBody(String bpmnXml) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("bpmnXml", bpmnXml);
        return body;
    }

    /** 部署请求体 */
    @Data
    public static class DeployRequest {
        private String name;
        private String key;
        private String bpmnXml;
    }
}
