package com.platform.common.annotation;

import java.lang.annotation.*;

/**
 * 平台权限注解
 * 支持多权限校验，支持AND/OR逻辑
 */
@Target({ElementType.METHOD, ElementType.TYPE})
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface PlatformPermission {

    String[] value() default {};

    Logical logical() default Logical.AND;

    String module() default "";

    String action() default "";

    enum Logical {
        AND,
        OR
    }
}
