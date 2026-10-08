package com.platform.workflow.spi;

/**
 * 动态审批人解析策略（SPI，平台底座）。
 *
 * <p>平台工作流在创建用户任务且未显式指定审批人时，会按 {@link #getOrder()}
 * 从小到大依次询问所有已注册策略；第一个返回非空结果的策略生效。
 * 业务模块实现本接口并注册为 Spring Bean，即可自定义审批人来源
 * （如按部门负责人逐级上溯、按业务字段指派等）。</p>
 *
 * <p><b>约定：</b>实现必须自行吞掉异常并返回空结果或兜底结果，不得向流程引擎抛出异常，
 * 否则会导致任务创建失败、流程中断。</p>
 */
public interface ApproverResolver {

    /**
     * 是否能处理该上下文（返回 false 时平台跳过该策略）。
     */
    boolean supports(ApproverContext context);

    /**
     * 解析审批人。允许返回空结果表示「本策略无匹配」，平台会继续尝试后续策略。
     */
    ApproverResolution resolve(ApproverContext context);

    /**
     * 策略优先级，值越小越先被尝试。
     */
    default int getOrder() {
        return 100;
    }
}
