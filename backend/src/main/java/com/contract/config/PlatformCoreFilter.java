package com.contract.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.MDC;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.util.ContentCachingRequestWrapper;
import org.springframework.web.util.ContentCachingResponseWrapper;

import java.io.IOException;
import java.util.UUID;

/**
 * 平台核心过滤器
 * 提供请求追踪、性能监控、统一响应处理
 */
@Component
@Order(Ordered.HIGHEST_PRECEDENCE + 10)
public class PlatformCoreFilter implements Filter {

    private static final String REQUEST_ID_HEADER = "X-Request-Id";
    private static final String REQUEST_START_TIME = "requestStartTime";

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        
        HttpServletRequest httpRequest = (HttpServletRequest) request;
        HttpServletResponse httpResponse = (HttpServletResponse) response;

        String requestId = httpRequest.getHeader(REQUEST_ID_HEADER);
        if (requestId == null || requestId.isEmpty()) {
            requestId = UUID.randomUUID().toString().replace("-", "");
        }

        MDC.put("requestId", requestId);
        httpRequest.setAttribute(REQUEST_START_TIME, System.currentTimeMillis());
        httpResponse.setHeader(REQUEST_ID_HEADER, requestId);

        try {
            ContentCachingRequestWrapper wrappedRequest = new ContentCachingRequestWrapper(httpRequest);
            ContentCachingResponseWrapper wrappedResponse = new ContentCachingResponseWrapper(httpResponse);
            
            chain.doFilter(wrappedRequest, wrappedResponse);
            
            wrappedResponse.copyBodyToResponse();
        } finally {
            Long startTime = (Long) httpRequest.getAttribute(REQUEST_START_TIME);
            if (startTime != null) {
                long duration = System.currentTimeMillis() - startTime;
                httpResponse.setHeader("X-Response-Time", duration + "ms");
            }
            MDC.remove("requestId");
        }
    }
}
