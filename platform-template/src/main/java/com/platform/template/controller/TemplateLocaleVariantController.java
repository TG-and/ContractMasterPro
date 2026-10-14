package com.platform.template.controller;

import com.platform.common.annotation.RequiresPermissions;
import com.platform.common.dto.ApiResponse;
import com.platform.template.dto.TemplateVariantRequest;
import com.platform.template.entity.TemplateLocaleVariant;
import com.platform.template.entity.TemplateVariantVersion;
import com.platform.template.service.TemplateLocaleVariantService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * 模板 locale 变体接口（平台底座，通用）。
 *
 * <p>路径 {@code /api/platform/template-variants}。除内容修改外，提供
 * 「历史版本查看」与「回滚到某版本」（回滚生成新版本，不篡改历史）。</p>
 */
@RestController
@RequestMapping("/api/platform/template-variants")
@RequiredArgsConstructor
public class TemplateLocaleVariantController {

    private final TemplateLocaleVariantService variantService;

    /** 变体详情 */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TemplateLocaleVariant>> get(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(variantService.get(id)));
    }

    /** 修改变体（保存即生成历史快照并递增版本号） */
    @PutMapping("/{id}")
    @RequiresPermissions("platform:template:variant:update")
    public ResponseEntity<ApiResponse<TemplateLocaleVariant>> update(@PathVariable Long id,
                                                                     @RequestBody TemplateVariantRequest request) {
        return ResponseEntity.ok(ApiResponse.success(variantService.update(id, request)));
    }

    /** 启用/停用/置草稿 */
    @PutMapping("/{id}/status")
    @RequiresPermissions("platform:template:variant:status")
    public ResponseEntity<ApiResponse<TemplateLocaleVariant>> updateStatus(@PathVariable Long id,
                                                                           @RequestBody Map<String, Integer> body) {
        Integer status = body == null ? null : body.get("status");
        return ResponseEntity.ok(ApiResponse.success(variantService.updateStatus(id, status)));
    }

    /** 逻辑删除变体 */
    @DeleteMapping("/{id}")
    @RequiresPermissions("platform:template:variant:delete")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        variantService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    /** 历史版本列表（版本号倒序） */
    @GetMapping("/{id}/versions")
    public ResponseEntity<ApiResponse<List<TemplateVariantVersion>>> listVersions(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(variantService.listVersions(id)));
    }

    /** 查看指定历史版本内容 */
    @GetMapping("/{id}/versions/{versionNo}")
    public ResponseEntity<ApiResponse<TemplateVariantVersion>> getVersion(@PathVariable Long id,
                                                                          @PathVariable Integer versionNo) {
        return ResponseEntity.ok(ApiResponse.success(variantService.getVersion(id, versionNo)));
    }

    /** 回滚到指定历史版本（生成新版本，历史不变） */
    @PostMapping("/{id}/versions/{versionNo}/rollback")
    @RequiresPermissions("platform:template:variant:rollback")
    public ResponseEntity<ApiResponse<TemplateLocaleVariant>> rollback(@PathVariable Long id,
                                                                       @PathVariable Integer versionNo) {
        return ResponseEntity.ok(ApiResponse.success(variantService.rollback(id, versionNo)));
    }
}
