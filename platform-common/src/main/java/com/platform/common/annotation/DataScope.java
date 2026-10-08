package com.platform.common.annotation;

import java.lang.annotation.*;

/**
 * 数据权限注解
 * 标注在方法上，自动注入数据范围条件
 */
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface DataScope {
}
