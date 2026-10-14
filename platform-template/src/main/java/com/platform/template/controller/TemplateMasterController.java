package com.platform.template.controller;

import com.platform.common.annotation.RequiresPermissions;
import com.platform.common.dto.ApiResponse;
import com.platform.common.dto.PageResponse;
import com.platform.template.dto.TemplateMasterRequest;
import com.platform.template.dto.TemplateResolveResult;
import com.platform.template.dto.TemplateVariantRequest;
import com.platform.template.entity.TemplateLocaleVariant;
import com.platform.template.entity.TemplateMaster;
import com.platform.template.service.TemplateLocaleVariantService;
import com.platform.template.service.TemplateMasterService;
import com.platform.template.service.TemplateResolverService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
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
 * 主模板 + locale 变体接口（平台底座，通用）。
 *
 * <p>路径 {@code /api/platform/templates}。主模板是稳定的标识与基线内容，
 * locale 变体在其下承载各语言版本；{@code /{id}/resolve} 按 locale 解析最终内容
 * （无启用变体时回退主模板基线）。不感知任何具体业务模块。</p>
 */
@RestController
@RequestMapping("/api/platform/templates")
@RequiredArgsConstructor
public class TemplateMasterController {

    private final TemplateMasterService masterService;
    private final TemplateLocaleVariantService variantService;
    private final TemplateResolverService resolverService;

    /** 主模板分页查询（关键字/分类/状态过滤） */
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<TemplateMaster>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Integer status) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        Pageable pageable = PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "id"));
        Page<TemplateMaster> result = masterService.search(keyword, category, status, pageable);
        return ResponseEntity.ok(ApiResponse.success(PageResponse.of(result)));
    }

    /** 主模板详情 */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TemplateMaster>> get(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(masterService.get(id)));
    }

    /** 新增主模板 */
    @PostMapping
    @RequiresPermissions("platform:template:create")
    public ResponseEntity<ApiResponse<TemplateMaster>> create(@RequestBody TemplateMasterRequest request) {
        TemplateMaster created = masterService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(created));
    }

    /** 修改主模板 */
    @PutMapping("/{id}")
    @RequiresPermissions("platform:template:update")
    public ResponseEntity<ApiResponse<TemplateMaster>> update(@PathVariable Long id,
                                                              @RequestBody TemplateMasterRequest request) {
        return ResponseEntity.ok(ApiResponse.success(masterService.update(id, request)));
    }

    /** 启用/停用主模板 */
    @PutMapping("/{id}/status")
    @RequiresPermissions("platform:template:update")
    public ResponseEntity<ApiResponse<TemplateMaster>> updateStatus(@PathVariable Long id,
                                                                    @RequestBody Map<String, Integer> body) {
        Integer status = body == null ? null : body.get("status");
        return ResponseEntity.ok(ApiResponse.success(masterService.updateStatus(id, status)));
    }

    /** 逻辑删除主模板（级联删除其下 locale 变体） */
    @DeleteMapping("/{id}")
    @RequiresPermissions("platform:template:delete")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        masterService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    /** 某主模板下的 locale 变体列表 */
    @GetMapping("/{id}/variants")
    public ResponseEntity<ApiResponse<List<TemplateLocaleVariant>>> listVariants(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(variantService.listByTemplate(id)));
    }

    /** 新增 locale 变体 */
    @PostMapping("/{id}/variants")
    @RequiresPermissions("platform:template:variant:create")
    public ResponseEntity<ApiResponse<TemplateLocaleVariant>> createVariant(
            @PathVariable Long id, @RequestBody TemplateVariantRequest request) {
        TemplateLocaleVariant created = variantService.create(id, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(created));
    }

    /**
     * 解析：给定主模板 + locale，返回最终使用的内容。
     * 命中启用变体时 {@code fallback=false}；否则回退主模板基线并置 {@code fallback=true}。
     */
    @GetMapping("/{id}/resolve")
    public ResponseEntity<ApiResponse<TemplateResolveResult>> resolve(@PathVariable Long id,
                                                                      @RequestParam String locale) {
        return ResponseEntity.ok(ApiResponse.success(resolverService.resolve(id, locale)));
    }
}
