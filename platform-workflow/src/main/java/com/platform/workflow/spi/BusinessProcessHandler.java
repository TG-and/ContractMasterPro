package com.platform.workflow.spi;

/**
 * 业务流程生命周期回调（平台工作流与业务模块之间的解耦点）。
 * <p>
 * {@code platform-workflow} 只负责驱动 Flowable 流程，不感知任何具体业务实体；
 * 业务模块通过实现本接口，把流程状态映射到自己的业务数据上。
 * 底座通过 {@code businessKey} 泛化识别业务，不出现任何具体业务字段。
 */
public interface BusinessProcessHandler {

    /**
     * 是否能处理该业务标识（例如数字型主键、带前缀的业务号等）。
     */
    boolean supports(String businessKey);

    /**
     * 流程启动后回调（业务侧通常置为“审批中”）。
     */
    void onProcessStarted(String businessKey);

    /**
     * 流程正常结束时回调。
     *
     * @param approved 流程结果，true=通过，false=驳回
     */
    void onProcessEnded(String businessKey, boolean approved);

    /**
     * 流程被终止/取消时回调（业务侧通常置为“已拒绝/已取消”）。
     */
    void onProcessTerminated(String businessKey);
}
