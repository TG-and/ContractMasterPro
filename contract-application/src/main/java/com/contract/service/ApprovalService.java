package com.contract.service;

import com.contract.entity.ApprovalTask;
import com.contract.repository.ApprovalTaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * 审批流程服务
 */
@Service
@RequiredArgsConstructor
public class ApprovalService {

    private final ApprovalTaskRepository approvalTaskRepository;

    // 任务类型常量
    public static final String TASK_TYPE_APPROVE = "approve";
    public static final String TASK_TYPE_SIGN = "sign";
    public static final String TASK_TYPE_OR = "or";

    // 状态常量
    public static final String STATUS_PENDING = "pending";
    public static final String STATUS_COMPLETED = "completed";
    public static final String STATUS_REJECTED = "rejected";
    public static final String STATUS_TRANSFERRED = "transferred";

    // 操作常量
    public static final String ACTION_APPROVE = "approve";
    public static final String ACTION_REJECT = "reject";
    public static final String ACTION_TRANSFER = "transfer";

    /**
     * 获取待办任务列表
     */
    public Page<ApprovalTask> getTodoList(String assignee, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return approvalTaskRepository.findByAssigneeAndStatus(assignee, STATUS_PENDING, pageable);
    }

    /**
     * 获取已办任务列表
     */
    public Page<ApprovalTask> getDoneList(String assignee, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return approvalTaskRepository.findByAssigneeAndStatusNot(assignee, STATUS_PENDING, pageable);
    }

    /**
     * 获取待办任务数量
     */
    public long getTodoCount(String assignee) {
        return approvalTaskRepository.countByAssigneeAndStatus(assignee, STATUS_PENDING);
    }

    /**
     * 审批通过
     * 支持普通审批、会签、或签
     */
    @Transactional
    public ApprovalTask approve(Long taskId, Long userId, String comment) {
        Optional<ApprovalTask> taskOpt = approvalTaskRepository.findById(taskId);
        if (taskOpt.isEmpty()) {
            throw new RuntimeException("任务不存在");
        }

        ApprovalTask task = taskOpt.get();

        // 根据任务类型处理
        String taskType = task.getTaskType();
        if (TASK_TYPE_SIGN.equals(taskType)) {
            return signApprove(task, userId, comment);
        } else if (TASK_TYPE_OR.equals(taskType)) {
            return orApprove(task, userId, comment);
        } else {
            // 普通审批
            return simpleApprove(task, comment);
        }
    }

    /**
     * 审批驳回
     * 支持普通审批、会签、或签
     */
    @Transactional
    public ApprovalTask reject(Long taskId, Long userId, String comment) {
        Optional<ApprovalTask> taskOpt = approvalTaskRepository.findById(taskId);
        if (taskOpt.isEmpty()) {
            throw new RuntimeException("任务不存在");
        }

        ApprovalTask task = taskOpt.get();

        // 根据任务类型处理
        String taskType = task.getTaskType();
        if (TASK_TYPE_SIGN.equals(taskType)) {
            return signReject(task, userId, comment);
        } else if (TASK_TYPE_OR.equals(taskType)) {
            return orReject(task, userId, comment);
        } else {
            // 普通审批
            return simpleReject(task, comment);
        }
    }

