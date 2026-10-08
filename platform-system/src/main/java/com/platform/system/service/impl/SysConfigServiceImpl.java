package com.platform.system.service.impl;

import com.platform.system.entity.SysConfig;
import com.platform.system.repository.SysConfigRepository;
import com.platform.system.service.SysConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
@RequiredArgsConstructor
public class SysConfigServiceImpl implements SysConfigService {

    private final SysConfigRepository repository;

    private static final Map<String, String> DEFAULT_CONFIGS = Map.of(
        "ai.api_url", "http://localhost:11434/v1/chat/completions",
        "ai.api_key", "",
        "ai.default_model", "qwen2.5",
        "ai.timeout", "30",
        "approval.timeout_hours", "72",
        "approval.reminder_interval", "24",
        "file.max_size", "50",
        "file.allowed_types", "doc,docx,pdf"
    );

    @Override
    public List<SysConfig> getAllConfigs() {
        return repository.findAll();
    }

    @Override
    public List<SysConfig> getConfigsByType(String type) {
        return repository.findByConfigType(type);
    }

    @Override
    public SysConfig getConfigByKey(String key) {
        return repository.findByConfigKey(key).orElse(null);
    }

    @Override
    public String getValue(String key) {
        return getValue(key, "");
    }

    @Override
    public String getValue(String key, String defaultValue) {
        return repository.findByConfigKey(key)
            .map(SysConfig::getConfigValue)
            .orElse(defaultValue);
    }

    @Override
    public Integer getIntValue(String key, Integer defaultValue) {
        return repository.findByConfigKey(key)
            .map(c -> {
                try { return Integer.parseInt(c.getConfigValue()); }
                catch (NumberFormatException e) { return defaultValue; }
            })
            .orElse(defaultValue);
    }

    @Override
    public Boolean getBooleanValue(String key, Boolean defaultValue) {
        return repository.findByConfigKey(key)
            .map(c -> "true".equalsIgnoreCase(c.getConfigValue()) || "1".equals(c.getConfigValue()))
            .orElse(defaultValue);
    }

    @Override
    @Transactional
    public SysConfig createConfig(SysConfig config) {
        if (repository.existsByConfigKey(config.getConfigKey())) {
            throw new IllegalArgumentException("配置项已存在: " + config.getConfigKey());
        }
        return repository.save(config);
    }

    @Override
    @Transactional
    public SysConfig updateConfig(Long id, SysConfig config) {
        SysConfig existing = repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("配置项不存在"));
        existing.setConfigName(config.getConfigName());
        existing.setConfigType(config.getConfigType());
        existing.setConfigValue(config.getConfigValue());
        existing.setDescription(config.getDescription());
        existing.setStatus(config.getStatus());
        existing.setSort(config.getSort());
        return repository.save(existing);
    }

    @Override
    @Transactional
    public void deleteConfig(Long id) {
        repository.deleteById(id);
    }

    @Override
    @Transactional
    public void initDefaultConfigs() {
        DEFAULT_CONFIGS.forEach((key, value) -> {
            if (!repository.existsByConfigKey(key)) {
                SysConfig config = new SysConfig();
                config.setConfigKey(key);
                config.setConfigName(key);
                config.setConfigValue(value);
                config.setStatus(1);
                if (key.startsWith("ai.")) {
                    config.setConfigType("text");
                } else if (key.startsWith("approval.")) {
                    config.setConfigType("number");
                } else if (key.startsWith("file.")) {
                    config.setConfigType(key.contains("types") ? "text" : "number");
                }
                repository.save(config);
            }
        });
    }
}
