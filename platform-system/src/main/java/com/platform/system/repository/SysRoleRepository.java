package com.platform.system.repository;

import com.platform.system.entity.SysRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 角色数据访问层
 */
@Repository
public interface SysRoleRepository extends JpaRepository<SysRole, Long> {
    /**
     * 根据角色编码查询角色
     */
    Optional<SysRole> findByCode(String code);

    /**
     * 根据角色编码查询角色（排除指定ID）
     */
    Optional<SysRole> findByCodeAndIdNot(String code, Long id);

    /**
     * 检查角色编码是否存在
     */
    boolean existsByCode(String code);

    /**
     * 检查角色编码是否存在（排除指定ID）
     */
    boolean existsByCodeAndIdNot(String code, Long id);

    /**
     * 根据状态查询角色列表
     */
    List<SysRole> findByStatus(Integer status);
}
