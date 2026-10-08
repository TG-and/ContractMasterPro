package com.platform.system.repository;

import com.platform.system.entity.SysUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 用户数据访问层
 */
@Repository
public interface UserRepository extends JpaRepository<SysUser, Long> {
    /**
     * 根据用户名查询用户
     */
    Optional<SysUser> findByUsername(String username);

    /**
     * 统计启用用户数量
     */
    long countByStatus(Integer status);

    /**
     * 根据部门ID查询用户列表
     */
    List<SysUser> findByDeptId(Long deptId);

    /**
     * 根据角色ID查询用户列表
     */
    List<SysUser> findByRoleId(Long roleId);

    /**
     * 根据用户名模糊查询
     */
    List<SysUser> findByUsernameContaining(String username);

    /**
     * 根据姓名模糊查询
     */
    List<SysUser> findByRealNameContaining(String realName);

    /**
     * 检查用户名是否存在
     */
    boolean existsByUsername(String username);

    /**
     * 检查用户名是否存在（排除指定ID）
     */
    boolean existsByUsernameAndIdNot(String username, Long id);

    /**
     * 检查邮箱是否存在
     */
    boolean existsByEmail(String email);

    /**
     * 检查邮箱是否存在（排除指定ID）
     */
    boolean existsByEmailAndIdNot(String email, Long id);

    /**
     * 根据状态查询用户列表
     */
    List<SysUser> findByStatus(Integer status);

    /**
     * 根据部门ID列表查询用户列表
     */
    List<SysUser> findByDeptIdIn(List<Long> deptIds);
}
