package com.platform.common.annotation;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * 权限校验注解
 * 使用在Controller方法上，用于指定访问该方法所需的权限
 */
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface RequiresPermissions {
    /**
     * 所需的权限代码数组
     * 用户必须拥有所有指定的权限才能访问该方法
     */
    String[] value();
}
