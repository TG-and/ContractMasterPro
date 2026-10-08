package com.platform.system.controller;

import com.platform.common.annotation.RequiresPermissions;
import com.platform.system.entity.SysConfig;
import com.platform.system.service.SysConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/system/config")
@RequiredArgsConstructor
public class SysConfigController {

    private final SysConfigService configService;

    @GetMapping
    public ResponseEntity<List<SysConfig>> getAllConfigs() {
        return ResponseEntity.ok(configService.getAllConfigs());
    }

    @GetMapping("/{key}")
    public ResponseEntity<SysConfig> getConfigByKey(@PathVariable String key) {
        SysConfig config = configService.getConfigByKey(key);
        if (config == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(config);
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<SysConfig>> getConfigsByType(@PathVariable String type) {
        return ResponseEntity.ok(configService.getConfigsByType(type));
    }

    @PostMapping
    @RequiresPermissions("system:config:create")
    public ResponseEntity<SysConfig> createConfig(@RequestBody SysConfig config) {
        return ResponseEntity.ok(configService.createConfig(config));
    }

    @PutMapping("/{id}")
    @RequiresPermissions("system:config:update")
    public ResponseEntity<SysConfig> updateConfig(@PathVariable Long id, @RequestBody SysConfig config) {
        return ResponseEntity.ok(configService.updateConfig(id, config));
    }

    @DeleteMapping("/{id}")
    @RequiresPermissions("system:config:delete")
    public ResponseEntity<Void> deleteConfig(@PathVariable Long id) {
        configService.deleteConfig(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/init")
    public ResponseEntity<Map<String, Object>> initDefaultConfigs() {
        configService.initDefaultConfigs();
        return ResponseEntity.ok(Map.of("success", true, "message", "默认配置初始化完成"));
    }
}
