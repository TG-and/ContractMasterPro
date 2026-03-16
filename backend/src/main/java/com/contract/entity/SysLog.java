package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 系统操作日志实体类
 */
@Data
@Entity
@Table(name = "sys_log")
public class SysLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * 操作用户ID
     */
    @Column(name = "user_id")
    private Long userId;

    /**
     * 操作用户名
     */
    @Column(name = "username", length = 50)
    private String username;

    /**
     * 操作用户真实姓名
     */
    @Column(name = "real_name", length = 100)
    private String realName;

    /**
     * 操作模块 (contract:合同管理, template:模板管理, approval:审批管理, system:系统管理, auth:认证)
     */
    @Column(length = 50)
    private String module;

    /**
     * 操作类型 (create:创建, edit:编辑, delete:删除, approve:审批, login:登录, logout:退出, export:导出, import:导入)
     */
    @Column(length = 50)
    private String action;

    /**
     * 操作描述
     */
    @Column(length = 500)
    private String description;

    /**
     * 请求方法
     */
    @Column(name = "request_method", length = 10)
    private String requestMethod;

    /**
     * 请求URL
     */
    @Column(name = "request_url", length = 500)
    private String requestUrl;

    /**
     * 请求参数
     */
    @Column(name = "request_params", length = 2000)
    private String requestParams;

    /**
     * 响应结果
     */
    @Column(name = "response_result", length = 1000)
    private String responseResult;

    /**
     * IP地址
     */
    @Column(name = "ip_address", length = 50)
    private String ipAddress;

    /**
     * 操作状态 (success:成功, failed:失败)
     */
    @Column(length = 20)
    private String status;

    /**
     * 错误信息
     */
    @Column(name = "error_message", length = 1000)
    private String errorMessage;

    /**
     * 执行耗时(毫秒)
     */
    @Column(name = "execution_time")
    private Long executionTime;

    /**
     * 创建时间
     */
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }
}
