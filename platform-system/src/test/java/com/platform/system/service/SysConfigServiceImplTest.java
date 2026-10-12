package com.platform.system.service;

import com.platform.common.exception.BusinessException;
import com.platform.system.entity.SysConfig;
import com.platform.system.repository.SysConfigRepository;
import com.platform.system.service.impl.SysConfigServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link SysConfigServiceImpl} 单测：读缓存、写失效、内置参数禁删、键唯一、类型化取值。
 */
class SysConfigServiceImplTest {

    private SysConfigRepository repository;
    private SysConfigServiceImpl service;

    @BeforeEach
    void setUp() {
        repository = mock(SysConfigRepository.class);
        service = new SysConfigServiceImpl(repository);
    }

    @Test
    void repeatedReadsHitRepositoryOnceAndServeFromCache() {
        when(repository.findByConfigKey("file.max_size")).thenReturn(Optional.of(config("file.max_size", "number", "50")));

        assertThat(service.getValue("file.max_size")).isEqualTo("50");
        assertThat(service.getValue("file.max_size")).isEqualTo("50");
        assertThat(service.getValue("file.max_size", "1")).isEqualTo("50");

        verify(repository, times(1)).findByConfigKey("file.max_size");
    }

    @Test
    void updateInvalidatesCache() {
        when(repository.findByConfigKey("file.max_size")).thenReturn(Optional.of(config("file.max_size", "number", "50")));
        assertThat(service.getValue("file.max_size")).isEqualTo("50");
        // 命中缓存，不应再次查询
        assertThat(service.getValue("file.max_size")).isEqualTo("50");
        verify(repository, times(1)).findByConfigKey("file.max_size");

        SysConfig existing = config("file.max_size", "number", "50");
        existing.setId(1L);
        when(repository.findById(1L)).thenReturn(Optional.of(existing));
        when(repository.save(any(SysConfig.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SysConfig update = new SysConfig();
        update.setConfigName("附件大小上限(MB)");
        update.setConfigType("number");
        update.setConfigValue("99");
        update.setConfigGroup("file");
        service.updateConfig(1L, update);

        // 缓存已失效 → 重新读库拿到新值
        when(repository.findByConfigKey("file.max_size")).thenReturn(Optional.of(config("file.max_size", "number", "99")));
        assertThat(service.getValue("file.max_size")).isEqualTo("99");
        verify(repository, times(2)).findByConfigKey("file.max_size");
    }

    @Test
    void deleteBuiltinConfigIsRejected() {
        SysConfig builtin = config("platform.name", "string", "PlatformDemo");
        builtin.setId(1L);
        builtin.setBuiltin(Boolean.TRUE);
        when(repository.findById(1L)).thenReturn(Optional.of(builtin));

        assertThatThrownBy(() -> service.deleteConfig(1L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("内置参数不允许删除");
    }

    @Test
    void deleteNonBuiltinConfigSucceeds() {
        SysConfig custom = config("custom.key", "string", "v");
        custom.setId(2L);
        custom.setBuiltin(Boolean.FALSE);
        when(repository.findById(2L)).thenReturn(Optional.of(custom));

        service.deleteConfig(2L);

        verify(repository).delete(custom);
    }

    @Test
    void createRejectsDuplicateKeyAndInvalidType() {
        when(repository.existsByConfigKey("dup.key")).thenReturn(true);
        SysConfig duplicate = config("dup.key", "string", "v");
        duplicate.setConfigName("重复参数");
        assertThatThrownBy(() -> service.createConfig(duplicate))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("已存在");

        SysConfig invalid = config("bad.number", "number", "not-a-number");
        invalid.setConfigName("非法数字");
        when(repository.existsByConfigKey("bad.number")).thenReturn(false);
        assertThatThrownBy(() -> service.createConfig(invalid))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("数字");
    }

    @Test
    void typedValueParsesAccordingToConfigType() {
        when(repository.findByConfigKey("flag")).thenReturn(Optional.of(config("flag", "boolean", "true")));
        when(repository.findByConfigKey("size")).thenReturn(Optional.of(config("size", "number", "10")));

        assertThat(service.getTypedValue("flag")).isEqualTo(Boolean.TRUE);
        assertThat(service.getTypedValue("size")).isEqualTo(new java.math.BigDecimal("10"));
        assertThat(service.getBooleanValue("flag", false)).isTrue();
        assertThat(service.getIntValue("size", 0)).isEqualTo(10);
    }

    @Test
    void createAssignsDefaultsAndEvicts() {
        when(repository.existsByConfigKey("new.key")).thenReturn(false);
        when(repository.save(any(SysConfig.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SysConfig input = config("new.key", "string", "hello");
        input.setConfigName("新参数");
        input.setConfigGroup(null);
        SysConfig created = service.createConfig(input);

        assertThat(created.getConfigGroup()).isEqualTo("general");
        assertThat(created.getBuiltin()).isFalse();
        assertThat(created.getStatus()).isEqualTo(1);
    }

    private SysConfig config(String key, String type, String value) {
        SysConfig config = new SysConfig();
        config.setConfigKey(key);
        config.setConfigName(key);
        config.setConfigType(type);
        config.setConfigValue(value);
        config.setStatus(1);
        return config;
    }
}
