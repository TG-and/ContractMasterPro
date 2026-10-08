package com.platform.common.annotation;

import java.lang.annotation.*;

/**
 * 字段级权限注解
 * 标注在Controller方法上，指定需要字段级权限控制的实体类型
 */
@Target({ElementType.METHOD})
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface FieldPermission {

    /**
     * 实体类型（如 SysUser.class / 任意业务实体 class）
     */
    Class<?> entity();

    /**
     * 字段权限检查模式
     * read: 只检查读权限
     * write: 只检查写权限
     * both: 同时检查读写权限
     */
    String mode() default "read";
}
