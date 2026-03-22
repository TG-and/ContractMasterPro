package com.contract.aspect;

import com.contract.annotation.DataScope;
import com.contract.interceptor.DataScopeInterceptor;
import lombok.RequiredArgsConstructor;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

import java.util.Map;

/**
 * 数据权限切面
 * 拦截所有带有@DataScope注解的方法，自动注入数据范围条件
 */
@Aspect
@Component
@RequiredArgsConstructor
public class DataScopeAspect {

    /**
     * 拦截所有带有@DataScope注解的方法，自动注入数据范围条件
     */
    @Around("@annotation(DataScope)")
    public Object around(ProceedingJoinPoint point) throws Throwable {
        Map<String, Object> scope = DataScopeInterceptor.getCurrentDataScope();
        if (scope == null) {
            scope = Map.of("dataScope", 1); // 默认全部
        }

        // 将数据范围作为参数传递给方法
        Object[] args = point.getArgs();
        Object[] newArgs = new Object[args.length + 1];
        System.arraycopy(args, 0, newArgs, 0, args.length);
        newArgs[args.length] = scope;

        return point.proceed(newArgs);
    }
}
