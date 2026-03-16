package com.contract.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.ProcessEngine;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * Flowable 身份数据初始化配置
 * 创建Flowable中的用户和角色组
 * 注意：在Flowable 6.x中，身份服务需要flowable-idm模块支持
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class FlowableIdentityInitConfig implements CommandLineRunner {

    private final ProcessEngine processEngine;

    // Flowable角色组ID映射
    private static final String GROUP_MANAGER = "manager";
    private static final String GROUP_LEGAL = "legal";
    private static final String GROUP_FINANCE = "finance";
    private static final String GROUP_GENERAL_MANAGER = "general_manager";
    private static final String GROUP_ADMIN = "admin";

    @Override
    public void run(String... args) throws Exception {
        initializeIdentityData();
    }

    /**
     * 初始化Flowable身份数据
     */
    private void initializeIdentityData() {
        try {
            // 在Flowable 6.x中，身份服务需要额外配置
            // 这里简化处理，流程任务使用candidateGroups时需要提前在Flowable中创建组
            // 暂时跳过身份数据初始化，使用流程变量方式分配任务

            log.info("Flowable 身份数据初始化跳过（使用流程变量分配任务）");
        } catch (Exception e) {
            log.warn("Flowable 身份数据初始化跳过: {}", e.getMessage());
        }
    }
}
