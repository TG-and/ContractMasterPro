package com.platform.security.aspect;

import com.platform.common.annotation.FieldPermission;
import com.platform.system.entity.SysFieldPermission;
import com.platform.system.entity.SysUser;
import com.platform.security.interceptor.DataScopeInterceptor;
import com.platform.system.service.FieldPermissionService;
import com.platform.system.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.stereotype.Component;

import java.lang.reflect.Field;
import java.util.List;
import java.util.Map;

/**
 * 字段权限切面
 * 在返回数据前对敏感字段进行脱敏或过滤
 */
@Slf4j
@Aspect
@Component
@RequiredArgsConstructor
public class FieldPermissionAspect {

    private final FieldPermissionService fieldPermissionService;
    private final UserService userService;

    @Around("@annotation(fieldPermission)")
    public Object around(ProceedingJoinPoint joinPoint, FieldPermission fieldPermission) throws Throwable {
        // 获取当前用户
        Map<String, Object> dataScope = DataScopeInterceptor.getCurrentDataScope();
        if (dataScope == null) {
            // 未登录或无数据权限上下文，直接放行
            return joinPoint.proceed();
        }

        Long userId = (Long) dataScope.get("userId");
        if (userId == null) {
            return joinPoint.proceed();
        }

        // 获取用户角色
        SysUser user = userService.getUserById(userId).orElse(null);
        if (user == null) {
            return joinPoint.proceed();
        }

        List<Long> roleIds = user.getRoleIds();
        if (roleIds == null || roleIds.isEmpty()) {
            if (user.getRoleId() != null) {
                roleIds = List.of(user.getRoleId());
            } else {
                return joinPoint.proceed();
            }
        }

        String entityName = fieldPermission.entity().getSimpleName();
        String mode = fieldPermission.mode();

        // 获取字段权限
        Map<String, SysFieldPermission> fieldPerms = fieldPermissionService.getFieldPermissionsForRoles(roleIds, entityName);
        if (fieldPerms.isEmpty()) {
            return joinPoint.proceed();
        }

        // 执行方法
        Object result = joinPoint.proceed();

        // 处理返回结果
        return processResult(result, fieldPerms, mode);
    }

    private Object processResult(Object result, Map<String, SysFieldPermission> fieldPerms, String mode) {
        if (result == null) {
            return null;
        }

        // 处理单个对象
        if (!isCollectionOrArray(result)) {
            return maskObject(result, fieldPerms, mode);
        }

        // 处理集合
        try {
            java.util.Collection<?> collection = toCollection(result);
            if (collection != null) {
                java.util.List<Object> maskedList = new java.util.ArrayList<>();
                for (Object item : collection) {
                    if (item != null) {
                        maskedList.add(maskObject(item, fieldPerms, mode));
                    }
                }
                return maskedList;
            }
        } catch (Exception e) {
            log.warn("Failed to process collection result", e);
        }

        return result;
    }

    private Object maskObject(Object obj, Map<String, SysFieldPermission> fieldPerms, String mode) {
        if (obj == null) {
            return null;
        }

        Class<?> clazz = obj.getClass();

        // 如果是Map，处理Map的value
        if (obj instanceof java.util.Map) {
            @SuppressWarnings("unchecked")
            java.util.Map<String, Object> map = (java.util.Map<String, Object>) obj;
            java.util.Map<String, Object> maskedMap = new java.util.LinkedHashMap<>(map);
            for (Map.Entry<String, SysFieldPermission> entry : fieldPerms.entrySet()) {
                String fieldName = entry.getKey();
                SysFieldPermission perm = entry.getValue();
                if (maskedMap.containsKey(fieldName)) {
                    if ("read".equals(mode) || "both".equals(mode)) {
                        if (!Boolean.TRUE.equals(perm.getReadable())) {
                            maskedMap.put(fieldName, null);
                        } else if (perm.getMaskType() != null && !"none".equals(perm.getMaskType())) {
                            maskedMap.put(fieldName, fieldPermissionService.maskFieldValue(
                                    maskedMap.get(fieldName), perm.getMaskType(), perm.getMaskExpression()));
                        }
                    }
                    if ("write".equals(mode) || "both".equals(mode)) {
                        if (!Boolean.TRUE.equals(perm.getWritable())) {
                            // 写时过滤：设置为null或默认值
                            maskedMap.put(fieldName, null);
                        }
                    }
                }
            }
            return maskedMap;
        }

        // 否则反射处理对象的字段
        for (Map.Entry<String, SysFieldPermission> entry : fieldPerms.entrySet()) {
            String fieldName = entry.getKey();
            SysFieldPermission perm = entry.getValue();

            try {
                Field field = findField(clazz, fieldName);
                if (field != null) {
                    field.setAccessible(true);
                    Object value = field.get(obj);

                    if ("read".equals(mode) || "both".equals(mode)) {
                        if (!Boolean.TRUE.equals(perm.getReadable())) {
                            field.set(obj, null);
                        } else if (value != null && perm.getMaskType() != null && !"none".equals(perm.getMaskType())) {
                            Object maskedValue = fieldPermissionService.maskFieldValue(
                                    value, perm.getMaskType(), perm.getMaskExpression());
                            field.set(obj, maskedValue);
                        }
                    }
                }
            } catch (Exception e) {
                log.debug("Failed to mask field {}: {}", fieldName, e.getMessage());
            }
        }

        return obj;
    }

    private Field findField(Class<?> clazz, String fieldName) {
        Class<?> current = clazz;
        while (current != null && current != Object.class) {
            try {
                return current.getDeclaredField(fieldName);
            } catch (NoSuchFieldException e) {
                current = current.getSuperclass();
            }
        }
        return null;
    }

    private boolean isCollectionOrArray(Object obj) {
        return obj instanceof java.util.Collection || obj instanceof java.util.Map ||
               obj.getClass().isArray();
    }

    private java.util.Collection<?> toCollection(Object obj) {
        if (obj instanceof java.util.Collection) {
            return (java.util.Collection<?>) obj;
        }
        if (obj instanceof java.util.Map) {
            return ((java.util.Map<?, ?>) obj).values();
        }
        if (obj.getClass().isArray()) {
            return java.util.Arrays.asList((Object[]) obj);
        }
        return null;
    }
}
