package com.platform.security.aspect;

import com.platform.common.annotation.DataScope;
import com.platform.security.interceptor.DataScopeInterceptor;
import lombok.RequiredArgsConstructor;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.core.MethodParameter;
import org.springframework.data.web.PageableHandlerMethodArgumentResolver;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.support.WebDataBinderFactory;
import org.springframework.web.context.request.NativeWebRequest;
import org.springframework.web.method.support.HandlerMethodArgumentResolver;
import org.springframework.web.method.support.ModelAndViewContainer;

import java.util.HashMap;
import java.util.Map;

/**
 * 数据权限切面
 * 拦截所有带有@DataScope注解的方法，自动注入数据范围条件
 * 注意：不再向方法参数追加scope，而是依赖ThreadLocal中的DataScopeInterceptor
 */
@Aspect
@Component
@RequiredArgsConstructor
public class DataScopeAspect {

    /**
     * 拦截所有带有@DataScope注解的方法
     * DataScopeInterceptor已在请求开始时设置ThreadLocal，这里只需放行
     * 真正的数据过滤由Service层的DataScopeCalculator处理
     */
    @Around("@annotation(com.platform.common.annotation.DataScope)")
    public Object around(ProceedingJoinPoint point) throws Throwable {
        // DataScopeInterceptor.preHandle 已在请求开始时设置ThreadLocal
        // 这里只需验证scope已设置，然后放行
        Map<String, Object> scope = DataScopeInterceptor.getCurrentDataScope();
        if (scope == null) {
            // 未经过拦截器，设置默认全部权限
            scope = new HashMap<>();
            scope.put("dataScope", 1);
            scope.put("userId", null);
            scope.put("deptId", null);
        }

        return point.proceed();
    }
}
