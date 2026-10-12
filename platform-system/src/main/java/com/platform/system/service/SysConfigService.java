package com.platform.system.service;

import com.platform.system.entity.SysConfig;
import java.util.List;

public interface SysConfigService {
    List<SysConfig> getAllConfigs();

    /**
     * 按分组 / 值类型筛选参数（任一可为空表示不限）。
     */
    List<SysConfig> getConfigs(String group, String type);

    /**
     * 全部参数分组（去重、排序），用于设置中心分组筛选。
     */
    List<String> getGroups();

    List<SysConfig> getConfigsByType(String type);
    SysConfig getConfigByKey(String key);
    SysConfig getConfigById(Long id);

    /**
     * 按值类型解析后的参数值（string → String，number → BigDecimal，
     * boolean → Boolean，json → Jackson 对象）。
     */
    Object getTypedValue(String key);

    String getValue(String key);
    String getValue(String key, String defaultValue);
    Integer getIntValue(String key, Integer defaultValue);
    Boolean getBooleanValue(String key, Boolean defaultValue);
    SysConfig createConfig(SysConfig config);
    SysConfig updateConfig(Long id, SysConfig config);
    void deleteConfig(Long id);
    void initDefaultConfigs();
}
