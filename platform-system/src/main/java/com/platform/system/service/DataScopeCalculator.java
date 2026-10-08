package com.platform.system.service;

import java.util.List;
import java.util.Map;

/**
 * 数据权限计算器接口
 * 用于计算当前用户的数据权限范围
 */
public interface DataScopeCalculator {

    /**
     * 数据权限类型常量
     */
    int SCOPE_ALL = 1;        // 全部数据权限
    int SCOPE_DEPT = 2;        // 本部门数据权限
    int SCOPE_DEPT_AND_CHILD = 3; // 本部门及以下数据权限
    int SCOPE_SELF = 4;        // 仅本人数据权限
    int SCOPE_CUSTOM = 5;      // 自定义部门数据权限

    /**
     * 获取当前用户的数据权限范围
     * @return 包含以下键的Map:
     *         - dataScope: 权限类型 (1=全部, 2=本部门, 3=本部门及子部门, 4=仅本人, 5=自定义)
     *         - userId: 当前用户ID
     *         - deptId: 当前用户部门ID
     *         - deptIds: 可访问的部门ID列表 (当type=2/3/5时)
     */
    Map<String, Object> getCurrentDataScope();

    /**
     * 检查当前用户是否有权访问指定部门的数据
     * @param deptId 部门ID
     * @return true if accessible
     */
    boolean canAccessDept(Long deptId);

    /**
     * 检查当前用户是否有权访问指定用户创建的数据
     * @param createdBy 创建人ID
     * @return true if accessible
     */
    boolean canAccessCreatedBy(Long createdBy);

    /**
     * 判断是否为全部数据权限
     * @return true if all data is accessible
     */
    boolean isAllDataScope();
}
