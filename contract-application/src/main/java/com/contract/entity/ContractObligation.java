package com.contract.entity;

import com.contract.enums.ObligationStatus;
import com.contract.enums.ObligationType;
import com.contract.enums.RecurrenceType;
import com.contract.enums.ResponsibleParty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;
import lombok.Data;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 合同义务台账（合同业务模块）。
 *
 * <p>把「该做的事」显性化：付款 / 交付 / 报告 / 合规等义务的责任人、截止日与提醒。
 * 周期性义务完成后按 {@link RecurrenceType} 追加下一期记录，<b>不覆盖历史</b>。</p>
 */
@Data
@Entity
@Table(
        name = "contract_obligation",
        indexes = {
                @Index(name = "idx_obligation_contract", columnList = "contract_id"),
                @Index(name = "idx_obligation_due", columnList = "due_date"),
                @Index(name = "idx_obligation_status", columnList = "status")
        }
)
@EntityListeners(AuditingEntityListener.class)
public class ContractObligation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 归属合同（必填） */
    @Column(name = "contract_id", nullable = false)
    private Long contractId;

    /** 义务类型 */
    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false, length = 20)
    private ObligationType type = ObligationType.OTHER;

    /** 义务标题（必填） */
    @Column(name = "title", nullable = false, length = 300)
    private String title;

    /** 义务描述 */
    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    /** 责任方：我方 / 对方 / 双方 */
    @Enumerated(EnumType.STRING)
    @Column(name = "responsible_party", length = 20)
    private ResponsibleParty responsibleParty;

    /** 责任人用户ID（可选，与 responsibleName 二选一或并存） */
    @Column(name = "responsible_user_id")
    private Long responsibleUserId;

    /** 责任人自由文本（可选） */
    @Column(name = "responsible_name", length = 100)
    private String responsibleName;

    /** 起算日 */
    @Column(name = "start_date")
    private LocalDate startDate;

    /** 截止日（必填） */
    @Column(name = "due_date", nullable = false)
    private LocalDate dueDate;

    /** 周期频率 */
    @Enumerated(EnumType.STRING)
    @Column(name = "recurrence", nullable = false, length = 20)
    private RecurrenceType recurrence = RecurrenceType.NONE;

    /** 周期总期数（可选；为空表示不限期数） */
    @Column(name = "recurrence_count")
    private Integer recurrenceCount;

    /** 当前期数，从 1 开始（周期义务生成下一期时递增） */
    @Column(name = "occurrence_no", nullable = false)
    private Integer occurrenceNo = 1;

    /** 状态 */
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    private ObligationStatus status = ObligationStatus.PENDING;

    /** 完成时间 */
    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    /** 完成说明 */
    @Column(name = "completion_note", columnDefinition = "TEXT")
    private String completionNote;

    /** 提前提醒天数（默认 7） */
    @Column(name = "remind_days_before", nullable = false)
    private Integer remindDaysBefore = 7;

    /** 逻辑删除标记 */
    @Column(name = "is_deleted", nullable = false)
    private Boolean deleted = false;

    @CreatedBy
    @Column(name = "create_by", length = 100, updatable = false)
    private String createBy;

    @CreatedDate
    @Column(name = "create_time", updatable = false)
    private LocalDateTime createTime;

    @LastModifiedBy
    @Column(name = "update_by", length = 100)
    private String updateBy;

    @LastModifiedDate
    @Column(name = "update_time")
    private LocalDateTime updateTime;

    /**
     * 动态逾期判定：未完成/未取消且截止日早于今天即视为逾期。
     *
     * <p>不以定时任务写库为准，查询时即时推导；{@code overdue} 会随实体的
     * status/dueDate 变化自动反映在 API 出参中。</p>
     */
    @Transient
    public boolean isOverdue() {
        if (status == null || status == ObligationStatus.DONE || status == ObligationStatus.CANCELLED) {
            return false;
        }
        return dueDate != null && dueDate.isBefore(LocalDate.now());
    }

    /** 是否完成 */
    @Transient
    public boolean isCompleted() {
        return status == ObligationStatus.DONE;
    }

    @PrePersist
    protected void onCreate() {
        if (createTime == null) {
            createTime = LocalDateTime.now();
        }
        if (status == null) {
            status = ObligationStatus.PENDING;
        }
        if (recurrence == null) {
            recurrence = RecurrenceType.NONE;
        }
        if (occurrenceNo == null) {
            occurrenceNo = 1;
        }
        if (remindDaysBefore == null) {
            remindDaysBefore = 7;
        }
        if (deleted == null) {
            deleted = false;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        if (updateTime == null) {
            updateTime = LocalDateTime.now();
        }
    }
}
