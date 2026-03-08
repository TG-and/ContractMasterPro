// package com.contract.config;
//
// import lombok.extern.slf4j.Slf4j;
// import org.flowable.engine.RepositoryService;
// import org.flowable.engine.repository.Deployment;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.boot.context.event.ApplicationReadyEvent;
// import org.springframework.context.event.EventListener;
// import org.springframework.core.io.ClassPathResource;
// import org.springframework.stereotype.Component;
//
// import java.io.IOException;
// import java.nio.charset.StandardCharsets;
//
///**
// * Flowable 流程自动部署配置
// * 在应用启动时自动部署流程定义
// */
//@Slf4j
//@Component
//public class FlowableAutoDeployConfig {
//
//    @Autowired
//    private RepositoryService repositoryService;
//
//    /**
//     * 应用启动完成后自动部署流程
//     */
//    @EventListener(ApplicationReadyEvent.class)
//    public void deployProcesses() {
//        log.info("开始自动部署Flowable流程...");
//
//        // 部署合同审批流程
//        deployContractApprovalProcess();
//
//        log.info("Flowable流程自动部署完成");
//    }
//
//    /**
//     * 部署合同审批流程
//     */
//    private void deployContractApprovalProcess() {
//        try {
//            // 检查是否已存在相同key的部署
//            var existingDeployment = repositoryService.createProcessDefinitionQuery()
//                    .processDefinitionKey("contractApproval")
//                    .latestVersion()
//                    .singleResult();
//
//            if (existingDeployment != null) {
//                log.info("合同审批流程已存在，跳过部署: version={}", existingDeployment.getVersion());
//                return;
//            }
//
//            // 读取流程文件
//            ClassPathResource resource = new ClassPathResource("processes/contract-approval.bpmn20.xml");
//            String bpmnXml = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
//
//            // 部署流程
//            Deployment deployment = repositoryService.createDeployment()
//                    .name("合同审批流程")
//                    .key("contractApproval")
//                    .addString("contract-approval.bpmn20.xml", bpmnXml)
//                    .deploy();
//
//            log.info("合同审批流程部署成功: deploymentId={}, name={}, key={}",
//                    deployment.getId(), deployment.getName(), deployment.getKey());
//
//        } catch (IOException e) {
//            log.error("部署合同审批流程失败: {}", e.getMessage());
//        } catch (Exception e) {
//            log.error("部署合同审批流程异常: {}", e.getMessage(), e);
//        }
//    }
//}
