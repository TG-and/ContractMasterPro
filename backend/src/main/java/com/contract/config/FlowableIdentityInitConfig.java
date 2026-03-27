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
import org.springframework.context.ApplicationListener;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class FlowableIdentityInitConfig implements ApplicationListener<ContextRefreshedEvent> {

    private final ProcessEngine processEngine;
    private final UserRepository userRepository;
    private final SysRoleRepository roleRepository;

    @Override
    public void onApplicationEvent(ContextRefreshedEvent event) {
        // 避免重复初始化（根上下文只初始化一次）
        if (event.getApplicationContext().getParent() != null) {
            return;
        }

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
                    }
                });
            }
        }

        log.info("Flowable Identity 初始化完成: 用户数={}, 角色数={}", users.size(), roles.size());
    }
}
