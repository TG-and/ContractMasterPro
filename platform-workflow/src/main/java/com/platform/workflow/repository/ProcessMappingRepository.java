package com.platform.workflow.repository;

import com.platform.workflow.entity.ProcessMapping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 业务流程映射仓储。
 */
@Repository
public interface ProcessMappingRepository extends JpaRepository<ProcessMapping, Long> {

    /** 全部映射：按业务类型、优先级升序、ID 升序，保证列表与解析结果稳定 */
    List<ProcessMapping> findAllByOrderByBizTypeAscPriorityAscIdAsc();

    /** 某业务类型下的全部映射，按优先级升序、ID 升序 */
    List<ProcessMapping> findByBizTypeOrderByPriorityAscIdAsc(String bizType);

    /** 某业务类型下启用中的映射，按优先级升序、ID 升序 */
    List<ProcessMapping> findByBizTypeAndStatusOrderByPriorityAscIdAsc(String bizType, Integer status);

    /** 是否存在该业务类型的默认映射（新增时校验用） */
    boolean existsByBizTypeAndDefaultFlag(String bizType, Boolean defaultFlag);

    /** 是否存在该业务类型的默认映射（更新时排除自身） */
    boolean existsByBizTypeAndDefaultFlagAndIdNot(String bizType, Boolean defaultFlag, Long id);

    boolean existsByBizTypeAndProcessDefinitionKey(String bizType, String processDefinitionKey);

    boolean existsByBizTypeAndProcessDefinitionKeyAndIdNot(String bizType, String processDefinitionKey, Long id);
}
