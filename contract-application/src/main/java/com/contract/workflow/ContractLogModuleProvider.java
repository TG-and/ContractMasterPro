package com.contract.workflow;

import com.platform.system.spi.LogModuleProvider;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * 合同业务向平台日志模块注册的模块选项。
 * <p>
 * 平台 {@code SysLogController#/options} 会先放入各业务模块通过 SPI 注册的选项，
 * 再追加平台内置的 {@code system}/{@code auth}，从而保持
 * {@code /api/system/logs/options} 返回内容与顺序不变。
 */
@Component
public class ContractLogModuleProvider implements LogModuleProvider {

    @Override
    public List<String[]> getModuleOptions() {
        return List.of(
                new String[]{"contract", "合同管理"},
                new String[]{"template", "模板管理"},
                new String[]{"approval", "审批管理"}
        );
    }
}
