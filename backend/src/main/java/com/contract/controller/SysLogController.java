package com.contract.controller;

import com.contract.annotation.RequiresPermissions;
import com.contract.entity.SysLog;
import com.contract.service.SysLogService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 系统日志控制器
 */
@RestController
@RequestMapping("/api/system/logs")
@RequiredArgsConstructor
public class SysLogController {

    private final SysLogService sysLogService;

    /**
     * 获取日志列表（分页）
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getLogList(
            @RequestParam(required = false) String username,
            @RequestParam(required = false) String module,
            @RequestParam(required = false) String action,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime startTime,
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime endTime,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        // 处理日期范围
        LocalDateTime start = startTime;
        LocalDateTime end = endTime;

        // 如果只提供了开始日期，设置结束时间为当天最后一秒
        if (start != null && end == null) {
            end = LocalDateTime.now();
        }

        Page<SysLog> logPage = sysLogService.getLogList(username, module, action, status, start, end, page, size);

        Map<String, Object> result = new HashMap<>();
        result.put("content", logPage.getContent());
        result.put("totalElements", logPage.getTotalElements());
        result.put("totalPages", logPage.getTotalPages());
        result.put("number", logPage.getNumber());
        result.put("size", logPage.getSize());

        return ResponseEntity.ok(result);
    }

    /**
     * 获取日志详情
     */
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getLogById(@PathVariable Long id) {
        return sysLogService.getLogById(id)
                .map(log -> ResponseEntity.ok(Map.of(
                        "success", true,
                        "data", log
                )))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 获取日志统计数据
     */
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getLogStats() {
        Map<String, Object> stats = sysLogService.getStats();
        return ResponseEntity.ok(stats);
    }

    /**
     * 删除日志
     */
    @DeleteMapping("/{id}")
    @RequiresPermissions("system:log:delete")
    public ResponseEntity<Map<String, Object>> deleteLog(@PathVariable Long id) {
        try {
            sysLogService.deleteLog(id);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "日志删除成功"
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "删除日志失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 批量删除日志
     */
    @DeleteMapping("/batch")
    @RequiresPermissions("system:log:delete")
    public ResponseEntity<Map<String, Object>> deleteLogs(@RequestBody List<Long> ids) {
        try {
            sysLogService.deleteLogs(ids);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "批量删除成功"
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "批量删除失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 清空所有日志
     */
    @DeleteMapping("/clear")
    @RequiresPermissions("system:log:delete")
    public ResponseEntity<Map<String, Object>> clearLogs() {
        try {
            sysLogService.clearAllLogs();
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "日志清空成功"
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "清空日志失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取操作类型选项
     */
    @GetMapping("/options")
    public ResponseEntity<Map<String, Object>> getLogOptions() {
        Map<String, Object> options = new HashMap<>();

        // 模块选项
        options.put("modules", new String[][]{
                {"contract", "合同管理"},
                {"template", "模板管理"},
                {"approval", "审批管理"},
                {"system", "系统管理"},
                {"auth", "认证管理"}
        });

        // 操作类型选项
        options.put("actions", new String[][]{
                {"create", "创建"},
                {"edit", "编辑"},
                {"delete", "删除"},
                {"approve", "审批"},
                {"login", "登录"},
                {"logout", "退出"},
                {"export", "导出"},
                {"import", "导入"}
        });

        // 状态选项
        options.put("statuses", new String[][]{
                {"success", "成功"},
                {"failed", "失败"}
        });

        return ResponseEntity.ok(options);
    }
}
