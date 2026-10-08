package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * AI审核记录实体类
 */
@Data
@Entity
@Table(name = "ai_review_record")
public class AIReviewRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "contract_id")
    private Long contractId;

    @Column(name = "contract_no", length = 100)
    private String contractNo;

    @Column(name = "reviewer_id")
    private Long reviewerId;

    @Column(name = "reviewer_name")
    private String reviewerName;

    @Column(name = "focus_points", length = 1000)
    private String focusPoints;

    @Column(columnDefinition = "JSON")
    private String result;

    @Column(name = "risk_level", length = 20)
    private String riskLevel;

    @Column(name = "contract_type", length = 50)
    private String contractType;

    @Column(name = "file_url", length = 500)
    private String fileUrl;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }
}
