package com.contract.config;

import com.contract.interceptor.DataScopeInterceptor;
import com.contract.interceptor.PermissionInterceptor;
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
                "/api/auth/captcha"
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
                    "message", "未提供认证令牌或令牌无效",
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
                // 合同统计类接口涉及合同金额、到期时间等敏感信息，必须登录后访问
                // 原实现将 /api/contracts/stats/** 等 9 个接口设为 permitAll，
                // 导致未登录即可读取全公司合同金额与到期清单，此处已收回
                // 其他所有API都需要认证
                .anyRequest().authenticated()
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
