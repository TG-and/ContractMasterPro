package com.contract.entity;

import com.contract.enums.RenewalStatus;
import com.contract.enums.RenewalType;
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
import lombok.Data;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 合同续约管理（合同业务模块）。
 *
 * <p>把「该续的约」显性化：续约方式、合同到期日与提前提醒窗口；
 * 执行续约时写入 {@link ContractRenewalHistory}，保留旧到期日与新到期日。</p>
 */
@Data
@Entity
@Table(
        name = "contract_renewal",
        indexes = {
                @Index(name = "idx_renewal_contract", columnList = "contract_id"),
                @Index(name = "idx_renewal_expiry", columnList = "expiry_date"),
                @Index(name = "idx_renewal_status", columnList = "status")
        }
)
@EntityListeners(AuditingEntityListener.class)
public class ContractRenewal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 归属合同（必填） */
    @Column(name = "contract_id", nullable = false)
    private Long contractId;

    /** 续约方式：自动 / 手动 / 不续约 */
    @Enumerated(EnumType.STRING)
    @Column(name = "renewal_type", nullable = false, length = 20)
    private RenewalType renewalType = RenewalType.MANUAL;

    /** 合同到期日（必填） */
    @Column(name = "expiry_date", nullable = false)
    private LocalDate expiryDate;

    /** 提前提醒天数（默认 90） */
    @Column(name = "remind_days_before", nullable = false)
    private Integer remindDaysBefore = 90;

    /** 续约状态 */
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    private RenewalStatus status = RenewalStatus.PENDING;

    /** 续约后到期日（执行续约后写入） */
    @Column(name = "new_expiry_date")
    private LocalDate newExpiryDate;

    /** 备注 */
    @Column(name = "remark", columnDefinition = "TEXT")
    private String remark;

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

    /** 提醒窗口是否已到（到期日 - 提醒天数 <= 今天） */
    @jakarta.persistence.Transient
    public boolean isReminderDue() {
        if (expiryDate == null) {
            return false;
        }
        int days = remindDaysBefore == null ? 90 : remindDaysBefore;
        return !expiryDate.minusDays(days).isAfter(LocalDate.now());
    }

    @PrePersist
    protected void onCreate() {
        if (createTime == null) {
            createTime = LocalDateTime.now();
        }
        if (status == null) {
            status = RenewalStatus.PENDING;
        }
        if (renewalType == null) {
            renewalType = RenewalType.MANUAL;
        }
        if (remindDaysBefore == null) {
            remindDaysBefore = 90;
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
