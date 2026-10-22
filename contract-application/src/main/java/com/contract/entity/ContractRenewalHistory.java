package com.contract.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.Data;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 合同续约历史（合同业务模块）。
 *
 * <p>记录每一次续约动作：动作类型、原到期日、新到期日、备注与操作人，供详情页时间线展示。</p>
 */
@Data
@Entity
@Table(
        name = "contract_renewal_history",
        indexes = {
                @Index(name = "idx_renewal_history_renewal", columnList = "renewal_id"),
                @Index(name = "idx_renewal_history_contract", columnList = "contract_id")
        }
)
@EntityListeners(AuditingEntityListener.class)
public class ContractRenewalHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 关联续约记录 */
    @Column(name = "renewal_id", nullable = false)
    private Long renewalId;

    /** 关联合同（冗余，便于按合同检索） */
    @Column(name = "contract_id", nullable = false)
    private Long contractId;

    /** 动作类型，如 RENEW / REOPEN */
    @Column(name = "action", nullable = false, length = 30)
    private String action;

    /** 原到期日 */
    @Column(name = "old_expiry_date")
    private LocalDate oldExpiryDate;

    /** 新到期日 */
    @Column(name = "new_expiry_date")
    private LocalDate newExpiryDate;

    /** 备注 */
    @Column(name = "remark", columnDefinition = "TEXT")
    private String remark;

    @CreatedBy
    @Column(name = "create_by", length = 100, updatable = false)
    private String createBy;

    @CreatedDate
    @Column(name = "create_time", updatable = false)
    private LocalDateTime createTime;

    @PrePersist
    protected void onCreate() {
        if (createTime == null) {
            createTime = LocalDateTime.now();
        }
    }
}
