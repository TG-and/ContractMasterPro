package com.platform.common.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

/**
 * 数据范围DTO
 * 用于计算用户的数据权限范围
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DataScope {
    /**
     * 数据范围类型
     * 1-全部 2-本部门 3-本部门及子部门 4-仅本人 5-自定义
     */
    private Integer type;

    /**
     * 部门ID列表
     */
    private List<Long> deptIds = new ArrayList<>();

    /**
     * 用户ID（用于"仅本人"类型）
     */
    private Long userId;

    /**
     * 判断是否为全部数据范围
     */
    public boolean isAll() {
        return type != null && type == 1;
    }
}