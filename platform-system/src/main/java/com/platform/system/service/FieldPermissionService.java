package com.platform.system.service;

import com.platform.system.entity.SysFieldPermission;
import com.platform.system.repository.FieldPermissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 字段权限服务
 */
@Service
@RequiredArgsConstructor
public class FieldPermissionService {

    private final FieldPermissionRepository fieldPermissionRepository;

    /**
     * 根据角色ID和实体名获取字段权限映射
     */
    public Map<String, SysFieldPermission> getFieldPermissions(Long roleId, String entityName) {
        List<SysFieldPermission> permissions = fieldPermissionRepository.findByRoleIdAndEntityName(roleId, entityName);
        return permissions.stream()
                .collect(Collectors.toMap(SysFieldPermission::getFieldName, p -> p, (a, b) -> a));
    }

    /**
     * 根据多个角色ID和实体名获取聚合后的字段权限
     * 取最严格的权限设置
     */
    public Map<String, SysFieldPermission> getFieldPermissionsForRoles(List<Long> roleIds, String entityName) {
        if (roleIds == null || roleIds.isEmpty()) {
            return Collections.emptyMap();
        }

        List<SysFieldPermission> allPermissions = fieldPermissionRepository.findByRoleIdInAndEntityName(roleIds, entityName);

        // 按字段名聚合，取最严格权限
        Map<String, SysFieldPermission> result = new HashMap<>();
        for (SysFieldPermission perm : allPermissions) {
            String fieldName = perm.getFieldName();
            if (!result.containsKey(fieldName)) {
                result.put(fieldName, perm);
            } else {
                // 取更严格的权限（readable=false 或 writable=false 优先）
                SysFieldPermission existing = result.get(fieldName);
                if (Boolean.FALSE.equals(existing.getReadable()) || Boolean.FALSE.equals(perm.getReadable())) {
                    existing.setReadable(false);
                }
                if (Boolean.FALSE.equals(existing.getWritable()) || Boolean.FALSE.equals(perm.getWritable())) {
                    existing.setWritable(false);
                }
                // maskType 取更严格的（none > mask > hash）
                if (!"none".equals(perm.getMaskType()) && "none".equals(existing.getMaskType())) {
                    existing.setMaskType(perm.getMaskType());
                    existing.setMaskExpression(perm.getMaskExpression());
                } else if ("hash".equals(perm.getMaskType())) {
                    existing.setMaskType("hash");
                }
            }
        }
        return result;
    }

    /**
     * 检查字段是否可读
     */
    public boolean isFieldReadable(Long roleId, String entityName, String fieldName) {
        List<SysFieldPermission> perms = fieldPermissionRepository.findByRoleIdAndEntityNameAndFieldName(roleId, entityName, fieldName);
        if (perms.isEmpty()) {
            return true; // 默认可读
        }
        return Boolean.TRUE.equals(perms.get(0).getReadable());
    }

    /**
     * 检查字段是否可写
     */
    public boolean isFieldWritable(Long roleId, String entityName, String fieldName) {
        List<SysFieldPermission> perms = fieldPermissionRepository.findByRoleIdAndEntityNameAndFieldName(roleId, entityName, fieldName);
        if (perms.isEmpty()) {
            return true; // 默认可写
        }
        return Boolean.TRUE.equals(perms.get(0).getWritable());
    }

    /**
     * 获取字段脱敏类型
     */
    public String getMaskType(Long roleId, String entityName, String fieldName) {
        List<SysFieldPermission> perms = fieldPermissionRepository.findByRoleIdAndEntityNameAndFieldName(roleId, entityName, fieldName);
        if (perms.isEmpty()) {
            return "none";
        }
        return perms.get(0).getMaskType() != null ? perms.get(0).getMaskType() : "none";
    }

    /**
     * 创建字段权限
     */
    @Transactional
    public SysFieldPermission createFieldPermission(SysFieldPermission permission) {
        return fieldPermissionRepository.save(permission);
    }

    /**
     * 批量创建字段权限
     */
    @Transactional
    public List<SysFieldPermission> createFieldPermissions(List<SysFieldPermission> permissions) {
        return fieldPermissionRepository.saveAll(permissions);
    }

    /**
     * 更新字段权限
     */
    @Transactional
    public SysFieldPermission updateFieldPermission(Long id, SysFieldPermission permission) {
        SysFieldPermission existing = fieldPermissionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("字段权限不存在"));
        existing.setReadable(permission.getReadable());
        existing.setWritable(permission.getWritable());
        existing.setMaskType(permission.getMaskType());
        existing.setMaskExpression(permission.getMaskExpression());
        return fieldPermissionRepository.save(existing);
    }

    /**
     * 删除字段权限
     */
    @Transactional
    public void deleteFieldPermission(Long id) {
        fieldPermissionRepository.deleteById(id);
    }

    /**
     * 根据角色ID删除所有字段权限
     */
    @Transactional
    public void deleteByRoleId(Long roleId) {
        fieldPermissionRepository.deleteByRoleId(roleId);
    }

    /**
     * 对数据对象进行字段脱敏
     */
    public Object maskFieldValue(Object value, String maskType, String maskExpression) {
        if (value == null) {
            return null;
        }
        if (maskType == null || "none".equals(maskType)) {
            return value;
        }

        String strValue = String.valueOf(value);

        return switch (maskType) {
            case "mask" -> maskString(strValue);
            case "hash" -> "***";
            case "custom" -> applyCustomMask(strValue, maskExpression);
            default -> strValue;
        };
    }

    /**
     * 通用脱敏：手机号 138****1234，邮箱 test***@example.com
     */
    private String maskString(String value) {
        if (value == null || value.isEmpty()) {
            return value;
        }
        int len = value.length();
        if (len <= 4) {
            return "***";
        }
        if (len <= 7) {
            return value.substring(0, len - 1) + "*";
        }
        int startShow = Math.max(0, (len - 8) / 2);
        int endShow = len - 4;
        StringBuilder masked = new StringBuilder();
        for (int i = 0; i < len; i++) {
            if (i >= startShow && i < endShow) {
                masked.append("*");
            } else {
                masked.append(value.charAt(i));
            }
        }
        return masked.toString();
    }

    /**
     * 应用自定义脱敏表达式
     */
    private String applyCustomMask(String value, String expression) {
        if (expression == null || expression.isEmpty()) {
            return maskString(value);
        }
        // 支持简单的 {start:N}:{end:M} 格式
        // 例如 {start:3}:{end:4} 表示保留前3位和后4位
        if (expression.matches("\\{start:\\d+\\}:\\{end:\\d+\\}")) {
            try {
                int start = Integer.parseInt(expression.replaceAll("\\{start:(\\d+)\\}:\\{end:\\d+\\}", "$1"));
                int end = Integer.parseInt(expression.replaceAll("\\{start:\\d+\\}:\\{end:(\\d+)\\}", "$1"));
                if (value.length() <= start + end) {
                    return "***";
                }
                return value.substring(0, start) + "***" + value.substring(value.length() - end);
            } catch (Exception e) {
                return maskString(value);
            }
        }
        return maskString(value);
    }
}
