package com.contract.config;

import com.contract.entity.SysUser;
import com.contract.entity.SysRole;
import com.contract.repository.UserRepository;
import com.contract.repository.SysRoleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.IdentityService;
import org.flowable.engine.ProcessEngine;
import org.flowable.idm.api.Group;
import org.flowable.idm.api.User;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Flowable Identity 初始化配置
 * 在 DataInitializer 之后运行，确保用户和角色数据已准备好
 */
@Slf4j
@Component
@RequiredArgsConstructor
@Order(200) // 在 DataInitializer (Order=100) 之后执行
public class FlowableIdentityInitConfig implements CommandLineRunner {

    private final ProcessEngine processEngine;
    private final UserRepository userRepository;
    private final SysRoleRepository roleRepository;

    @Override
    public void run(String... args) {
        log.info("开始 Flowable Identity 同步...");

        IdentityService identityService = processEngine.getIdentityService();

        // 同步角色（幂等性：先检查是否存在）
        List<SysRole> roles = roleRepository.findAll();
        for (SysRole role : roles) {
            Group existing = identityService.createGroupQuery()
                    .groupId(role.getCode()).singleResult();
            if (existing == null) {
                Group group = identityService.newGroup(role.getCode());
                group.setName(role.getName());
                group.setType("assignment");
                identityService.saveGroup(group);
                log.info("同步角色: {}", role.getCode());
            }
        }

        // 同步用户（幂等性：先检查是否存在）
        List<SysUser> users = userRepository.findAll();
        for (SysUser user : users) {
            User existing = identityService.createUserQuery()
                    .userId(user.getUsername()).singleResult();
            if (existing == null) {
                User newUser = identityService.newUser(user.getUsername());
                newUser.setDisplayName(user.getRealName());
                newUser.setEmail(user.getEmail());
                // Flowable requires a password for users
                newUser.setPassword("FLOWABLE_DEFAULT_PASSWORD");
                identityService.saveUser(newUser);
                log.info("同步用户: {}", user.getUsername());
            }
        }

        // 关联用户-角色（单角色设计：每个用户只有一个 roleId）
        for (SysUser user : users) {
            if (user.getRoleId() != null) {
                // 根据 roleId 查找角色 code
                roleRepository.findById(user.getRoleId()).ifPresent(role -> {
                    // 检查是否已经是该角色成员
                    List<Group> memberGroups = identityService.createGroupQuery()
                            .groupMember(user.getUsername())
                            .list();
                    boolean isMember = memberGroups.stream()
                            .anyMatch(g -> g.getId().equals(role.getCode()));
                    if (!isMember) {
                        identityService.createMembership(user.getUsername(), role.getCode());
                        log.info("用户 {} 关联角色 {}", user.getUsername(), role.getCode());
                    }
                });
            }
        }

        log.info("Flowable Identity 初始化完成: 用户数={}, 角色数={}", users.size(), roles.size());
    }
}
