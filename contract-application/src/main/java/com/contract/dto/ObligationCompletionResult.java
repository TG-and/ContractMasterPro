package com.contract.dto;

import com.contract.entity.ContractObligation;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 标记义务完成的结果：已完成义务 + 是否生成下一期 + 下一期义务。
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ObligationCompletionResult {

    /** 已完成的义务（含完成时间/说明） */
    private ContractObligation obligation;

    /** 是否自动生成了下一期周期义务 */
    private boolean generatedNext;

    /** 生成的下一期义务（未生成时为 null） */
    private ContractObligation nextObligation;
}
