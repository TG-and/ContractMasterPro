package com.contract.dto;

import com.contract.enums.RenewalStatus;
import com.contract.enums.RenewalType;
import lombok.Data;

import java.time.LocalDate;

/**
 * 合同续约新增/修改请求。
 */
@Data
public class ContractRenewalRequest {

    /** 续约方式（必填） */
    private RenewalType renewalType;

    /** 合同到期日（必填） */
    private LocalDate expiryDate;

    /** 提前提醒天数，默认 90 */
    private Integer remindDaysBefore;

    /** 续约状态（修改时可选；新增默认 PENDING） */
    private RenewalStatus status;

    /** 续约后到期日 */
    private LocalDate newExpiryDate;

    /** 备注 */
    private String remark;
}
