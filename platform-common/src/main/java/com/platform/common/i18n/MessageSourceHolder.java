package com.platform.common.i18n;

import org.springframework.context.ApplicationContext;
import org.springframework.context.ApplicationContextAware;
import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import org.springframework.stereotype.Component;

/**
 * 静态消息解析器 —— 让统一响应体（{@code ApiResponse}）等无法注入 Spring Bean 的静态方法
 * 也能按当前请求的 {@code Accept-Language} 返回本地化消息。
 *
 * <p>通过 {@link ApplicationContextAware} 在容器启动后持有 {@link MessageSource}；
 * 未就绪时安全回退为 key 本身，不抛异常。</p>
 */
@Component
public class MessageSourceHolder implements ApplicationContextAware {

    private static MessageSource messageSource;

    @Override
    public void setApplicationContext(ApplicationContext applicationContext) {
        try {
            messageSource = applicationContext.getBean(MessageSource.class);
        } catch (Exception ignored) {
            // 容器中不存在 MessageSource 时保持为 null
        }
    }

    /**
     * 按当前请求 Locale 解析消息。
     *
     * @param key  消息 key
     * @param args 占位符参数
     * @return 本地化消息；缺失时返回 key
     */
    public static String get(String key, Object... args) {
        if (messageSource == null) {
            return key;
        }
        try {
            return messageSource.getMessage(key, args, key, LocaleContextHolder.getLocale());
        } catch (Exception e) {
            return key;
        }
    }
}
