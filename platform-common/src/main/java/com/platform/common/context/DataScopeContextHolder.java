package com.platform.common.context;

import java.util.Map;

/**
 * 数据权限上下文（ThreadLocal）。
 * <p>
 * 由 {@code platform-security} 的认证/数据权限拦截器在请求开始时写入，
 * 由 {@code platform-system} 的数据权限计算器读取。
 * 放在 {@code platform-common} 是为了避免 security 与 system 模块之间的循环依赖。
 */
public final class DataScopeContextHolder {

    private static final ThreadLocal<Map<String, Object>> HOLDER = new ThreadLocal<>();

    private DataScopeContextHolder() {
    }

    public static void set(Map<String, Object> scope) {
        HOLDER.set(scope);
    }

    public static Map<String, Object> get() {
        return HOLDER.get();
    }

    public static void clear() {
        HOLDER.remove();
    }
}
