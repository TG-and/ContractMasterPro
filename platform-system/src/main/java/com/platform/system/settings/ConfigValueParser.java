package com.platform.system.settings;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.platform.common.exception.BusinessException;

import java.math.BigDecimal;
import java.util.Set;

/**
 * 系统参数「值类型」解析工具（平台底座，通用）。
 *
 * <p>支持四种值类型：{@code string} / {@code number} / {@code boolean} / {@code json}，
 * 兼容历史遗留的 {@code text}（等价 string）。解析失败抛出
 * {@link BusinessException}，由 {@code GlobalExceptionHandler} 统一处理。</p>
 */
public final class ConfigValueParser {

    public static final String TYPE_STRING = "string";
    public static final String TYPE_NUMBER = "number";
    public static final String TYPE_BOOLEAN = "boolean";
    public static final String TYPE_JSON = "json";

    /** 设置中心可选的合法值类型 */
    public static final Set<String> SUPPORTED_TYPES =
            Set.of(TYPE_STRING, TYPE_NUMBER, TYPE_BOOLEAN, TYPE_JSON);

    private static final ObjectMapper MAPPER = new ObjectMapper();

    private ConfigValueParser() {
    }

    /**
     * 归一化值类型：null/空白 → string；text → string；其余小写后校验。
     *
     * @throws BusinessException 传入不支持的类型
     */
    public static String normalizeType(String type) {
        if (type == null || type.isBlank()) {
            return TYPE_STRING;
        }
        String normalized = type.trim().toLowerCase();
        if ("text".equals(normalized)) {
            return TYPE_STRING;
        }
        if (!SUPPORTED_TYPES.contains(normalized)) {
            throw BusinessException.badRequest("不支持的值类型: " + type);
        }
        return normalized;
    }

    /**
     * 按值类型解析字符串值。
     *
     * @return string → 原字符串；number → BigDecimal；boolean → Boolean；json → Jackson 解析结果
     * @throws BusinessException 值与该类型不匹配
     */
    public static Object parse(String type, String raw) {
        String normalized = normalizeType(type);
        if (raw == null) {
            return null;
        }
        switch (normalized) {
            case TYPE_NUMBER:
                try {
                    return new BigDecimal(raw.trim());
                } catch (NumberFormatException e) {
                    throw BusinessException.badRequest("参数值不是合法数字: " + raw);
                }
            case TYPE_BOOLEAN:
                String bool = raw.trim().toLowerCase();
                if ("true".equals(bool) || "1".equals(bool)) {
                    return Boolean.TRUE;
                }
                if ("false".equals(bool) || "0".equals(bool)) {
                    return Boolean.FALSE;
                }
                throw BusinessException.badRequest("参数值不是合法布尔值: " + raw);
            case TYPE_JSON:
                try {
                    return MAPPER.readValue(raw, Object.class);
                } catch (Exception e) {
                    throw BusinessException.badRequest("参数值不是合法JSON: " + raw);
                }
            default:
                return raw;
        }
    }

    /**
     * 校验值是否与类型匹配（写入前调用），失败抛 {@link BusinessException}。
     */
    public static void validate(String type, String raw) {
        parse(type, raw);
    }
}
