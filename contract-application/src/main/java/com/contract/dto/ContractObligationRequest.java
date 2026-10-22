package com.contract.dto;

import com.contract.enums.ObligationType;
import com.contract.enums.RecurrenceType;
import com.contract.enums.ResponsibleParty;
import lombok.Data;

import java.time.LocalDate;

/**
 * 合同义务新增/修改请求。
 */
@Data
public class ContractObligationRequest {

    /** 义务类型（必填） */
    private ObligationType type;

    /** 义务标题（必填） */
    private String title;

    /** 义务描述 */
    private String description;

    /** 责任方 */
    private ResponsibleParty responsibleParty;

    /** 责任人用户ID */
    private Long responsibleUserId;

    /** 责任人自由文本 */
    private String responsibleName;

    /** 起算日 */
    private LocalDate startDate;

    /** 截止日（必填） */
    private LocalDate dueDate;

    /** 周期频率，默认 NONE */
    private RecurrenceType recurrence;

    /** 周期总期数（可选） */
    private Integer recurrenceCount;

    /** 提前提醒天数，默认 7 */
    private Integer remindDaysBefore;
}
