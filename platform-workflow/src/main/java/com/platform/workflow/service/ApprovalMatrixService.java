package com.platform.workflow.service;

import com.platform.common.exception.BusinessException;
import com.platform.workflow.dto.ApprovalMatrixNodeRequest;
import com.platform.workflow.dto.ApprovalMatrixRuleRequest;
import com.platform.workflow.dto.ApprovalMatrixRuleResponse;
import com.platform.workflow.entity.ApprovalMatrixNode;
import com.platform.workflow.entity.ApprovalMatrixRule;
import com.platform.workflow.repository.ApprovalMatrixNodeRepository;
import com.platform.workflow.repository.ApprovalMatrixRuleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

/**
 * 审批矩阵配置服务（平台底座）。
 *
 * <p>负责审批矩阵规则的增删改查与校验，规则与有序节点分开存储。
 * 只做配置管理，不感知具体业务。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ApprovalMatrixService {

    /** 合法审批人类型 */
    public static final Set<String> APPROVER_TYPES = Set.of("ROLE", "USER", "DEPT_LEADER");

    private final ApprovalMatrixRuleRepository ruleRepository;
    private final ApprovalMatrixNodeRepository nodeRepository;

    /** 规则列表（含节点），按优先级升序 */
    @Transactional(readOnly = true)
    public List<ApprovalMatrixRuleResponse> list() {
        List<ApprovalMatrixRuleResponse> result = new ArrayList<>();
        for (ApprovalMatrixRule rule : ruleRepository.findAllByOrderByPriorityAscIdAsc()) {
            result.add(toResponse(rule));
        }
        return result;
    }

    /** 规则详情（含节点） */
    @Transactional(readOnly = true)
    public ApprovalMatrixRuleResponse get(Long id) {
        ApprovalMatrixRule rule = ruleRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("审批矩阵规则不存在"));
        return toResponse(rule);
    }

    /** 新增规则 */
    @Transactional
    public ApprovalMatrixRuleResponse create(ApprovalMatrixRuleRequest request) {
        validate(request);
        ApprovalMatrixRule rule = new ApprovalMatrixRule();
        applyRequest(rule, request);
        rule = ruleRepository.save(rule);
        saveNodes(rule.getId(), request.getNodes());
        log.info("审批矩阵规则已创建: id={}, name={}", rule.getId(), rule.getName());
        return toResponse(rule);
    }

    /** 修改规则（覆盖式更新节点） */
    @Transactional
    public ApprovalMatrixRuleResponse update(Long id, ApprovalMatrixRuleRequest request) {
        ApprovalMatrixRule rule = ruleRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("审批矩阵规则不存在"));
        validate(request);
        applyRequest(rule, request);
        rule = ruleRepository.save(rule);
        nodeRepository.deleteByRuleId(id);
        saveNodes(id, request.getNodes());
        log.info("审批矩阵规则已更新: id={}, name={}", id, rule.getName());
        return toResponse(rule);
    }

    /** 删除规则及其节点 */
    @Transactional
    public void delete(Long id) {
        ApprovalMatrixRule rule = ruleRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("审批矩阵规则不存在"));
        nodeRepository.deleteByRuleId(id);
        ruleRepository.delete(rule);
        log.info("审批矩阵规则已删除: id={}, name={}", id, rule.getName());
    }

    /** 启用/停用 */
    @Transactional
    public ApprovalMatrixRuleResponse updateStatus(Long id, Integer status) {
        if (status == null || (status != 0 && status != 1)) {
            throw BusinessException.badRequest("状态值非法，仅支持 0（停用）/ 1（启用）");
        }
        ApprovalMatrixRule rule = ruleRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("审批矩阵规则不存在"));
        rule.setStatus(status);
        rule = ruleRepository.save(rule);
        return toResponse(rule);
    }

    private void validate(ApprovalMatrixRuleRequest request) {
        if (request == null) {
            throw BusinessException.badRequest("请求体不能为空");
        }
        if (request.getName() == null || request.getName().isBlank()) {
            throw BusinessException.badRequest("规则名称不能为空");
        }
        if (request.getAmountMin() != null && request.getAmountMax() != null
                && request.getAmountMin().compareTo(request.getAmountMax()) > 0) {
            throw BusinessException.badRequest("金额下限不能大于金额上限");
        }
        List<ApprovalMatrixNodeRequest> nodes = request.getNodes();
        if (nodes == null || nodes.isEmpty()) {
            throw BusinessException.badRequest("审批链至少需要一个审批节点");
        }
        for (ApprovalMatrixNodeRequest node : nodes) {
            if (node == null) {
                throw BusinessException.badRequest("审批节点不能为空");
            }
            String type = node.getApproverType();
            if (type == null || type.isBlank() || !APPROVER_TYPES.contains(type.trim().toUpperCase())) {
                throw BusinessException.badRequest("审批人类型非法，仅支持 ROLE/USER/DEPT_LEADER");
            }
            // DEPT_LEADER 的标识可留空（取上下文部门），ROLE/USER 必填
            if (!"DEPT_LEADER".equalsIgnoreCase(type.trim())
                    && (node.getApproverValue() == null || node.getApproverValue().isBlank())) {
                throw BusinessException.badRequest("角色码或用户标识不能为空");
            }
        }
    }

    private void applyRequest(ApprovalMatrixRule rule, ApprovalMatrixRuleRequest request) {
        rule.setName(request.getName().trim());
        rule.setBizType(trimToNull(request.getBizType()));
        rule.setDeptId(request.getDeptId());
        rule.setAmountMin(request.getAmountMin());
        rule.setAmountMax(request.getAmountMax());
        rule.setJurisdiction(trimToNull(request.getJurisdiction()));
        rule.setPriority(request.getPriority() == null ? 100 : request.getPriority());
        rule.setStatus(request.getStatus() == null ? 1 : request.getStatus());
        rule.setDescription(trimToNull(request.getDescription()));
    }

    private void saveNodes(Long ruleId, List<ApprovalMatrixNodeRequest> nodes) {
        int seq = 1;
        for (ApprovalMatrixNodeRequest request : nodes) {
            ApprovalMatrixNode node = new ApprovalMatrixNode();
            node.setRuleId(ruleId);
            node.setSeq(request.getSeq() == null ? seq : request.getSeq());
            node.setApproverType(request.getApproverType().trim().toUpperCase());
            node.setApproverValue(trimToNull(request.getApproverValue()));
            node.setDisplayName(trimToNull(request.getDisplayName()));
            nodeRepository.save(node);
            seq++;
        }
    }

    private ApprovalMatrixRuleResponse toResponse(ApprovalMatrixRule rule) {
        ApprovalMatrixRuleResponse response = new ApprovalMatrixRuleResponse();
        response.setId(rule.getId());
        response.setName(rule.getName());
        response.setBizType(rule.getBizType());
        response.setDeptId(rule.getDeptId());
        response.setAmountMin(rule.getAmountMin());
        response.setAmountMax(rule.getAmountMax());
        response.setJurisdiction(rule.getJurisdiction());
        response.setPriority(rule.getPriority());
        response.setStatus(rule.getStatus());
        response.setDescription(rule.getDescription());
        response.setCreateTime(rule.getCreateTime());
        response.setUpdateTime(rule.getUpdateTime());
        response.setNodes(nodeRepository.findByRuleIdOrderBySeqAscIdAsc(rule.getId()));
        return response;
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
