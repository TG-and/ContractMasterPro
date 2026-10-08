package com.platform.system.service;

import com.platform.system.entity.SysLog;
import com.platform.system.repository.SysLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * 系统操作日志服务
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class SysLogService {

    private final SysLogRepository sysLogRepository;

    /**
     * 记录操作日志（异步）
     */
    @Async
    @Transactional
    public void saveLog(SysLog sysLog) {
        try {
            sysLogRepository.save(sysLog);
            log.debug("操作日志记录成功: 用户={}, 模块={}, 操作={}",
                     sysLog.getUsername(), sysLog.getModule(), sysLog.getAction());
        } catch (Exception e) {
            log.error("操作日志记录失败: {}", e.getMessage());
        }
    }

    /**
     * 记录操作日志（同步）
     */
    @Transactional
    public SysLog saveLogSync(SysLog sysLog) {
        return sysLogRepository.save(sysLog);
    }

    /**
     * 获取日志列表（分页）
     */
    public Page<SysLog> getLogList(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        return sysLogRepository.findAll(pageable);
    }

    /**
     * 根据条件查询日志
     */
    public Page<SysLog> getLogList(String username, String module, String action,
                                    String status, LocalDateTime startTime,
                                    LocalDateTime endTime, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        return sysLogRepository.findByConditions(username, module, action, status, startTime, endTime, pageable);
    }

    /**
     * 根据ID获取日志
     */
    public Optional<SysLog> getLogById(Long id) {
        return sysLogRepository.findById(id);
    }

    /**
     * 删除日志
     */
    @Transactional
    public void deleteLog(Long id) {
        sysLogRepository.deleteById(id);
    }

    /**
     * 批量删除日志
     */
    @Transactional
    public void deleteLogs(List<Long> ids) {
        sysLogRepository.deleteAllById(ids);
    }

    /**
     * 清空所有日志
     */
    @Transactional
    public void clearAllLogs() {
        sysLogRepository.deleteAll();
    }

    /**
     * 获取统计数据
     */
    public java.util.Map<String, Object> getStats() {
        java.util.Map<String, Object> stats = new java.util.HashMap<>();

        // 统计总日志数量
        stats.put("total", sysLogRepository.count());

        // 统计今日日志数量
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0).withNano(0);
        stats.put("today", sysLogRepository.countByCreatedAtAfter(startOfDay));

        // 统计错误日志数量
        stats.put("error", sysLogRepository.countByStatus("failed"));

        // 获取最近的操作
        stats.put("recent", sysLogRepository.findTop10ByOrderByCreatedAtDesc());

        return stats;
    }

    /**
     * 统计今日日志数量
     */
    public long countTodayLogs() {
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0).withNano(0);
        return sysLogRepository.countByCreatedAtAfter(startOfDay);
    }

    /**
     * 统计错误日志数量
     */
    public long countErrorLogs() {
        return sysLogRepository.countByStatus("failed");
    }

    /**
     * 记录登录日志
     */
    public void logLogin(Long userId, String username, String realName, String ipAddress, boolean success, String errorMessage) {
        SysLog log = new SysLog();
        log.setUserId(userId);
        log.setUsername(username);
        log.setRealName(realName);
        log.setModule("auth");
        log.setAction("login");
        log.setDescription(success ? "用户登录系统" : "用户登录失败");
        log.setIpAddress(ipAddress);
        log.setStatus(success ? "success" : "failed");
        log.setErrorMessage(errorMessage);
        saveLog(log);
    }

    /**
     * 记录登出日志
     */
    public void logLogout(Long userId, String username, String realName, String ipAddress) {
        SysLog log = new SysLog();
        log.setUserId(userId);
        log.setUsername(username);
        log.setRealName(realName);
        log.setModule("auth");
        log.setAction("logout");
        log.setDescription("用户退出系统");
        log.setIpAddress(ipAddress);
        log.setStatus("success");
        saveLog(log);
    }

    /**
     * 记录业务操作日志
     */
    public void logOperation(Long userId, String username, String realName, String module,
                            String action, String description, String ipAddress,
                            String requestMethod, String requestUrl, String requestParams,
                            boolean success, String errorMessage, Long executionTime) {
        SysLog log = new SysLog();
        log.setUserId(userId);
        log.setUsername(username);
        log.setRealName(realName);
        log.setModule(module);
        log.setAction(action);
        log.setDescription(description);
        log.setIpAddress(ipAddress);
        log.setRequestMethod(requestMethod);
        log.setRequestUrl(requestUrl);
        log.setRequestParams(requestParams);
        log.setStatus(success ? "success" : "failed");
        log.setErrorMessage(errorMessage);
        log.setExecutionTime(executionTime);
        saveLog(log);
    }
}
