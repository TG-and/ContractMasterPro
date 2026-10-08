package com.platform.common.aspect;

import com.platform.common.dto.ApiResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.util.Arrays;

/**
 * API日志切面
 * 记录所有API请求和响应
 */
@Slf4j
@Aspect
@Component
@RequiredArgsConstructor
public class ApiLoggingAspect {

    private final ObjectMapper objectMapper;

    @Pointcut("within(@org.springframework.web.bind.annotation.RestController *)")
    public void controllerPointcut() {
    }

    @Around("controllerPointcut()")
    public Object around(ProceedingJoinPoint point) throws Throwable {
        long startTime = System.currentTimeMillis();
        
        HttpServletRequest request = getRequest();
        String method = request != null ? request.getMethod() : "UNKNOWN";
        String uri = request != null ? request.getRequestURI() : "UNKNOWN";
        String className = point.getSignature().getDeclaringTypeName();
        String methodName = point.getSignature().getName();
        Object[] args = point.getArgs();

        log.info("[API] {} {} -> {}.{}() - Args: {}", 
                method, uri, className, methodName, 
                args.length > 0 ? Arrays.toString(args) : "[]");

        Object result = null;
        Exception exception = null;
        
        try {
            result = point.proceed();
            return result;
        } catch (Exception e) {
            exception = e;
            throw e;
        } finally {
            long duration = System.currentTimeMillis() - startTime;
            
            if (exception != null) {
                log.error("[API] {} {} -> {}.{}() - Error: {} ({}ms)", 
                        method, uri, className, methodName, 
                        exception.getMessage(), duration);
            } else {
                String resultStr = formatResult(result);
                log.info("[API] {} {} -> {}.{}() - Result: {} ({}ms)", 
                        method, uri, className, methodName, 
                        resultStr, duration);
            }
        }
    }

    private HttpServletRequest getRequest() {
        ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        return attributes != null ? attributes.getRequest() : null;
    }

    private String formatResult(Object result) {
        if (result == null) {
            return "null";
        }
        if (result instanceof ApiResponse<?> response) {
            return String.format("ApiResponse[success=%s, code=%s]", 
                    response.isSuccess(), 
                    response.getCode() != null ? response.getCode() : "null");
        }
        try {
            String json = objectMapper.writeValueAsString(result);
            return json.length() > 200 ? json.substring(0, 200) + "..." : json;
        } catch (Exception e) {
            return result.getClass().getSimpleName();
        }
    }
}
