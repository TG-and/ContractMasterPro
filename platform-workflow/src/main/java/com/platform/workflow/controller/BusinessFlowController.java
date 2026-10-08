package com.platform.workflow.controller;

import com.platform.workflow.entity.BusinessFlow;
import com.platform.workflow.service.BusinessFlowService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 业务流程配置控制器
 */
@RestController
@RequestMapping("/api/business-flow")
@RequiredArgsConstructor
public class BusinessFlowController {

    private final BusinessFlowService businessFlowService;

    /**
     * 获取所有业务流程配置
     */
    @GetMapping
    public ResponseEntity<List<BusinessFlow>> list() {
        return ResponseEntity.ok(businessFlowService.getAllBusinessFlows());
    }

    /**
     * 获取单个业务流程配置
     */
    @GetMapping("/{id}")
    public ResponseEntity<BusinessFlow> getById(@PathVariable Long id) {
        return businessFlowService.getBusinessFlowById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 根据业务标识获取配置
     */
    @GetMapping("/key/{businessKey}")
    public ResponseEntity<BusinessFlow> getByKey(@PathVariable String businessKey) {
        BusinessFlow flow = businessFlowService.getBusinessFlowByKey(businessKey);
        if (flow != null) {
            return ResponseEntity.ok(flow);
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * 创建业务流程配置
     */
    @PostMapping
    public ResponseEntity<BusinessFlow> create(@RequestBody BusinessFlow businessFlow) {
        try {
            BusinessFlow created = businessFlowService.createBusinessFlow(businessFlow);
            return ResponseEntity.ok(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * 更新业务流程配置
     */
    @PutMapping("/{id}")
    public ResponseEntity<BusinessFlow> update(@PathVariable Long id, @RequestBody BusinessFlow businessFlow) {
        try {
            BusinessFlow updated = businessFlowService.updateBusinessFlow(id, businessFlow);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * 更新状态
     */
    @PutMapping("/{id}/status")
    public ResponseEntity<BusinessFlow> updateStatus(@PathVariable Long id, @RequestBody Map<String, Integer> request) {
        Integer status = request.get("status");
        BusinessFlow updated = businessFlowService.updateStatus(id, status);
        return ResponseEntity.ok(updated);
    }

    /**
     * 删除业务流程配置
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        businessFlowService.deleteBusinessFlow(id);
        return ResponseEntity.ok().build();
    }
}
