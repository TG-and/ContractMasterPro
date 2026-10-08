package com.platform.system.service;

import com.platform.system.entity.SysConfig;
import java.util.List;

public interface SysConfigService {
    List<SysConfig> getAllConfigs();
    List<SysConfig> getConfigsByType(String type);
    SysConfig getConfigByKey(String key);
    String getValue(String key);
    String getValue(String key, String defaultValue);
    Integer getIntValue(String key, Integer defaultValue);
    Boolean getBooleanValue(String key, Boolean defaultValue);
    SysConfig createConfig(SysConfig config);
    SysConfig updateConfig(Long id, SysConfig config);
    void deleteConfig(Long id);
    void initDefaultConfigs();
}
