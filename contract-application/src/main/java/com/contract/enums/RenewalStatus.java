package com.contract.enums;

/**
 * 合同续约状态。
 *
 * <p>PENDING 待处理 / IN_PROGRESS 洽谈中 / RENEWED 已续约 / EXPIRED 已过期 / NOT_RENEWING 不续约。</p>
 */
public enum RenewalStatus {
    PENDING,
    IN_PROGRESS,
    RENEWED,
    EXPIRED,
    NOT_RENEWING
}
