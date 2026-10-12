package com.contract.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * 请求限流过滤器
 * 防止暴力破解和API滥用
 */
@Slf4j
@Component
public class RateLimitFilter implements Filter {

    /**
     * 登录接口每分钟最大尝试次数
     */
    @Value("${security.login.max-attempts:5}")
    private int maxLoginAttempts;

    /**
     * 登录失败锁定时间（毫秒）
     */
    @Value("${security.login.lock-duration:300000}")
    private long lockDuration;

    /**
     * 普通API每分钟最大请求次数
     */
    @Value("${security.api.max-requests-per-minute:600}")
    private int maxRequestsPerMinute;

    /**
     * 登录失败记录：username -> AttemptInfo
     */
    private final ConcurrentHashMap<String, AttemptInfo> loginFailures = new ConcurrentHashMap<>();

    /**
     * API请求记录：IP -> RequestCount
     */
    private final ConcurrentHashMap<String, RequestCounter> requestCounts = new ConcurrentHashMap<>();

    @Override
    public void init(FilterConfig filterConfig) throws ServletException {
        log.info("初始化请求限流过滤器");
        log.info("  - 登录最大尝试次数: {}", maxLoginAttempts);
        log.info("  - 登录锁定时间: {}ms", lockDuration);
        log.info("  - API每分钟最大请求: {}", maxRequestsPerMinute);
    }

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest httpRequest = (HttpServletRequest) request;
        HttpServletResponse httpResponse = (HttpServletResponse) response;

        String uri = httpRequest.getRequestURI();
        String clientIp = getClientIp(httpRequest);

        // 判断是否为登录接口
        if (uri.contains("/api/auth/login") && "POST".equalsIgnoreCase(httpRequest.getMethod())) {
            if (!checkLoginRateLimit(httpRequest, clientIp, httpResponse)) {
                return;
            }
        }

        // 判断是否为API接口
        if (uri.startsWith("/api/")) {
            if (!checkApiRateLimit(clientIp, httpResponse)) {
                return;
            }
        }

        chain.doFilter(request, response);
    }

    /**
     * 检查登录接口限流
     */
    private boolean checkLoginRateLimit(HttpServletRequest request, String clientIp, HttpServletResponse response)
            throws IOException {

        // 从请求体获取用户名
        String username = request.getParameter("username");
        if (username == null || username.isEmpty()) {
            // 如果无法获取用户名，使用IP限制
            username = "unknown";
        }

        String key = username + ":" + clientIp;

        AttemptInfo attemptInfo = loginFailures.computeIfAbsent(key, k -> new AttemptInfo());

        // 检查是否被锁定
        if (attemptInfo.isLocked()) {
            log.warn("[限流] 登录尝试过多 - 用户: {}, IP: {}, 剩余锁定时间: {}ms",
                    username, clientIp, attemptInfo.getRemainingLockTime());
            sendTooManyRequestsResponse(response, "登录尝试过多，请" + (attemptInfo.getRemainingLockTime() / 1000) + "秒后重试");
            return false;
        }

        return true;
    }

    /**
     * 记录登录失败
     */
    public void recordLoginFailure(String username, String clientIp) {
        if (username == null || username.isEmpty()) {
            username = "unknown";
        }

        String key = username + ":" + clientIp;
        AttemptInfo attemptInfo = loginFailures.computeIfAbsent(key, k -> new AttemptInfo());
        attemptInfo.recordFailure(maxLoginAttempts, lockDuration);

        log.warn("[限流] 登录失败记录 - 用户: {}, IP: {}, 尝试次数: {}",
                username, clientIp, attemptInfo.getAttempts());
    }

    /**
     * 清除登录失败记录（登录成功时）
     */
    public void clearLoginFailure(String username, String clientIp) {
        if (username == null || username.isEmpty()) {
            return;
        }

        String key = username + ":" + clientIp;
        loginFailures.remove(key);
    }

    /**
     * 检查API请求限流
     */
    private boolean checkApiRateLimit(String clientIp, HttpServletResponse response) throws IOException {
        RequestCounter counter = requestCounts.computeIfAbsent(clientIp, k -> new RequestCounter(maxRequestsPerMinute));

        if (!counter.tryConsume()) {
            log.warn("[限流] API请求过于频繁 - IP: {}, 本分钟请求数: {}",
                    clientIp, counter.getCount());
            sendTooManyRequestsResponse(response, "请求过于频繁，请稍后重试");
            return false;
        }

        return true;
    }

    /**
     * 发送请求过多响应
     */
    private void sendTooManyRequestsResponse(HttpServletResponse response, String message) throws IOException {
        response.setStatus(429); // Too Many Requests
        response.setContentType("application/json;charset=UTF-8");
        response.getWriter().write(
                "{\"success\":false,\"message\":\"" + message + "\",\"code\":\"TOO_MANY_REQUESTS\"}"
        );
    }

    /**
     * 获取客户端IP地址
     */
    private String getClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("X-Real-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        if (ip != null && ip.contains(",")) {
            ip = ip.split(",")[0].trim();
        }
        return ip;
    }

    @Override
    public void destroy() {
        log.info("销毁请求限流过滤器");
    }

    /**
     * 登录尝试信息
     */
    private static class AttemptInfo {
        private final AtomicInteger attempts = new AtomicInteger(0);
        private volatile long lockStartTime = 0;
        private long lockDuration = 300000; // 默认5分钟

        public void setLockDuration(long duration) {
            this.lockDuration = duration;
        }

        public void recordFailure(int maxAttempts, long lockDuration) {
            this.lockDuration = lockDuration;
            int current = attempts.incrementAndGet();
            if (current >= maxAttempts) {
                lockStartTime = System.currentTimeMillis();
            }
        }

        public boolean isLocked() {
            if (lockStartTime == 0) {
                return false;
            }
            long elapsed = System.currentTimeMillis() - lockStartTime;
            if (elapsed >= lockDuration) {
                lockStartTime = 0;
                attempts.set(0);
                return false;
            }
            return true;
        }

        public long getRemainingLockTime() {
            if (lockStartTime == 0) {
                return 0;
            }
            long elapsed = System.currentTimeMillis() - lockStartTime;
            return Math.max(0, lockDuration - elapsed);
        }

        public int getAttempts() {
            return attempts.get();
        }
    }

    /**
     * 请求计数器
     */
    private static class RequestCounter {
        private final AtomicInteger count = new AtomicInteger(0);
        private volatile long windowStart = System.currentTimeMillis();
        /** 本窗口允许的最大请求数（来自配置，不再硬编码 60） */
        private final int limit;

        RequestCounter(int limit) {
            this.limit = limit;
        }

        public boolean tryConsume() {
            long now = System.currentTimeMillis();
            // 每分钟重置计数器
            if (now - windowStart >= 60000) {
                synchronized (this) {
                    if (now - windowStart >= 60000) {
                        count.set(0);
                        windowStart = now;
                    }
                }
            }
            return count.incrementAndGet() <= limit; // 使用配置的每分钟上限（默认 600）
        }

        public int getCount() {
            return count.get();
        }
    }
}
