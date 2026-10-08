package com.platform.system.spi;

import java.util.List;

/**
 * 日志模块下拉选项提供者（SPI）。
 * <p>
 * 平台底座只内置 {@code system}/{@code auth} 等平台自身的模块选项；
 * 业务模块通过实现本接口，向日志查询界面注册自己的模块选项，
 * 从而避免在底座里写死任何业务模块名。
 */
public interface LogModuleProvider {

    /**
     * 返回形如 {@code [{"moduleCode","模块名称"}]} 的选项列表。
     */
    List<String[]> getModuleOptions();
}