    /**
     * 转审
     */
    @Transactional
    public ApprovalTask transfer(Long taskId, Long userId, Long toUserId, String comment) {
        Optional<ApprovalTask> taskOpt = approvalTaskRepository.findById(taskId);
        if (taskOpt.isEmpty()) {
            throw new RuntimeException("任务不存在");
        }

        ApprovalTask task = taskOpt.get();

        // 更新原任务状态
        task.setStatus(STATUS_TRANSFERRED);
        task.setAction(ACTION_TRANSFER);
        task.setComment(comment);
        task.setTransferredTo(toUserId);
        task.setCompletedAt(LocalDateTime.now());

        approvalTaskRepository.save(task);

        // 创建新任务给目标用户
        ApprovalTask newTask = new ApprovalTask();
        newTask.setProcessInstanceId(task.getProcessInstanceId());
        newTask.setTaskId(task.getTaskId() + "_transferred");
        newTask.setTaskName(task.getTaskName());
        newTask.setTaskDefinitionKey(task.getTaskDefinitionKey());
        newTask.setProcessType(task.getProcessType());
        newTask.setTitle(task.getTitle());
        newTask.setInitiator(task.getInitiator());
        newTask.setAssignee(String.valueOf(toUserId));
        newTask.setTaskType(task.getTaskType());
        newTask.setStatus(STATUS_PENDING);
        newTask.setPriority(task.getPriority());
        newTask.setDueDate(task.getDueDate());
        newTask.setCreatedAt(LocalDateTime.now());

        return approvalTaskRepository.save(newTask);
    }

    /**
     * 会签审批通过
     * 等待所有人审批，全部通过才通过
     */
    @Transactional
    public ApprovalTask signApprove(Long taskId, Long userId, String comment) {
        Optional<ApprovalTask> taskOpt = approvalTaskRepository.findById(taskId);
        if (taskOpt.isEmpty()) {
            throw new RuntimeException("任务不存在");
        }
        return signApprove(taskOpt.get(), userId, comment);
    }

    private ApprovalTask signApprove(ApprovalTask task, Long userId, String comment) {
        // 记录当前用户的审批意见
        task.setAction(ACTION_APPROVE);
        task.setComment(comment);
        task.setCompletedAt(LocalDateTime.now());
        approvalTaskRepository.save(task);

        // 检查会签是否全部完成
        return checkSignCompleted(task.getProcessInstanceId());
    }

    /**
     * 会签审批驳回
     * 任一驳回则整体驳回
     */
    @Transactional
    public ApprovalTask signReject(ApprovalTask task, Long userId, String comment) {
        task.setAction(ACTION_REJECT);
        task.setComment(comment);
        task.setStatus(STATUS_REJECTED);
        task.setCompletedAt(LocalDateTime.now());
        approvalTaskRepository.save(task);

        // 会签驳回：标记所有相关任务为已拒绝
        List<ApprovalTask> allTasks = approvalTaskRepository.findByProcessInstanceId(task.getProcessInstanceId());
        for (ApprovalTask t : allTasks) {
            if (STATUS_PENDING.equals(t.getStatus())) {
                t.setStatus(STATUS_REJECTED);
                t.setCompletedAt(LocalDateTime.now());
                approvalTaskRepository.save(t);
            }
        }

        return task;
    }

    /**
     * 检查会签是否全部完成
     */
    private ApprovalTask checkSignCompleted(String processInstanceId) {
        List<ApprovalTask> pendingTasks = approvalTaskRepository
                .findByProcessInstanceIdAndStatus(processInstanceId, STATUS_PENDING);

        if (pendingTasks.isEmpty()) {
            // 所有任务都已完成，检查是否全部通过
            List<ApprovalTask> allTasks = approvalTaskRepository.findByProcessInstanceId(processInstanceId);
            boolean allApproved = allTasks.stream()
                    .allMatch(t -> ACTION_APPROVE.equals(t.getAction()));

            ApprovalTask mainTask = allTasks.get(0);
            if (allApproved) {
                mainTask.setStatus(STATUS_COMPLETED);
            } else {
                mainTask.setStatus(STATUS_REJECTED);
            }
            mainTask.setCompletedAt(LocalDateTime.now());
            return approvalTaskRepository.save(mainTask);
        }

        // 仍有待审批任务，返回当前任务
        return approvalTaskRepository.findByProcessInstanceIdAndStatus(processInstanceId, STATUS_PENDING).get(0);
    }

    /**
     * 或签审批通过
     * 任意一人通过即可通过
     */
    @Transactional
    public ApprovalTask orApprove(Long taskId, Long userId, String comment) {
        Optional<ApprovalTask> taskOpt = approvalTaskRepository.findById(taskId);
        if (taskOpt.isEmpty()) {
            throw new RuntimeException("任务不存在");
        }
        return orApprove(taskOpt.get(), userId, comment);
    }

