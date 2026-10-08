package com.platform.system.controller;

import com.platform.system.entity.SysUser;
import com.platform.system.repository.SysRoleRepository;
import com.platform.system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 用户管理控制器 - 提供法务成员列表等接口
 */
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final SysRoleRepository roleRepository;

    /**
     * 获取法务部成员列表（legal和legal_director角色）
     */
    @GetMapping("/legal-members")
    public ResponseEntity<Map<String, Object>> getLegalMembers() {
        // 查找legal和legal_director角色
        var legalRole = roleRepository.findByCode("legal").orElse(null);
        var directorRole = roleRepository.findByCode("legal_director").orElse(null);

        List<SysUser> legalMembers = userRepository.findByStatus(1).stream()
                .filter(u -> {
                    if (legalRole != null && u.getRoleId() != null && u.getRoleId().equals(legalRole.getId())) {
                        return true;
                    }
                    if (directorRole != null && u.getRoleId() != null && u.getRoleId().equals(directorRole.getId())) {
                        return true;
                    }
                    return false;
                })
                .collect(Collectors.toList());

        List<Map<String, Object>> members = legalMembers.stream()
                .map(u -> Map.<String, Object>of(
                        "id", u.getId(),
                        "username", u.getUsername(),
                        "realName", u.getRealName() != null ? u.getRealName() : u.getUsername(),
                        "role", u.getRoleId() != null && directorRole != null && u.getRoleId().equals(directorRole.getId()) ? "legal_director" : "legal"
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(Map.of("data", members));
    }
}
