package com.contract.service.impl;

import com.contract.interceptor.DataScopeInterceptor;
import com.contract.service.DataScopeCalculator;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

/**
 * 数据权限计算器实现
 * 基于DataScopeInterceptor提供的ThreadLocal数据
 */
@Service
@RequiredArgsConstructor
public class DataScopeCalculatorImpl implements DataScopeCalculator {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public Map<String, Object> getCurrentDataScope() {
        Map<String, Object> scope = DataScopeInterceptor.getCurrentDataScope();
        if (scope == null) {
            // 如果没有数据权限上下文，返回默认的完全权限
            scope = new HashMap<>();
            scope.put("dataScope", SCOPE_ALL);
            scope.put("userId", null);
            scope.put("deptId", null);
            scope.put("deptIds", Collections.emptyList());
        }
        return scope;
    }

    @Override
    public boolean canAccessDept(Long deptId) {
        if (deptId == null) {
            return true;
        }
        Map<String, Object> scope = getCurrentDataScope();
        int dataScope = (int) scope.getOrDefault("dataScope", SCOPE_ALL);

        if (dataScope == SCOPE_ALL) {
            return true;
        }
        if (dataScope == SCOPE_SELF) {
            return false;
        }

        // type 2 or 3: check if deptId is in accessible deptIds
        List<Long> accessibleDeptIds = getAccessibleDeptIds();
        return accessibleDeptIds.contains(deptId);
    }

    @Override
    public boolean canAccessCreatedBy(Long createdBy) {
        if (createdBy == null) {
            return true;
        }
        Map<String, Object> scope = getCurrentDataScope();
        int dataScope = (int) scope.getOrDefault("dataScope", SCOPE_ALL);

        if (dataScope == SCOPE_ALL) {
            return true;
        }
        if (dataScope == SCOPE_SELF) {
            Long currentUserId = getCurrentUserId();
            return currentUserId != null && currentUserId.equals(createdBy);
        }

        // For dept scope, allow if user belongs to the dept of the creator
        // This would require additional logic to check creator's dept
        return true;
    }

    @Override
    public boolean isAllDataScope() {
        Map<String, Object> scope = getCurrentDataScope();
        int dataScope = (int) scope.getOrDefault("dataScope", SCOPE_ALL);
        return dataScope == SCOPE_ALL;
    }

    private Long getCurrentUserId() {
        Map<String, Object> scope = getCurrentDataScope();
        Object userId = scope.get("userId");
        if (userId instanceof Long) {
            return (Long) userId;
        } else if (userId instanceof Integer) {
            return ((Integer) userId).longValue();
        } else if (userId instanceof String) {
            return Long.parseLong((String) userId);
        }
        return null;
    }

    private List<Long> getAccessibleDeptIds() {
        Map<String, Object> scope = getCurrentDataScope();
        Object deptIdsObj = scope.get("deptIds");

        if (deptIdsObj == null) {
            // Try to parse dataDeptIds if it's a JSON string
            Object dataDeptIds = scope.get("dataDeptIds");
            if (dataDeptIds instanceof String) {
                try {
                    return objectMapper.readValue((String) dataDeptIds, new TypeReference<List<Long>>() {});
                } catch (Exception e) {
                    return Collections.emptyList();
                }
            }
            return Collections.emptyList();
        }

        if (deptIdsObj instanceof List) {
            List<?> list = (List<?>) deptIdsObj;
            List<Long> result = new ArrayList<>();
            for (Object item : list) {
                if (item instanceof Long) {
                    result.add((Long) item);
                } else if (item instanceof Integer) {
                    result.add(((Integer) item).longValue());
                } else if (item instanceof String) {
                    result.add(Long.parseLong((String) item));
                }
            }
            return result;
        }

        return Collections.emptyList();
    }
}
