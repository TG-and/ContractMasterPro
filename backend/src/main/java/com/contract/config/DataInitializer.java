package com.contract.config;

import com.contract.entity.*;
import com.contract.repository.*;
import com.contract.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

/**
 * 数据初始化器 - 应用启动时创建默认数据
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final SysRoleRepository sysRoleRepository;
    private final SysMenuRepository sysMenuRepository;
    private final SysRoleMenuRepository sysRoleMenuRepository;
    private final ContractRepository contractRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // 初始化角色
        initRoles();

        // 初始化菜单
        initMenus();

        // 初始化用户
        initUsers();

        // 初始化合同数据
        initContracts();
    }

    private void initRoles() {
        if (sysRoleRepository.count() == 0) {
            // 管理员角色
            SysRole admin = new SysRole();
            admin.setName("管理员");
            admin.setCode("admin");
            admin.setDescription("系统管理员，拥有所有权限");
            admin.setStatus(1);
            sysRoleRepository.save(admin);

            // 法务角色
            SysRole legal = new SysRole();
            legal.setName("法务");
            legal.setCode("legal");
            legal.setDescription("法务人员，负责合同审核");
            legal.setStatus(1);
            sysRoleRepository.save(legal);

            // 业务角色
            SysRole business = new SysRole();
            business.setName("业务");
            business.setCode("business");
            business.setDescription("业务人员，可以创建和查看合同");
            business.setStatus(1);
            sysRoleRepository.save(business);

            log.info("默认角色已创建: admin, legal, business");
        }
    }

    private void initMenus() {
        if (sysMenuRepository.count() == 0) {
            // 工作台
            SysMenu dashboard = new SysMenu();
            dashboard.setName("工作台");
            dashboard.setPath("/dashboard");
            dashboard.setIcon("grid");
            dashboard.setType("page");
            dashboard.setSort(1);
            dashboard.setParentId(0L);
            sysMenuRepository.save(dashboard);

            // 合同库
            SysMenu contracts = new SysMenu();
            contracts.setName("合同库");
            contracts.setPath("/contracts");
            contracts.setIcon("file-text");
            contracts.setType("page");
            contracts.setSort(2);
            contracts.setParentId(0L);
            sysMenuRepository.save(contracts);

            // 合同管理按钮
            SysMenu contractBtn = new SysMenu();
            contractBtn.setName("新增合同");
            contractBtn.setPath("/contracts/create");
            contractBtn.setType("button");
            contractBtn.setPermission("contract:add");
            contractBtn.setParentId(contracts.getId());
            contractBtn.setSort(1);
            sysMenuRepository.save(contractBtn);

            // 合同模板
            SysMenu templates = new SysMenu();
            templates.setName("合同模板");
            templates.setPath("/templates");
            templates.setIcon("copy");
            templates.setType("page");
            templates.setSort(3);
            templates.setParentId(0L);
            sysMenuRepository.save(templates);

            // 审批中心
            SysMenu approval = new SysMenu();
            approval.setName("审批中心");
            approval.setPath("/approval");
            approval.setIcon("check-circle");
            approval.setType("page");
            approval.setSort(4);
            approval.setParentId(0L);
            sysMenuRepository.save(approval);

            // AI助手
            SysMenu ai = new SysMenu();
            ai.setName("AI助手");
            ai.setPath("/ai");
            ai.setIcon("cpu");
            ai.setType("page");
            ai.setSort(5);
            ai.setParentId(0L);
            sysMenuRepository.save(ai);

            // 统计报表
            SysMenu reports = new SysMenu();
            reports.setName("统计报表");
            reports.setPath("/reports");
            reports.setIcon("bar-chart");
            reports.setType("page");
            reports.setSort(6);
            reports.setParentId(0L);
            sysMenuRepository.save(reports);

            // 系统管理
            SysMenu system = new SysMenu();
            system.setName("系统管理");
            system.setPath("/system");
            system.setIcon("settings");
            system.setType("page");
            system.setSort(7);
            system.setParentId(0L);
            sysMenuRepository.save(system);

            // 系统管理子菜单
            SysMenu users = new SysMenu();
            users.setName("用户管理");
            users.setPath("/system/users");
            users.setType("page");
            users.setPermission("system:user");
            users.setParentId(system.getId());
            users.setSort(1);
            sysMenuRepository.save(users);

            SysMenu roles = new SysMenu();
            roles.setName("角色管理");
            roles.setPath("/system/roles");
            roles.setType("page");
            roles.setPermission("system:role");
            roles.setParentId(system.getId());
            roles.setSort(2);
            sysMenuRepository.save(roles);

            SysMenu menus = new SysMenu();
            menus.setName("菜单管理");
            menus.setPath("/system/menus");
            menus.setType("page");
            menus.setPermission("system:menu");
            menus.setParentId(system.getId());
            menus.setSort(3);
            sysMenuRepository.save(menus);

            log.info("默认菜单已创建");
        }
    }

    private void initUsers() {
        if (userRepository.count() == 0) {
            // 创建管理员账号
            SysUser admin = new SysUser();
            admin.setUsername("admin");
            admin.setPasswordHash(passwordEncoder.encode("admin123"));
            admin.setRealName("系统管理员");
            admin.setEmail("admin@company.com");
            admin.setMobile("13800138000");
            admin.setStatus(1);
            userRepository.save(admin);

            // 查找管理员角色
            sysRoleRepository.findByCode("admin").ifPresent(role -> {
                SysRoleMenu rm = new SysRoleMenu();
                rm.setRoleId(role.getId());
                rm.setMenuId(1L); // 工作台
                rm.setPermissions("[\"view\"]");
                sysRoleMenuRepository.save(rm);
            });

            log.info("默认管理员账号已创建: admin / admin123");
        }
    }

    private void initContracts() {
        if (contractRepository.count() == 0) {
            // 采购合同
            Contract c1 = new Contract();
            c1.setContractNo("CTR-20260227001");
            c1.setTitle("办公设备采购合同");
            c1.setType("采购合同");
            c1.setStatus("approved");
            c1.setPartyA("ABC科技有限公司");
            c1.setPartyB("XYZ办公设备供应商");
            c1.setAmount(new BigDecimal("158000.00"));
            c1.setCurrency("CNY");
            c1.setStartDate(LocalDate.of(2026, 1, 1));
            c1.setEndDate(LocalDate.of(2026, 12, 31));
            c1.setCreatedBy(1L);
            contractRepository.save(c1);

            // 服务合同
            Contract c2 = new Contract();
            c2.setContractNo("CTR-20260227002");
            c2.setTitle("软件开发服务合同");
            c2.setType("服务合同");
            c2.setStatus("pending");
            c2.setPartyA("ABC科技有限公司");
            c2.setPartyB("DEF软件开发公司");
            c2.setAmount(new BigDecimal("500000.00"));
            c2.setCurrency("CNY");
            c2.setStartDate(LocalDate.of(2026, 2, 1));
            c2.setEndDate(LocalDate.of(2026, 12, 31));
            c2.setCreatedBy(1L);
            contractRepository.save(c2);

            // 租赁合同
            Contract c3 = new Contract();
            c3.setContractNo("CTR-20260227003");
            c3.setTitle("办公楼租赁合同");
            c3.setType("租赁合同");
            c3.setStatus("draft");
            c3.setPartyA("ABC科技有限公司");
            c3.setPartyB("房地产管理公司");
            c3.setAmount(new BigDecimal("1200000.00"));
            c3.setCurrency("CNY");
            c3.setStartDate(LocalDate.of(2026, 3, 1));
            c3.setEndDate(LocalDate.of(2028, 2, 28));
            c3.setCreatedBy(1L);
            contractRepository.save(c3);

            // 劳动合同
            Contract c4 = new Contract();
            c4.setContractNo("CTR-20260227004");
            c4.setTitle("员工劳动合同");
            c4.setType("劳动合同");
            c4.setStatus("approved");
            c4.setPartyA("ABC科技有限公司");
            c4.setPartyB("张三");
            c4.setAmount(new BigDecimal("120000.00"));
            c4.setCurrency("CNY");
            c4.setStartDate(LocalDate.of(2026, 1, 1));
            c4.setEndDate(LocalDate.of(2027, 12, 31));
            c4.setCreatedBy(1L);
            contractRepository.save(c4);

            // 另一个服务合同
            Contract c5 = new Contract();
            c5.setContractNo("CTR-20260227005");
            c5.setTitle("云服务采购合同");
            c5.setType("服务合同");
            c5.setStatus("reviewing");
            c5.setPartyA("ABC科技有限公司");
            c5.setPartyB("阿里云服务商");
            c5.setAmount(new BigDecimal("360000.00"));
            c5.setCurrency("CNY");
            c5.setStartDate(LocalDate.of(2026, 4, 1));
            c5.setEndDate(LocalDate.of(2027, 3, 31));
            c5.setCreatedBy(1L);
            contractRepository.save(c5);

            log.info("默认合同数据已创建: 5个合同");
        }
    }
}
