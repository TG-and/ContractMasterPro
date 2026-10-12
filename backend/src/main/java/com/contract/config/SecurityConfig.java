package com.contract.config;

import com.platform.security.interceptor.DataScopeInterceptor;
import com.platform.security.interceptor.PermissionInterceptor;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.MediaType;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import jakarta.servlet.http.HttpServletResponse;
import com.platform.security.jwt.JwtAuthenticationFilter;
import com.platform.security.jwt.JwtTokenProvider;

/**
 * Spring Security安全配置
 * 包含JWT认证过滤器和权限拦截器配置
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig implements WebMvcConfigurer {

    private final JwtTokenProvider jwtTokenProvider;
    private final DataScopeInterceptor dataScopeInterceptor;
    private final PermissionInterceptor permissionInterceptor;
    private final ObjectMapper objectMapper;

    public SecurityConfig(JwtTokenProvider jwtTokenProvider, DataScopeInterceptor dataScopeInterceptor, PermissionInterceptor permissionInterceptor, ObjectMapper objectMapper) {
        this.jwtTokenProvider = jwtTokenProvider;
        this.dataScopeInterceptor = dataScopeInterceptor;
        this.permissionInterceptor = permissionInterceptor;
        this.objectMapper = objectMapper;
    }

    /**
     * 注册权限拦截器
     * 用于在请求处理前进行权限校验
     */
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        // 数据权限拦截器 - 必须在权限拦截器之前执行
        registry.addInterceptor(dataScopeInterceptor)
            .addPathPatterns("/api/**");

        registry.addInterceptor(permissionInterceptor)
            .addPathPatterns("/api/**")
            .excludePathPatterns(
                "/api/auth/login",
                "/api/auth/logout",
                "/api/auth/register",
                "/api/auth/captcha",
                "/api/contracts/stats/**",
                "/api/contracts/type-distribution",
                "/api/contracts/expiring",
                "/api/contracts/amount-stats",
                "/api/contracts/stats-by-currency",
                "/api/contracts/monthly-stats",
                "/api/contracts/status-type-stats",
                "/api/contracts/amount-range-distribution",
                "/api/contracts/dashboard",
                "/api/statistics/**"
            );
    }

    /**
     * 自定义认证入口点 - 处理未认证的请求
     */
    @Bean
    public AuthenticationEntryPoint authenticationEntryPoint() {
        return (request, response, authException) -> {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            response.setCharacterEncoding("UTF-8");
            response.getWriter().write(objectMapper.writeValueAsString(
                java.util.Map.of(
                    "success", false,
                    "message", com.platform.common.i18n.MessageSourceHolder.get("error.unauthorized"),
                    "code", "UNAUTHORIZED"
                )
            ));
        };
    }

    /**
     * 安全过滤器链配置
     */
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            // 禁用CSRF
            .csrf(csrf -> csrf.disable())
            // 启用CORS
            .cors(cors -> {})
            // 使用无状态会话
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            // 配置请求授权规则
            .authorizeHttpRequests(auth -> auth
                // 认证相关接口 - 免认证
                .requestMatchers("/api/auth/login", "/api/auth/register").permitAll()
                .requestMatchers("/api/auth/logout").permitAll()
                .requestMatchers("/api/auth/captcha").permitAll()
                // 公开统计接口 - 免认证（可调整）
                .requestMatchers("/api/contracts/stats/**").permitAll()
                .requestMatchers("/api/contracts/type-distribution").permitAll()
                .requestMatchers("/api/contracts/expiring").permitAll()
                .requestMatchers("/api/contracts/amount-stats").permitAll()
                .requestMatchers("/api/contracts/stats-by-currency").permitAll()
                .requestMatchers("/api/contracts/monthly-stats").permitAll()
                .requestMatchers("/api/contracts/status-type-stats").permitAll()
                .requestMatchers("/api/contracts/amount-range-distribution").permitAll()
                .requestMatchers("/api/contracts/dashboard").permitAll()
                .requestMatchers("/api/statistics/**").permitAll()
                // 静态资源与 SPA 深链接：单端口部署下必须放行，否则首页/刷新会被 401 拦截
                .requestMatchers("/", "/index.html", "/favicon.svg", "/favicon.ico",
                        "/logo.svg", "/logo.png", "/assets/**", "/error").permitAll()
                // 其余所有 API 仍需要认证
                .requestMatchers("/api/**").authenticated()
                // 非 /api 的请求（前端 history 路由深链接等）统一放行，由 SPA fallback 处理
                .anyRequest().permitAll()
            )
            // 添加JWT认证过滤器
            .addFilterBefore(new JwtAuthenticationFilter(jwtTokenProvider), UsernamePasswordAuthenticationFilter.class)
            // 配置认证入口点
            .exceptionHandling(exception -> exception
                .authenticationEntryPoint(authenticationEntryPoint())
            );

        return http.build();
    }
}
