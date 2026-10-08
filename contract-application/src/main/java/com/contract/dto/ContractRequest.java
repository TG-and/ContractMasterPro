package com.contract.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * 合同创建/更新请求DTO
 */
@Data
public class ContractRequest {

    /**
     * 合同编号（创建时可选，系统自动生成）
     */
    @Size(max = 50, message = "合同编号长度不能超过50个字符")
    private String contractNo;

    /**
     * 合同标题
     */
    @NotBlank(message = "合同标题不能为空")
    @Size(min = 2, max = 200, message = "合同标题长度必须在2-200个字符之间")
    private String title;

    /**
     * 合同类型
     */
    @NotBlank(message = "合同类型不能为空")
    @Size(max = 50, message = "合同类型长度不能超过50个字符")
    private String type;

    /**
     * 甲方
     */
    @NotBlank(message = "甲方不能为空")
    @Size(max = 200, message = "甲方名称长度不能超过200个字符")
    private String partyA;

    /**
     * 乙方
     */
    @NotBlank(message = "乙方不能为空")
    @Size(max = 200, message = "乙方名称长度不能超过200个字符")
    private String partyB;

    /**
     * 合同金额
     */
    @NotNull(message = "合同金额不能为空")
    @DecimalMin(value = "0.01", message = "合同金额必须大于0")
    @DecimalMax(value = "999999999.99", message = "合同金额不能超过999999999.99")
    private BigDecimal amount;

    /**
     * 货币类型
     */
    @Size(max = 10, message = "货币类型长度不能超过10个字符")
    private String currency = "CNY";

    /**
     * 开始日期
     */
    @NotNull(message = "开始日期不能为空")
    private LocalDate startDate;

    /**
     * 结束日期
     */
    @NotNull(message = "结束日期不能为空")
    private LocalDate endDate;

    /**
     * 合同内容
     */
    @Size(max = 65535, message = "合同内容过长")
    private String content;

    /**
     * 合同文件URL
     */
    @Size(max = 500, message = "文件URL长度不能超过500个字符")
    private String fileUrl;

    /**
     * 自定义验证 - 结束日期必须晚于开始日期
     */
    public void validateDates() {
        if (startDate != null && endDate != null && endDate.isBefore(startDate)) {
            throw new IllegalArgumentException("结束日期必须晚于开始日期");
        }
    }
}
