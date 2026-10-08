package com.platform.system.repository;

import com.platform.system.entity.SysFieldPermission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FieldPermissionRepository extends JpaRepository<SysFieldPermission, Long> {

    List<SysFieldPermission> findByRoleIdAndEntityName(Long roleId, String entityName);

    List<SysFieldPermission> findByRoleIdInAndEntityName(List<Long> roleIds, String entityName);

    List<SysFieldPermission> findByRoleIdAndEntityNameAndFieldName(Long roleId, String entityName, String fieldName);

    void deleteByRoleId(Long roleId);
}
