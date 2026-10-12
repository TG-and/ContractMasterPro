package com.contract.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.resource.PathResourceResolver;

import java.io.IOException;

/**
 * 单端口部署：由 Spring Boot 同时提供后端 API 与打包后的前端 SPA。
 *
 * <p>前端使用 {@code createWebHistory()}（HTML5 history 模式），因此任何未被
 * 静态资源命中的**非 /api 路径**都必须回退到 {@code /index.html}，
 * 否则刷新深链接会 404。</p>
 *
 * <ul>
 *   <li>真实存在的静态文件（{@code /assets/**}、{@code /logo.png} 等）正常返回；</li>
 *   <li>{@code /api/**} 不做回退，保持后端 404 语义，避免把接口错误伪装成首页；</li>
 *   <li>其余路径回退到 {@code index.html}，交给前端路由处理。</li>
 * </ul>
 */
@Configuration
public class SpaWebMvcConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/**")
                .addResourceLocations("classpath:/static/")
                .resourceChain(true)
                .addResolver(new PathResourceResolver() {
                    @Override
                    protected Resource getResource(String resourcePath, Resource location) throws IOException {
                        Resource requested = location.createRelative(resourcePath);
                        if (requested.exists() && requested.isReadable()) {
                            return requested;
                        }
                        // 保持 REST 接口的 404 语义：/api/** 不回退到 SPA
                        if (resourcePath.equals("api") || resourcePath.startsWith("api/")) {
                            return null;
                        }
                        Resource index = new ClassPathResource("static/index.html");
                        return index.exists() ? index : null;
                    }
                });
    }
}
