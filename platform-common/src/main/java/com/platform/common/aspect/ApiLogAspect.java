package com.platform.common.aspect;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.lang.reflect.Method;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * API日志审计切面
 * 记录所有API请求的详细信息
 */
@Slf4j
@Aspect
@Component
@RequiredArgsConstructor
public class ApiLogAspect {

    private final ObjectMapper objectMapper;

    /**
     * 统计API调用次数
     */
    private static final ConcurrentHashMap<String, AtomicCounter> API_COUNTER = new ConcurrentHashMap<>();

    /**
     * 定义切入点：所有 @RestController（平台底座与业务模块通用，不绑定具体包名）
     */
    @Pointcut("within(@org.springframework.web.bind.annotation.RestController *)")
    public void controllerPointcut() {
    }

    /**
     * 环绕通知：记录API调用日志
     */
    @Around("controllerPointcut()")
    public Object around(ProceedingJoinPoint joinPoint) throws Throwable {
        long startTime = System.currentTimeMillis();

        // 获取请求信息
        ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        if (attributes == null) {
            return joinPoint.proceed();
        }

        HttpServletRequest request = attributes.getRequest();

        // 获取方法信息
        MethodSignature signature = (MethodSignature) joinPoint.getSignature();
        Method method = signature.getMethod();

        // 构建日志信息
        Map<String, Object> logInfo = new HashMap<>();
        logInfo.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        logInfo.put("method", request.getMethod());
        logInfo.put("uri", request.getRequestURI());
        logInfo.put("queryString", request.getQueryString());
        logInfo.put("ip", getClientIp(request));
        logInfo.put("userAgent", request.getHeader("User-Agent"));
        logInfo.put("controller", signature.getDeclaringTypeName());
        logInfo.put("action", method.getName());

        // 获取请求参数（排除敏感字段）
        Object[] args = joinPoint.getArgs();
        if (args != null && args.length > 0) {
            logInfo.put("args", sanitizeArgs(args));
        }

        Object result = null;
        Throwable error = null;
        int statusCode = 200;

        try {
            result = joinPoint.proceed();
            return result;
        } catch (Throwable e) {
            error = e;
            statusCode = 500;
            throw e;
        } finally {
            long duration = System.currentTimeMillis() - startTime;

            logInfo.put("status", statusCode);
            logInfo.put("duration", duration + "ms");

            // 记录响应结果（仅记录结果状态，不记录完整数据）
            if (result != null) {
                logInfo.put("resultType", result.getClass().getSimpleName());
            }

            if (error != null) {
                logInfo.put("error", error.getMessage());
            }

            // 更新API调用统计
            String apiKey = request.getMethod() + " " + request.getRequestURI();
            API_COUNTER.computeIfAbsent(apiKey, k -> new AtomicCounter()).increment();

            // 记录日志
            if (error != null) {
                log.error("[API审计] {} - {} {} - {} - {}ms - 错误: {}",
                        request.getMethod(),
                        request.getRequestURI(),
                        getClientIp(request),
                        statusCode,
                        duration,
                        error.getMessage());
            } else {
                log.info("[API审计] {} {} - {} - {} - {}ms",
                        request.getMethod(),
                        request.getRequestURI(),
                        getClientIp(request),
                        statusCode,
                        duration);
            }

            // 打印详细日志
            log.debug("[API详情] {}", objectMapper.writeValueAsString(logInfo));
        }
    }

    /**
     * 获取客户端IP地址
     */
    private String getClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("WL-Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("X-Real-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        // 多个代理时取第一个
        if (ip != null && ip.contains(",")) {
            ip = ip.split(",")[0].trim();
        }
        return ip;
    }

    /**
     * 清理参数中的敏感信息
     */
    private Object sanitizeArgs(Object[] args) {
        return Arrays.stream(args)
                .map(this::sanitizeObject)
                .toArray();
    }

    /**
     * 清理对象中的敏感信息
     */
    private Object sanitizeObject(Object obj) {
        if (obj == null) {
            return null;
        }

        // 排除不可序列化的对象
        if (!(obj instanceof java.io.Serializable)) {
            return "[Object]";
        }

        // 排除请求和响应对象
        if (obj instanceof HttpServletRequest) {
            return "[HttpRequest]";
        }

        String className = obj.getClass().getSimpleName();
        String lowerName = className.toLowerCase();

        // 排除包含密码的字段
        if (lowerName.contains("password") || lowerName.contains("pwd")
                || lowerName.contains("secret") || lowerName.contains("token")) {
            return "[SensitiveData]";
        }

        return obj;
    }

    /**
     * 原子计数器
     */
    private static class AtomicCounter {
        private final java.util.concurrent.atomic.AtomicLong count = new java.util.concurrent.atomic.AtomicLong(0);

        public void increment() {
            count.incrementAndGet();
        }

        public long get() {
            return count.get();
        }
    }

    /**
     * 获取API调用统计信息
     */
    public static Map<String, Long> getApiStatistics() {
        Map<String, Long> stats = new HashMap<>();
        API_COUNTER.forEach((key, value) -> stats.put(key, value.get()));
        return stats;
    }

    /**
     * 重置统计信息
     */
    public static void resetStatistics() {
        API_COUNTER.clear();
    }
}