    private ApprovalTask orApprove(ApprovalTask task, Long userId, String comment) {
        // 记录当前用户的审批意见
        task.setAction(ACTION_APPROVE);
        task.setComment(comment);
        task.setStatus(STATUS_COMPLETED);
        task.setCompletedAt(LocalDateTime.now());
        approvalTaskRepository.save(task);

        // 或签通过：标记其他pending任务为已完成
        List<ApprovalTask> allTasks = approvalTaskRepository.findByProcessInstanceId(task.getProcessInstanceId());
        for (ApprovalTask t : allTasks) {
            if (t.getId().equals(task.getId())) continue;
            if (STATUS_PENDING.equals(t.getStatus())) {
                t.setStatus(STATUS_COMPLETED);
                t.setCompletedAt(LocalDateTime.now());
                approvalTaskRepository.save(t);
            }
        }

        return task;
    }

    /**
     * 或签审批驳回
     * 继续等待其他用户审批
     */
    private ApprovalTask orReject(ApprovalTask task, Long userId, String comment) {
        task.setAction(ACTION_REJECT);
        task.setComment(comment);
        task.setCompletedAt(LocalDateTime.now());
        approvalTaskRepository.save(task);

        // 检查是否所有用户都已拒绝
        return checkOrAllRejected(task.getProcessInstanceId());
    }

    /**
     * 检查或签是否全部被拒绝
     */
    private ApprovalTask checkOrAllRejected(String processInstanceId) {
        List<ApprovalTask> pendingTasks = approvalTaskRepository
                .findByProcessInstanceIdAndStatus(processInstanceId, STATUS_PENDING);

        if (pendingTasks.isEmpty()) {
            // 所有任务都已完成，检查是否全部拒绝
            List<ApprovalTask> allTasks = approvalTaskRepository.findByProcessInstanceId(processInstanceId);
            boolean allRejected = allTasks.stream()
                    .allMatch(t -> ACTION_REJECT.equals(t.getAction()));

            ApprovalTask mainTask = allTasks.get(0);
            if (allRejected) {
                mainTask.setStatus(STATUS_REJECTED);
                mainTask.setCompletedAt(LocalDateTime.now());
                return approvalTaskRepository.save(mainTask);
            }
        }

        return pendingTasks.isEmpty() ? null : pendingTasks.get(0);
    }

    /**
     * 普通审批通过
     */
    private ApprovalTask simpleApprove(ApprovalTask task, String comment) {
        task.setStatus(STATUS_COMPLETED);
        task.setAction(ACTION_APPROVE);
        task.setComment(comment);
        task.setCompletedAt(LocalDateTime.now());
        return approvalTaskRepository.save(task);
    }

    /**
     * 普通审批驳回
     */
    private ApprovalTask simpleReject(ApprovalTask task, String comment) {
        task.setStatus(STATUS_REJECTED);
        task.setAction(ACTION_REJECT);
        task.setComment(comment);
        task.setCompletedAt(LocalDateTime.now());
        return approvalTaskRepository.save(task);
    }

    /**
     * 创建审批任务（模拟工作流）
     */
    @Transactional
    public ApprovalTask createTask(ApprovalTask task) {
        task.setStatus(STATUS_PENDING);
        task.setCreatedAt(LocalDateTime.now());
        // 默认为普通审批类型
        if (task.getTaskType() == null) {
            task.setTaskType(TASK_TYPE_APPROVE);
        }
        return approvalTaskRepository.save(task);
    }

    /**
     * 获取今日待办数量
     */
    public long getTodayTodoCount(String assignee) {
        List<ApprovalTask> tasks = approvalTaskRepository.findByAssigneeAndStatus(assignee, STATUS_PENDING);
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        return tasks.stream()
                .filter(t -> t.getCreatedAt().isAfter(startOfDay))
                .count();
    }
}
