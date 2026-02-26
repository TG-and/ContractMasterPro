package com.contract.config;

import com.contract.entity.SysUser;
import com.contract.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * 数据初始化器 - 应用启动时创建默认数据
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // 检查是否已存在管理员账号
        if (userRepository.count() == 0) {
            // 创建默认管理员账号
            SysUser admin = new SysUser();
            admin.setUsername("admin");
            admin.setPasswordHash(passwordEncoder.encode("admin123"));
            admin.setRealName("系统管理员");
            admin.setEmail("admin@company.com");
            admin.setMobile("13800138000");
            admin.setStatus(1);

            userRepository.save(admin);

            log.info("默认管理员账号已创建: admin / admin123");
        }
    }
}
