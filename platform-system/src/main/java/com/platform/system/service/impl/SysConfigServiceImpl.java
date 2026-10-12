package com.platform.system.service.impl;

import com.platform.common.exception.BusinessException;
import com.platform.system.entity.SysConfig;
import com.platform.system.repository.SysConfigRepository;
import com.platform.system.service.SysConfigService;
import com.platform.system.settings.ConfigValueParser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SysConfigServiceImpl implements SysConfigService {

    private final SysConfigRepository repository;

    /**
     * 参数值读缓存（读多写少）。key → configValue；
     * 任何写操作都会失效对应 key，避免读到旧值。
     */
    private final Map<String, String> valueCache = new ConcurrentHashMap<>();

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
        return repository.findAllByOrderByConfigGroupAscSortAscIdAsc();
    }

    @Override
    public List<SysConfig> getConfigs(String group, String type) {
        String g = trimToNull(group);
        String t = trimToNull(type);
        if (g == null && t == null) {
            return getAllConfigs();
        }
        if (g == null) {
            return repository.findByConfigTypeOrderBySortAscIdAsc(t);
        }
        if (t == null) {
            return repository.findByConfigGroupOrderBySortAscIdAsc(g);
        }
        return repository.findByConfigGroupAndConfigTypeOrderBySortAscIdAsc(g, t);
    }

    @Override
    public List<String> getGroups() {
        return getAllConfigs().stream()
                .map(c -> c.getConfigGroup() == null || c.getConfigGroup().isBlank() ? "general" : c.getConfigGroup())
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

    @Override
    public List<SysConfig> getConfigsByType(String type) {
        return repository.findByConfigType(type);
    }

    @Override
    public SysConfig getConfigByKey(String key) {
        if (key == null) {
            return null;
        }
        return repository.findByConfigKey(key).orElse(null);
    }

    @Override
    public SysConfig getConfigById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("参数不存在"));
    }

    @Override
    public Object getTypedValue(String key) {
        SysConfig config = getConfigByKey(key);
        if (config == null) {
            return null;
        }
        return ConfigValueParser.parse(config.getConfigType(), config.getConfigValue());
    }

    @Override
    public String getValue(String key) {
        return getValue(key, "");
    }

    @Override
    public String getValue(String key, String defaultValue) {
        if (key == null) {
            return defaultValue;
        }
        String cached = valueCache.get(key);
        if (cached != null) {
            return cached;
        }
        String value = repository.findByConfigKey(key)
                .map(SysConfig::getConfigValue)
                .orElse(null);
        if (value != null) {
            valueCache.put(key, value);
        }
        return value == null ? defaultValue : value;
    }

    @Override
    public Integer getIntValue(String key, Integer defaultValue) {
        try {
            Object parsed = ConfigValueParser.parse(ConfigValueParser.TYPE_NUMBER, getValue(key, null));
            return parsed == null ? defaultValue : ((java.math.BigDecimal) parsed).intValue();
        } catch (RuntimeException e) {
            return defaultValue;
        }
    }

    @Override
    public Boolean getBooleanValue(String key, Boolean defaultValue) {
        try {
            Object parsed = ConfigValueParser.parse(ConfigValueParser.TYPE_BOOLEAN, getValue(key, null));
            return parsed == null ? defaultValue : (Boolean) parsed;
        } catch (RuntimeException e) {
            return defaultValue;
        }
    }

    @Override
    @Transactional
    public SysConfig createConfig(SysConfig config) {
        if (config == null) {
            throw BusinessException.badRequest("参数不能为空");
        }
        String key = trimToNull(config.getConfigKey());
        if (key == null) {
            throw BusinessException.badRequest("参数键不能为空");
        }
        if (repository.existsByConfigKey(key)) {
            throw BusinessException.badRequest("参数键已存在: " + key);
        }
        applyAndValidate(config, key, true);
        SysConfig saved = repository.save(config);
        evict(key);
        return saved;
    }

    @Override
    @Transactional
    public SysConfig updateConfig(Long id, SysConfig config) {
        SysConfig existing = repository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("参数不存在"));
        if (config == null) {
            throw BusinessException.badRequest("参数不能为空");
        }
        applyAndValidate(config, existing.getConfigKey(), false);
        existing.setConfigName(config.getConfigName());
        existing.setConfigType(config.getConfigType());
        existing.setConfigValue(config.getConfigValue());
        existing.setConfigGroup(config.getConfigGroup());
        existing.setDescription(config.getDescription());
        existing.setStatus(config.getStatus());
        existing.setSort(config.getSort());
        if (config.getBuiltin() != null) {
            existing.setBuiltin(config.getBuiltin());
        }
        SysConfig saved = repository.save(existing);
        evict(existing.getConfigKey());
        return saved;
    }

    @Override
    @Transactional
    public void deleteConfig(Long id) {
        SysConfig existing = repository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("参数不存在"));
        if (Boolean.TRUE.equals(existing.getBuiltin())) {
            throw BusinessException.badRequest("内置参数不允许删除: " + existing.getConfigKey());
        }
        repository.delete(existing);
        evict(existing.getConfigKey());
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
                config.setBuiltin(true);
                if (key.startsWith("ai.")) {
                    config.setConfigType(ConfigValueParser.TYPE_STRING);
                    config.setConfigGroup("ai");
                } else if (key.startsWith("approval.")) {
                    config.setConfigType(ConfigValueParser.TYPE_NUMBER);
                    config.setConfigGroup("approval");
                } else if (key.startsWith("file.")) {
                    config.setConfigType(key.contains("types") ? ConfigValueParser.TYPE_STRING : ConfigValueParser.TYPE_NUMBER);
                    config.setConfigGroup("file");
                } else {
                    config.setConfigGroup("general");
                }
                repository.save(config);
                evict(key);
            }
        });
    }

    /**
     * 归一化并校验写入字段；newConfig 为 true 时补齐默认值。
     */
    private void applyAndValidate(SysConfig config, String key, boolean newConfig) {
        if (trimToNull(config.getConfigName()) == null) {
            throw BusinessException.badRequest("参数名称不能为空");
        }
        config.setConfigKey(key);
        config.setConfigName(config.getConfigName().trim());
        String group = trimToNull(config.getConfigGroup());
        config.setConfigGroup(group == null ? "general" : group);
        String type = ConfigValueParser.normalizeType(config.getConfigType());
        config.setConfigType(type);
        ConfigValueParser.validate(type, config.getConfigValue());
        if (config.getStatus() == null) {
            config.setStatus(1);
        }
        if (config.getSort() == null) {
            config.setSort(0);
        }
        if (config.getBuiltin() == null) {
            config.setBuiltin(Boolean.FALSE);
        }
    }

    private void evict(String key) {
        if (key != null) {
            valueCache.remove(key);
        }
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
