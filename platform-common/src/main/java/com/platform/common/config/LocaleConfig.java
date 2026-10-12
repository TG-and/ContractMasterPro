package com.platform.common.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.LocaleResolver;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.i18n.AcceptHeaderLocaleResolver;

import java.util.List;
import java.util.Locale;

/**
 * 后端本地化配置。
 *
 * <p>按请求头 {@code Accept-Language} 解析语言；支持 zh-CN / en-US，默认 zh-CN，
 * 未匹配到时回退到默认语言。消息文本位于 {@code classpath:messages*.properties}。</p>
 */
@Configuration
public class LocaleConfig implements WebMvcConfigurer {

    public static final Locale DEFAULT_LOCALE = Locale.SIMPLIFIED_CHINESE;

    @Bean
    public LocaleResolver localeResolver() {
        AcceptHeaderLocaleResolver resolver = new AcceptHeaderLocaleResolver();
        resolver.setDefaultLocale(DEFAULT_LOCALE);
        resolver.setSupportedLocales(List.of(
                Locale.SIMPLIFIED_CHINESE,
                Locale.US,
                Locale.ENGLISH,
                Locale.CHINA
        ));
        return resolver;
    }
}
