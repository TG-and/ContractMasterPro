package com.contract.dto;

import lombok.Data;

import java.time.LocalDate;

/**
 * 执行续约请求。
 */
@Data
public class RenewalExecuteRequest {

    /** 续约后到期日（必填，且需晚于当前到期日） */
    private LocalDate newExpiryDate;

    /** 备注 */
    private String remark;
}
