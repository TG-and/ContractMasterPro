package com.contract.config;

import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.RepositoryService;
import org.flowable.engine.repository.Deployment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/**
 * Flowable 流程自动部署配置
 * 在应用启动时自动部署流程定义
 */
@Slf4j
@Component
public class FlowableAutoDeployConfig {

    @Autowired
    private RepositoryService repositoryService;

    // 要部署的流程列表
    private static final List<ProcessInfo> PROCESSES = List.of(
        new ProcessInfo("contract-approval.bpmn20.xml", "contractApproval", "合同审批流程(4级)"),
        new ProcessInfo("contract-approval-2level.bpmn20.xml", "contractApproval2Level", "合同审批流程(2级)"),
        new ProcessInfo("contract-approval-3level.bpmn20.xml", "contractApproval3Level", "合同审批流程(3级)")
    );

    record ProcessInfo(String fileName, String key, String name) {}

    /**
     * 应用启动完成后自动部署流程
     */
    @EventListener(ApplicationReadyEvent.class)
    public void deployProcesses() {
        log.info("开始自动部署Flowable流程...");

        for (ProcessInfo process : PROCESSES) {
            deployProcess(process);
        }

        log.info("Flowable流程自动部署完成");
    }

    /**
     * 部署单个流程
     */
    private void deployProcess(ProcessInfo processInfo) {
        try {
            // 检查是否已存在相同key的部署
            var existingDeployment = repositoryService.createProcessDefinitionQuery()
                    .processDefinitionKey(processInfo.key())
                    .latestVersion()
                    .singleResult();

            if (existingDeployment != null) {
                // 删除旧部署以重新部署
                log.info("删除旧流程定义: key={}, version={}, deploymentId={}",
                    processInfo.key(), existingDeployment.getVersion(), existingDeployment.getDeploymentId());
                repositoryService.deleteDeployment(existingDeployment.getDeploymentId(), true);
            }

            // 读取流程文件
            ClassPathResource resource = new ClassPathResource("processes/" + processInfo.fileName());
            String bpmnXml = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);

            // 部署流程
            Deployment deployment = repositoryService.createDeployment()
                    .name(processInfo.name())
                    .key(processInfo.key())
                    .addString(processInfo.fileName(), bpmnXml)
                    .deploy();

            log.info("流程部署成功: key={}, name={}, deploymentId={}",
                    processInfo.key(), processInfo.name(), deployment.getId());

        } catch (IOException e) {
            log.warn("部署流程失败: key={}, error={}", processInfo.key(), e.getMessage());
        } catch (Exception e) {
            log.error("部署流程异常: key={}, error={}", processInfo.key(), e.getMessage(), e);
        }
    }
}
