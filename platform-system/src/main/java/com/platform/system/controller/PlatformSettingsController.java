package com.platform.system.controller;

import com.platform.common.annotation.RequiresPermissions;
import com.platform.common.dto.ApiResponse;
import com.platform.system.dto.NotificationTemplateRequest;
import com.platform.system.dto.NotificationTemplateResponse;
import com.platform.system.dto.TemplateRenderRequest;
import com.platform.system.dto.TemplateRenderResponse;
import com.platform.system.entity.SysConfig;
import com.platform.system.service.NotificationTemplateService;
import com.platform.system.service.SysConfigService;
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

import java.util.List;
import java.util.Map;

/**
 * 统一设置中心接口（平台底座，通用）。
 *
 * <p>路径统一在 {@code /api/platform/settings} 下，参数与通知模板分子路径；
 * 返回统一响应体 {@link ApiResponse}，异常交 {@code GlobalExceptionHandler}。
 * 不感知任何合同业务。</p>
 */
@RestController
@RequestMapping("/api/platform/settings")
@RequiredArgsConstructor
public class PlatformSettingsController {

    private final SysConfigService configService;
    private final NotificationTemplateService templateService;

    // ==================== 系统参数 ====================

    /** 参数列表（可按分组 / 值类型筛选） */
    @GetMapping("/configs")
    public ResponseEntity<ApiResponse<List<SysConfig>>> listConfigs(
            @RequestParam(required = false) String group,
            @RequestParam(required = false) String type) {
        return ResponseEntity.ok(ApiResponse.success(configService.getConfigs(group, type)));
    }

    /** 参数分组列表（设置中心分组筛选用） */
    @GetMapping("/configs/groups")
    public ResponseEntity<ApiResponse<List<String>>> listConfigGroups() {
        return ResponseEntity.ok(ApiResponse.success(configService.getGroups()));
    }

    /** 参数详情 */
    @GetMapping("/configs/{id}")
    public ResponseEntity<ApiResponse<SysConfig>> getConfig(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(configService.getConfigById(id)));
    }

    /** 新增参数 */
    @PostMapping("/configs")
    @RequiresPermissions("platform:settings:config:create")
    public ResponseEntity<ApiResponse<SysConfig>> createConfig(@RequestBody SysConfig config) {
        SysConfig created = configService.createConfig(config);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(created));
    }

    /** 修改参数（内置参数只能改值） */
    @PutMapping("/configs/{id}")
    @RequiresPermissions("platform:settings:config:update")
    public ResponseEntity<ApiResponse<SysConfig>> updateConfig(@PathVariable Long id, @RequestBody SysConfig config) {
        return ResponseEntity.ok(ApiResponse.success(configService.updateConfig(id, config)));
    }

    /** 删除参数（内置参数不允许删除） */
    @DeleteMapping("/configs/{id}")
    @RequiresPermissions("platform:settings:config:delete")
    public ResponseEntity<ApiResponse<Void>> deleteConfig(@PathVariable Long id) {
        configService.deleteConfig(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    // ==================== 通知模板 ====================

    /** 模板列表（可按语言筛选） */
    @GetMapping("/templates")
    public ResponseEntity<ApiResponse<List<NotificationTemplateResponse>>> listTemplates(
            @RequestParam(required = false) String locale) {
        return ResponseEntity.ok(ApiResponse.success(templateService.list(locale)));
    }

    /** 模板详情 */
    @GetMapping("/templates/{id}")
    public ResponseEntity<ApiResponse<NotificationTemplateResponse>> getTemplate(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(templateService.get(id)));
    }

    /** 新增模板 */
    @PostMapping("/templates")
    @RequiresPermissions("platform:settings:template:create")
    public ResponseEntity<ApiResponse<NotificationTemplateResponse>> createTemplate(
            @RequestBody NotificationTemplateRequest request) {
        NotificationTemplateResponse created = templateService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(created));
    }

    /** 修改模板 */
    @PutMapping("/templates/{id}")
    @RequiresPermissions("platform:settings:template:update")
    public ResponseEntity<ApiResponse<NotificationTemplateResponse>> updateTemplate(
            @PathVariable Long id, @RequestBody NotificationTemplateRequest request) {
        return ResponseEntity.ok(ApiResponse.success(templateService.update(id, request)));
    }

    /** 删除模板 */
    @DeleteMapping("/templates/{id}")
    @RequiresPermissions("platform:settings:template:delete")
    public ResponseEntity<ApiResponse<Void>> deleteTemplate(@PathVariable Long id) {
        templateService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    /** 预览渲染任意模板内容（无需先保存） */
    @PostMapping("/templates/render")
    public ResponseEntity<ApiResponse<TemplateRenderResponse>> renderTemplate(
            @RequestBody TemplateRenderRequest request) {
        return ResponseEntity.ok(ApiResponse.success(templateService.renderRaw(
                request == null ? null : request.getTitleTemplate(),
                request == null ? null : request.getBodyTemplate(),
                request == null ? null : request.getVariables())));
    }

    /** 按 id 渲染已保存模板 */
    @PostMapping("/templates/{id}/render")
    public ResponseEntity<ApiResponse<TemplateRenderResponse>> renderTemplateById(
            @PathVariable Long id, @RequestBody(required = false) Map<String, Object> variables) {
        return ResponseEntity.ok(ApiResponse.success(templateService.render(id, variables)));
    }

    /** 列出模板内容中用到的占位符 */
    @PostMapping("/templates/placeholders")
    public ResponseEntity<ApiResponse<List<String>>> listPlaceholders(@RequestBody Map<String, String> body) {
        String content = body == null ? null : body.get("content");
        return ResponseEntity.ok(ApiResponse.success(templateService.placeholders(content)));
    }
}
