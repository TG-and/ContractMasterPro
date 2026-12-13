package com.contract.config;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.Date;

/**
 * JWT Token提供者 - 负责生成和验证JWT令牌
 */
@Component
public class JwtTokenProvider {

    private static final Logger log = LoggerFactory.getLogger(JwtTokenProvider.class);

    /** 历史上曾作为缺省值硬编码在配置文件里的密钥，视为不安全，必须拒绝使用 */
    private static final String INSECURE_LEGACY_SECRET =
            "contract-master-pro-secret-key-2024-secure-random-string-min-64-chars";

    /** HS256 要求密钥长度不少于 32 字节 */
    private static final int MIN_SECRET_BYTES = 32;

    @Value("${jwt.secret:}")
    private String jwtSecret;

    @Value("${jwt.expiration}")
    private long jwtExpiration;

    private final Environment environment;

    private SecretKey signingKey;

    public JwtTokenProvider(Environment environment) {
        this.environment = environment;
    }

    /**
     * 启动时解析并校验签名密钥。
     * 生产环境（prod）缺少合规密钥直接启动失败；开发环境生成临时随机密钥，避免使用公开的缺省值。
     */
    @PostConstruct
    void initSigningKey() {
        String secret = jwtSecret == null ? "" : jwtSecret.trim();
        boolean production = java.util.Arrays.asList(environment.getActiveProfiles()).contains("prod");

        boolean unusable = secret.isEmpty()
                || INSECURE_LEGACY_SECRET.equals(secret)
                || secret.getBytes(StandardCharsets.UTF_8).length < MIN_SECRET_BYTES;

        if (unusable) {
            if (production) {
                throw new IllegalStateException(
                        "生产环境必须通过环境变量 JWT_SECRET 提供至少 " + MIN_SECRET_BYTES
                                + " 字节的随机密钥，当前密钥缺失、过短或仍是公开的缺省值，已拒绝启动");
            }
            byte[] random = new byte[64];
            new SecureRandom().nextBytes(random);
            secret = Base64.getEncoder().encodeToString(random);
            log.warn("未配置合规的 JWT_SECRET，已生成临时开发密钥（进程重启后所有 Token 失效）");
        }

        this.signingKey = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    /**
     * 获取签名密钥
     */
    private SecretKey getSigningKey() {
        return signingKey;
    }

    /**
     * 生成JWT Token
     */
    public String generateToken(String username, Long userId) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpiration);

        return Jwts.builder()
                .subject(username)
                .claim("userId", userId)
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(getSigningKey())
                .compact();
    }

    /**
     * 生成JWT Token (向后兼容)
     */
    public String generateToken(String username) {
        return generateToken(username, null);
    }

    /**
     * 从Token中获取用户名
     */
    public String getUsernameFromToken(String token) {
        Claims claims = Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
        return claims.getSubject();
    }

    /**
     * 从Token中获取用户ID
     */
    public Long getUserIdFromToken(String token) {
        Claims claims = Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
        Object userId = claims.get("userId");
        if (userId instanceof Integer) {
            return ((Integer) userId).longValue();
        } else if (userId instanceof Long) {
            return (Long) userId;
        }
        return null;
    }

    /**
     * 验证Token是否有效
     */
    public boolean validateToken(String token) {
        try {
            Jwts.parser().verifyWith(getSigningKey()).build().parseSignedClaims(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
}
