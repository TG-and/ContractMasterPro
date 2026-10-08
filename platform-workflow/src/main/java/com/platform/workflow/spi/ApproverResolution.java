package com.platform.workflow.spi;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * 审批人解析结果（平台底座）。
 *
 * <p>解析结果只表达「候选用户 / 候选角色组」，不区分具体业务含义，
 * 由平台统一挂到 Flowable 任务的候选人/候选组上。</p>
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApproverResolution {

    /**
     * 候选审批人（用户名/用户ID）。
     */
    @Builder.Default
    private List<String> candidateUsers = new ArrayList<>();

    /**
     * 候选审批角色组。
     */
    @Builder.Default
    private List<String> candidateGroups = new ArrayList<>();

    /**
     * 解析来源说明，仅用于日志与排查。
     */
    private String source;

    public boolean isEmpty() {
        return (candidateUsers == null || candidateUsers.isEmpty())
                && (candidateGroups == null || candidateGroups.isEmpty());
    }

    public static ApproverResolution empty() {
        return new ApproverResolution(new ArrayList<>(), new ArrayList<>(), "none");
    }

    public static ApproverResolution ofUsers(List<String> users, String source) {
        return new ApproverResolution(users == null ? new ArrayList<>() : users, new ArrayList<>(), source);
    }

    public static ApproverResolution ofGroups(List<String> groups, String source) {
        return new ApproverResolution(new ArrayList<>(), groups == null ? new ArrayList<>() : groups, source);
    }

    /**
     * 合并去重，便于多个来源叠加。
     */
    public ApproverResolution merge(ApproverResolution other) {
        if (other == null) {
            return this;
        }
        List<String> users = new ArrayList<>(this.candidateUsers == null ? Collections.emptyList() : this.candidateUsers);
        if (other.candidateUsers != null) {
            other.candidateUsers.stream().filter(u -> !users.contains(u)).forEach(users::add);
        }
        List<String> groups = new ArrayList<>(this.candidateGroups == null ? Collections.emptyList() : this.candidateGroups);
        if (other.candidateGroups != null) {
            other.candidateGroups.stream().filter(g -> !groups.contains(g)).forEach(groups::add);
        }
        String mergedSource = other.source == null ? this.source : this.source + "+" + other.source;
        return new ApproverResolution(users, groups, mergedSource);
    }
}
