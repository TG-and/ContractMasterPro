package com.contract;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

/**
 * 合同管理系统启动类。
 * <p>
 * 平台底座化后，组件与 JPA 资源分散在 {@code com.contract.*}（业务/启动）
 * 与 {@code com.platform.*}（底座）两棵包树下，因此显式声明扫描范围。
 */
@SpringBootApplication(scanBasePackages = {"com.contract", "com.platform"})
@EntityScan(basePackages = {
        "com.contract.entity",
        "com.platform.system.entity",
        "com.platform.workflow.entity",
        "com.platform.clause.entity",
        "com.platform.template.entity"
})
@EnableJpaRepositories(basePackages = {
        "com.contract.repository",
        "com.platform.system.repository",
        "com.platform.workflow.repository",
        "com.platform.clause.repository",
        "com.platform.template.repository"
})
public class ContractApplication {
    public static void main(String[] args) {
        SpringApplication.run(ContractApplication.class, args);
    }
}
