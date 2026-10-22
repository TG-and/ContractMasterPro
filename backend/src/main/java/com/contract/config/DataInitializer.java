package com.contract.config;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import com.platform.system.entity.SysConfig;
import com.platform.system.entity.SysDept;
import com.platform.system.entity.SysDictData;
import com.platform.system.entity.SysDictType;
import com.platform.system.entity.SysCurrency;
import com.platform.system.entity.SysMenu;
import com.platform.system.entity.SysRole;
import com.platform.system.entity.SysRoleMenu;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.SysDeptRepository;
import com.platform.system.repository.SysConfigRepository;
import com.platform.system.repository.SysDictDataRepository;
import com.platform.system.repository.SysDictTypeRepository;
import com.platform.system.repository.SysCurrencyRepository;
import com.platform.system.repository.SysMenuRepository;
import com.platform.system.repository.SysRoleMenuRepository;
import com.platform.system.repository.SysRoleRepository;
import com.platform.system.repository.UserRepository;
import com.platform.workflow.entity.BusinessFlow;
import com.platform.workflow.repository.BusinessFlowRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * 数据初始化器 - 应用启动时创建默认数据
 */
@Component
@RequiredArgsConstructor
@Slf4j
@Order(100) // 先执行数据初始化
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final SysRoleRepository sysRoleRepository;
    private final SysDeptRepository sysDeptRepository;
    private final SysMenuRepository sysMenuRepository;
    private final SysRoleMenuRepository sysRoleMenuRepository;
    private final ContractRepository contractRepository;
    private final SysDictTypeRepository dictTypeRepository;
    private final SysDictDataRepository dictDataRepository;
    private final BusinessFlowRepository businessFlowRepository;
    private final SysCurrencyRepository sysCurrencyRepository;
    private final SysConfigRepository sysConfigRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // 初始化角色
        initRoles();

        // 初始化币种主数据
        initCurrencies();

        // 初始化菜单
        initMenus();

        // 初始化用户
        initUsers();

        // 初始化部门（依赖用户，用于动态审批人的「部门负责人」链路）
        initDepartments();

        // 初始化角色菜单权限
        initRoleMenus();

        // 初始化「快速预览体验」只读演示账号（幂等，兼容已存在的文件库）
        initDemoUser();

        // 初始化合同数据
        initContracts();

        // 初始化字典数据
        initDictTypes();

        // 初始化平台级系统参数（幂等，内置参数供设置中心演示/校验）
        initPlatformSettings();

        // 初始化业务流程配置（businessKey -> processDefinitionKey）
        initBusinessFlows();

        log.info("数据初始化完成");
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

            // 财务角色
            SysRole finance = new SysRole();
            finance.setName("财务");
            finance.setCode("finance");
            finance.setDescription("财务人员，负责合同金额审核");
            finance.setStatus(1);
            sysRoleRepository.save(finance);

            log.info("默认角色已创建: admin, legal, business, finance");
        }
    }

    /**
     * 初始化币种主数据（幂等，兼容已存在的文件库）。
     */
    private void initCurrencies() {
        if (sysCurrencyRepository.count() > 0) {
            return;
        }
        saveCurrency("CNY", "人民币", "¥", 2, 1);
        saveCurrency("USD", "美元", "$", 2, 2);
        saveCurrency("EUR", "欧元", "€", 2, 3);
        saveCurrency("GBP", "英镑", "£", 2, 4);
        saveCurrency("JPY", "日元", "¥", 0, 5);
        saveCurrency("HKD", "港币", "HK$", 2, 6);
        saveCurrency("SGD", "新加坡元", "S$", 2, 7);
        saveCurrency("AUD", "澳元", "A$", 2, 8);
        log.info("默认币种已创建: CNY, USD, EUR, GBP, JPY, HKD, SGD, AUD");
    }

    private void saveCurrency(String code, String name, String symbol, int decimals, int sortOrder) {
        SysCurrency currency = new SysCurrency();
        currency.setCode(code);
        currency.setName(name);
        currency.setSymbol(symbol);
        currency.setDecimals(decimals);
        currency.setEnabled(true);
        currency.setSortOrder(sortOrder);
        sysCurrencyRepository.save(currency);
    }

    private void initMenus() {
        if (sysMenuRepository.count() == 0) {
            // 1. 工作台
            SysMenu dashboard = new SysMenu();
            dashboard.setName("工作台");
            dashboard.setPath("/dashboard");
            dashboard.setIcon("DashboardOutlined");
            dashboard.setType("page");
            dashboard.setSort(1);
            dashboard.setParentId(0L);
            dashboard.setPermission("dashboard:view");
            sysMenuRepository.save(dashboard);

            // 2. 合同库
            SysMenu contracts = new SysMenu();
            contracts.setName("合同库");
            contracts.setPath("/contracts");
            contracts.setIcon("FileTextOutlined");
            contracts.setType("page");
            contracts.setSort(2);
            contracts.setParentId(0L);
            contracts.setPermission("contract:view");
            sysMenuRepository.save(contracts);

            // 2.1 合同库子按钮
            addButtonMenus(contracts.getId(), "contract");

            // 3. 合同模板
            SysMenu templates = new SysMenu();
            templates.setName("合同模板");
            templates.setPath("/templates");
            templates.setIcon("CopyOutlined");
            templates.setType("page");
            templates.setSort(3);
            templates.setParentId(0L);
            templates.setPermission("template:view");
            sysMenuRepository.save(templates);

            // 3.1 合同模板子按钮
            addButtonMenus(templates.getId(), "template");

            // 4. 审批中心
            SysMenu approval = new SysMenu();
            approval.setName("审批中心");
            approval.setPath("/approval");
            approval.setIcon("CheckCircleOutlined");
            approval.setType("page");
            approval.setSort(4);
            approval.setParentId(0L);
            approval.setPermission("approval:view");
            sysMenuRepository.save(approval);

            // 4.1 待办任务
            SysMenu approvalTodo = new SysMenu();
            approvalTodo.setName("待办任务");
            approvalTodo.setPath("/approval/todo");
            approvalTodo.setIcon("ClockCircleOutlined");
            approvalTodo.setType("page");
            approvalTodo.setPermission("approval:todo");
            approvalTodo.setParentId(approval.getId());
            approvalTodo.setSort(1);
            sysMenuRepository.save(approvalTodo);

            // 4.2 已办任务
            SysMenu approvalDone = new SysMenu();
            approvalDone.setName("已办任务");
            approvalDone.setPath("/approval/done");
            approvalDone.setIcon("CheckOutlined");
            approvalDone.setType("page");
            approvalDone.setPermission("approval:done");
            approvalDone.setParentId(approval.getId());
            approvalDone.setSort(2);
            sysMenuRepository.save(approvalDone);

            // 4.3 我的申请
            SysMenu approvalTasks = new SysMenu();
            approvalTasks.setName("我的申请");
            approvalTasks.setPath("/approval/tasks");
            approvalTasks.setIcon("FileSearchOutlined");
            approvalTasks.setType("page");
            approvalTasks.setPermission("approval:tasks");
            approvalTasks.setParentId(approval.getId());
            approvalTasks.setSort(3);
            sysMenuRepository.save(approvalTasks);

            // 4.4 审批中心子按钮
            addButtonMenus(approval.getId(), "approval");

            // 5. AI助手
            SysMenu ai = new SysMenu();
            ai.setName("AI助手");
            ai.setPath("/ai");
            ai.setIcon("RobotOutlined");
            ai.setType("page");
            ai.setSort(5);
            ai.setParentId(0L);
            ai.setPermission("ai:view");
            sysMenuRepository.save(ai);

            // 5.1 智能审核
            SysMenu aiReview = new SysMenu();
            aiReview.setName("智能审核");
            aiReview.setPath("/ai/review");
            aiReview.setIcon("ScanOutlined");
            aiReview.setType("page");
            aiReview.setPermission("ai:review");
            aiReview.setParentId(ai.getId());
            aiReview.setSort(1);
            sysMenuRepository.save(aiReview);

            // 5.2 审核历史
            SysMenu aiHistory = new SysMenu();
            aiHistory.setName("审核历史");
            aiHistory.setPath("/ai/history");
            aiHistory.setIcon("HistoryOutlined");
            aiHistory.setType("page");
            aiHistory.setPermission("ai:history");
            aiHistory.setParentId(ai.getId());
            aiHistory.setSort(2);
            sysMenuRepository.save(aiHistory);

            // 6. 统计报表
            SysMenu reports = new SysMenu();
            reports.setName("统计报表");
            reports.setPath("/reports");
            reports.setIcon("BarChartOutlined");
            reports.setType("page");
            reports.setSort(6);
            reports.setParentId(0L);
            reports.setPermission("report:view");
            sysMenuRepository.save(reports);

            // 7. 流程管理
            SysMenu workflow = new SysMenu();
            workflow.setName("流程管理");
            workflow.setPath("/workflow");
            workflow.setIcon("FlowChartOutlined");
            workflow.setType("page");
            workflow.setSort(7);
            workflow.setParentId(0L);
            workflow.setPermission("workflow:view");
            sysMenuRepository.save(workflow);

            // 7.1 流程设计
            SysMenu workflowDesigner = new SysMenu();
            workflowDesigner.setName("流程设计");
            workflowDesigner.setPath("/workflow/designer");
            workflowDesigner.setIcon("EditOutlined");
            workflowDesigner.setType("page");
            workflowDesigner.setPermission("workflow:designer");
            workflowDesigner.setParentId(workflow.getId());
            workflowDesigner.setSort(1);
            sysMenuRepository.save(workflowDesigner);

            // 7.2 业务流程
            SysMenu businessFlow = new SysMenu();
            businessFlow.setName("业务流程");
            businessFlow.setPath("/workflow/business-flow");
            businessFlow.setIcon("ApartmentOutlined");
            businessFlow.setType("page");
            businessFlow.setPermission("workflow:business");
            businessFlow.setParentId(workflow.getId());
            businessFlow.setSort(2);
            sysMenuRepository.save(businessFlow);

            // 8. 系统管理
            SysMenu system = new SysMenu();
            system.setName("系统管理");
            system.setPath("/system");
            system.setIcon("SettingOutlined");
            system.setType("page");
            system.setSort(8);
            system.setParentId(0L);
            system.setPermission("system:view");
            sysMenuRepository.save(system);

            // 8.1 用户管理
            SysMenu users = new SysMenu();
            users.setName("用户管理");
            users.setPath("/system/users");
            users.setIcon("UserOutlined");
            users.setType("page");
            users.setPermission("system:user");
            users.setParentId(system.getId());
            users.setSort(1);
            sysMenuRepository.save(users);

            // 8.2 角色管理
            SysMenu roles = new SysMenu();
            roles.setName("角色管理");
            roles.setPath("/system/roles");
            roles.setIcon("TeamOutlined");
            roles.setType("page");
            roles.setPermission("system:role");
            roles.setParentId(system.getId());
            roles.setSort(2);
            sysMenuRepository.save(roles);

            // 8.3 部门管理
            SysMenu departments = new SysMenu();
            departments.setName("部门管理");
            departments.setPath("/system/departments");
            departments.setIcon("ApartmentOutlined");
            departments.setType("page");
            departments.setPermission("system:department");
            departments.setParentId(system.getId());
            departments.setSort(3);
            sysMenuRepository.save(departments);

            // 8.4 菜单管理
            SysMenu menus = new SysMenu();
            menus.setName("菜单管理");
            menus.setPath("/system/menus");
            menus.setIcon("MenuOutlined");
            menus.setType("page");
            menus.setPermission("system:menu");
            menus.setParentId(system.getId());
            menus.setSort(4);
            sysMenuRepository.save(menus);

            // 8.5 权限管理
            SysMenu permissions = new SysMenu();
            permissions.setName("权限管理");
            permissions.setPath("/system/permissions");
            permissions.setIcon("LockOutlined");
            permissions.setType("page");
            permissions.setPermission("system:permission");
            permissions.setParentId(system.getId());
            permissions.setSort(5);
            sysMenuRepository.save(permissions);

            // 8.6 岗位管理
            SysMenu posts = new SysMenu();
            posts.setName("岗位管理");
            posts.setPath("/system/posts");
            posts.setIcon("IdcardOutlined");
            posts.setType("page");
            posts.setPermission("system:post");
            posts.setParentId(system.getId());
            posts.setSort(6);
            sysMenuRepository.save(posts);

            // 8.7 日志管理
            SysMenu logs = new SysMenu();
            logs.setName("日志管理");
            logs.setPath("/system/logs");
            logs.setIcon("FileSearchOutlined");
            logs.setType("page");
            logs.setPermission("system:log");
            logs.setParentId(system.getId());
            logs.setSort(7);
            sysMenuRepository.save(logs);

            // 8.8 系统设置
            SysMenu config = new SysMenu();
            config.setName("系统设置");
            config.setPath("/system/config");
            config.setIcon("ToolOutlined");
            config.setType("page");
            config.setPermission("system:config");
            config.setParentId(system.getId());
            config.setSort(8);
            sysMenuRepository.save(config);

            // 8.9 系统管理按钮权限（权限码与 @RequiresPermissions 保持一致：资源:操作）
            addSystemButtonMenus(users.getId(), "system:user", "create", "update", "delete", "resetPassword");
            addSystemButtonMenus(roles.getId(), "system:role", "create", "update", "delete");
            addSystemButtonMenus(departments.getId(), "system:dept", "create", "update", "delete");
            addSystemButtonMenus(menus.getId(), "system:menu", "create", "update", "delete");
            addSystemButtonMenus(config.getId(), "system:config", "create", "update", "delete");
            addSystemButtonMenus(logs.getId(), "system:log", "delete");

            // 9. 平台管理
            SysMenu platform = new SysMenu();
            platform.setName("平台管理");
            platform.setPath("/platform");
            platform.setIcon("AppstoreOutlined");
            platform.setType("page");
            platform.setSort(9);
            platform.setParentId(0L);
            platform.setPermission("platform:view");
            sysMenuRepository.save(platform);

            // 9.1 数据字典
            SysMenu dict = new SysMenu();
            dict.setName("数据字典");
            dict.setPath("/platform/dict");
            dict.setIcon("BookOutlined");
            dict.setType("page");
            dict.setPermission("platform:dict");
            dict.setParentId(platform.getId());
            dict.setSort(1);
            sysMenuRepository.save(dict);

            // 9.2 表单设计器
            SysMenu formDesigner = new SysMenu();
            formDesigner.setName("表单设计器");
            formDesigner.setPath("/platform/form-designer");
            formDesigner.setIcon("FormOutlined");
            formDesigner.setType("page");
            formDesigner.setPermission("platform:form");
            formDesigner.setParentId(platform.getId());
            formDesigner.setSort(2);
            sysMenuRepository.save(formDesigner);

            // 9.3 审批矩阵（可配置审批链）
            SysMenu approvalMatrix = new SysMenu();
            approvalMatrix.setName("审批矩阵");
            approvalMatrix.setPath("/platform/approval-matrix");
            approvalMatrix.setIcon("Grid");
            approvalMatrix.setType("page");
            approvalMatrix.setPermission("platform:matrix");
            approvalMatrix.setParentId(platform.getId());
            approvalMatrix.setSort(3);
            sysMenuRepository.save(approvalMatrix);

            log.info("默认菜单已创建");
        }

        // 增量补齐：数据库已存在时，为后续新增的菜单补种。
        // 原实现整段被 count()==0 守卫包住，导致后来新增的菜单在既有库上永远不会出现
        // （症状：功能代码已上线，但侧边栏看不到入口）。
        ensureMenu("/platform/approval-matrix", "审批矩阵", "Grid", "page", "platform:matrix", "/platform", 3);

        // 统一设置中心（系统参数 / 数据字典 / 通知模板）
        ensureMenu("/platform/settings", "设置中心", "Setting", "page", "platform:settings", "/platform", 0);
        ensureMenu("/platform/settings/config/create", "新增参数", null, "button",
                "platform:settings:config:create", "/platform/settings", 1);
        ensureMenu("/platform/settings/config/update", "编辑参数", null, "button",
                "platform:settings:config:update", "/platform/settings", 2);
        ensureMenu("/platform/settings/config/delete", "删除参数", null, "button",
                "platform:settings:config:delete", "/platform/settings", 3);
        ensureMenu("/platform/settings/template/create", "新增通知模板", null, "button",
                "platform:settings:template:create", "/platform/settings", 4);
        ensureMenu("/platform/settings/template/update", "编辑通知模板", null, "button",
                "platform:settings:template:update", "/platform/settings", 5);
        ensureMenu("/platform/settings/template/delete", "删除通知模板", null, "button",
                "platform:settings:template:delete", "/platform/settings", 6);

        // 流程映射（业务类型 -> 已部署流程定义，UI 可配）
        ensureMenu("/platform/process-mapping", "流程映射", "Connection", "page", "platform:process", "/platform", 4);

        // 条款库（平台可复用条款资产：多语言 / 辖区标签 / 分类）
        ensureMenu("/platform/clauses", "条款库", "Files", "page", "platform:clause", "/platform", 5);
        ensureMenu("/platform/clauses/create", "新增条款", null, "button",
                "platform:clause:create", "/platform/clauses", 1);
        ensureMenu("/platform/clauses/update", "编辑条款", null, "button",
                "platform:clause:update", "/platform/clauses", 2);
        ensureMenu("/platform/clauses/delete", "删除条款", null, "button",
                "platform:clause:delete", "/platform/clauses", 3);
        ensureMenu("/platform/clauses/copy", "复制新版本", null, "button",
                "platform:clause:copy", "/platform/clauses", 4);
        ensureMenu("/platform/clauses/category/create", "新增分类", null, "button",
                "platform:clause:category:create", "/platform/clauses", 5);
        ensureMenu("/platform/clauses/category/update", "编辑分类", null, "button",
                "platform:clause:category:update", "/platform/clauses", 6);
        ensureMenu("/platform/clauses/category/delete", "删除分类", null, "button",
                "platform:clause:category:delete", "/platform/clauses", 7);

        // 模板管理（平台底座：主模板 + locale 变体，多语言模板治理）
        ensureMenu("/platform/templates", "模板管理", "Document", "page", "platform:template", "/platform", 6);
        ensureMenu("/platform/templates/create", "新增主模板", null, "button",
                "platform:template:create", "/platform/templates", 1);
        ensureMenu("/platform/templates/update", "编辑主模板", null, "button",
                "platform:template:update", "/platform/templates", 2);
        ensureMenu("/platform/templates/delete", "删除主模板", null, "button",
                "platform:template:delete", "/platform/templates", 3);
        ensureMenu("/platform/templates/variant/create", "新增变体", null, "button",
                "platform:template:variant:create", "/platform/templates", 4);
        ensureMenu("/platform/templates/variant/update", "编辑变体", null, "button",
                "platform:template:variant:update", "/platform/templates", 5);
        ensureMenu("/platform/templates/variant/status", "启用停用变体", null, "button",
                "platform:template:variant:status", "/platform/templates", 6);
        ensureMenu("/platform/templates/variant/delete", "删除变体", null, "button",
                "platform:template:variant:delete", "/platform/templates", 7);
        ensureMenu("/platform/templates/variant/rollback", "回滚变体", null, "button",
                "platform:template:variant:rollback", "/platform/templates", 8);

        // 合同业务：义务台账 / 续约管理按钮权限（挂在「合同库」菜单下，仅作权限来源，不新增页面）
        ensureMenu("/contracts/obligation/view", "查看义务", null, "button",
                "obligation:view", "/contracts", 20);
        ensureMenu("/contracts/obligation/create", "新增义务", null, "button",
                "obligation:create", "/contracts", 21);
        ensureMenu("/contracts/obligation/update", "编辑义务", null, "button",
                "obligation:update", "/contracts", 22);
        ensureMenu("/contracts/obligation/delete", "删除义务", null, "button",
                "obligation:delete", "/contracts", 23);
        ensureMenu("/contracts/renewal/view", "查看续约", null, "button",
                "renewal:view", "/contracts", 24);
        ensureMenu("/contracts/renewal/create", "新增续约", null, "button",
                "renewal:create", "/contracts", 25);
        ensureMenu("/contracts/renewal/update", "编辑续约", null, "button",
                "renewal:update", "/contracts", 26);
        ensureMenu("/contracts/renewal/delete", "删除续约", null, "button",
                "renewal:delete", "/contracts", 27);
    }

    /**
     * 幂等补种单个菜单：按 path 判重，父菜单按 path 解析。
     * 供 initMenus 在既有数据库上补齐后续新增的菜单。
     */
    private void ensureMenu(String path, String name, String icon, String type,
                            String permission, String parentPath, Integer sort) {
        List<SysMenu> all = sysMenuRepository.findAll();
        if (all.stream().anyMatch(m -> path.equals(m.getPath()))) {
            return; // 已存在，无需补种
        }
        Long parentId = 0L;
        if (parentPath != null) {
            SysMenu parent = all.stream()
                    .filter(m -> parentPath.equals(m.getPath()))
                    .findFirst().orElse(null);
            if (parent == null) {
                log.warn("补种菜单 {} 失败：未找到父菜单 {}", path, parentPath);
                return;
            }
            parentId = parent.getId();
        }
        SysMenu menu = new SysMenu();
        menu.setName(name);
        menu.setPath(path);
        menu.setIcon(icon);
        menu.setType(type);
        menu.setPermission(permission);
        menu.setParentId(parentId);
        menu.setSort(sort);
        sysMenuRepository.save(menu);
        log.info("已补种菜单: {} ({})", name, path);
    }

    /**
     * 添加按钮类菜单
     */
    private void addButtonMenus(Long parentId, String prefix) {
        // 新增按钮
        SysMenu addBtn = new SysMenu();
        addBtn.setName("新增");
        addBtn.setPath(parentId + "/add");
        addBtn.setType("button");
        addBtn.setPermission(prefix + ":add");
        addBtn.setParentId(parentId);
        addBtn.setSort(1);
        sysMenuRepository.save(addBtn);

        // 编辑按钮
        SysMenu editBtn = new SysMenu();
        editBtn.setName("编辑");
        editBtn.setPath(parentId + "/edit");
        editBtn.setType("button");
        editBtn.setPermission(prefix + ":edit");
        editBtn.setParentId(parentId);
        editBtn.setSort(2);
        sysMenuRepository.save(editBtn);

        // 删除按钮
        SysMenu deleteBtn = new SysMenu();
        deleteBtn.setName("删除");
        deleteBtn.setPath(parentId + "/delete");
        deleteBtn.setType("button");
        deleteBtn.setPermission(prefix + ":delete");
        deleteBtn.setParentId(parentId);
        deleteBtn.setSort(3);
        sysMenuRepository.save(deleteBtn);

        // 详情按钮
        SysMenu detailBtn = new SysMenu();
        detailBtn.setName("详情");
        detailBtn.setPath(parentId + "/detail");
        detailBtn.setType("button");
        detailBtn.setPermission(prefix + ":detail");
        detailBtn.setParentId(parentId);
        detailBtn.setSort(4);
        sysMenuRepository.save(detailBtn);

        // 导出按钮
        SysMenu exportBtn = new SysMenu();
        exportBtn.setName("导出");
        exportBtn.setPath(parentId + "/export");
        exportBtn.setType("button");
        exportBtn.setPermission(prefix + ":export");
        exportBtn.setParentId(parentId);
        exportBtn.setSort(5);
        sysMenuRepository.save(exportBtn);

        // 导入按钮
        SysMenu importBtn = new SysMenu();
        importBtn.setName("导入");
        importBtn.setPath(parentId + "/import");
        importBtn.setType("button");
        importBtn.setPermission(prefix + ":import");
        importBtn.setParentId(parentId);
        importBtn.setSort(6);
        sysMenuRepository.save(importBtn);
    }

    /**
     * 添加系统管理按钮菜单，权限码与 @RequiresPermissions 注解保持一致（资源:操作）
     */
    private void addSystemButtonMenus(Long parentId, String resource, String... actions) {
        int sort = 1;
        for (String action : actions) {
            SysMenu button = new SysMenu();
            button.setName(action);
            button.setPath(parentId + "/" + action);
            button.setType("button");
            button.setPermission(resource + ":" + action);
            button.setParentId(parentId);
            button.setSort(sort++);
            sysMenuRepository.save(button);
        }
    }

    private void initUsers() {
        if (userRepository.count() == 0) {
            // 获取角色ID
            Long adminRoleId = sysRoleRepository.findByCode("admin").map(SysRole::getId).orElse(1L);
            Long legalRoleId = sysRoleRepository.findByCode("legal").map(SysRole::getId).orElse(2L);
            Long businessRoleId = sysRoleRepository.findByCode("business").map(SysRole::getId).orElse(3L);
            Long financeRoleId = sysRoleRepository.findByCode("finance").map(SysRole::getId).orElse(4L);

            // 1. 创建管理员账号
            SysUser admin = new SysUser();
            admin.setUsername("admin");
            admin.setPasswordHash(passwordEncoder.encode("admin123"));
            admin.setRealName("系统管理员");
            admin.setEmail("admin@company.com");
            admin.setMobile("13800138000");
            admin.setStatus(1);
            admin.setRoleId(adminRoleId);
            admin.setAvatar("https://api.dicebear.com/7.x/avataaars/svg?seed=admin");
            userRepository.save(admin);

            // 2. 创建法务人员账号
            SysUser legal = new SysUser();
            legal.setUsername("legal");
            legal.setPasswordHash(passwordEncoder.encode("legal123"));
            legal.setRealName("法务专员");
            legal.setEmail("legal@company.com");
            legal.setMobile("13800138001");
            legal.setStatus(1);
            legal.setRoleId(legalRoleId);
            legal.setAvatar("https://api.dicebear.com/7.x/avataaars/svg?seed=legal");
            userRepository.save(legal);

            // 3. 创建业务人员账号
            SysUser business = new SysUser();
            business.setUsername("business");
            business.setPasswordHash(passwordEncoder.encode("business123"));
            business.setRealName("业务经理");
            business.setEmail("business@company.com");
            business.setMobile("13800138002");
            business.setStatus(1);
            business.setRoleId(businessRoleId);
            business.setAvatar("https://api.dicebear.com/7.x/avataaars/svg?seed=business");
            userRepository.save(business);

            // 4. 创建财务人员账号
            SysUser finance = new SysUser();
            finance.setUsername("finance");
            finance.setPasswordHash(passwordEncoder.encode("finance123"));
            finance.setRealName("财务专员");
            finance.setEmail("finance@company.com");
            finance.setMobile("13800138003");
            finance.setStatus(1);
            finance.setRoleId(financeRoleId);
            finance.setAvatar("https://api.dicebear.com/7.x/avataaars/svg?seed=finance");
            userRepository.save(finance);

            // 5. 创建普通员工账号（业务角色）
            SysUser employee = new SysUser();
            employee.setUsername("zhangsan");
            employee.setPasswordHash(passwordEncoder.encode("123456"));
            employee.setRealName("张三");
            employee.setEmail("zhangsan@company.com");
            employee.setMobile("13800138004");
            employee.setStatus(1);
            employee.setRoleId(businessRoleId);
            employee.setAvatar("https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan");
            userRepository.save(employee);

            // 6. 创建部门经理账号（业务角色）
            SysUser manager = new SysUser();
            manager.setUsername("manager");
            manager.setPasswordHash(passwordEncoder.encode("123456"));
            manager.setRealName("李经理");
            manager.setEmail("manager@company.com");
            manager.setMobile("13800138005");
            manager.setStatus(1);
            manager.setRoleId(businessRoleId);
            manager.setAvatar("https://api.dicebear.com/7.x/avataaars/svg?seed=manager");
            userRepository.save(manager);

            log.info("默认用户已创建: admin, legal, business, finance, zhangsan, manager");
        }
    }

    /**
     * 初始化部门树并回填用户部门。
     * <p>用于「部门负责人 → 上级部门负责人 → 兜底角色」动态审批人策略：
     * 研发部负责人=manager，总公司负责人=business；zhangsan 隶属研发部。</p>
     */
    private void initDepartments() {
        if (sysDeptRepository.count() > 0) {
            return;
        }

        Long adminId = userId("admin");
        Long legalId = userId("legal");
        Long businessId = userId("business");
        Long financeId = userId("finance");
        Long zhangsanId = userId("zhangsan");
        Long managerId = userId("manager");

        SysDept company = saveDept("总公司", 0L, 1, businessId);
        SysDept rd = saveDept("研发部", company.getId(), 1, managerId);
        SysDept legalDept = saveDept("法务部", company.getId(), 2, legalId);
        SysDept financeDept = saveDept("财务部", company.getId(), 3, financeId);

        assignDept(adminId, company.getId());
        assignDept(businessId, company.getId());
        assignDept(zhangsanId, rd.getId());
        assignDept(managerId, rd.getId());
        assignDept(legalId, legalDept.getId());
        assignDept(financeId, financeDept.getId());

        log.info("默认部门已创建: 总公司, 研发部, 法务部, 财务部");
    }

    private SysDept saveDept(String name, Long parentId, Integer sort, Long leaderUserId) {
        SysDept dept = new SysDept();
        dept.setName(name);
        dept.setParentId(parentId);
        dept.setSort(sort);
        dept.setStatus(1);
        dept.setLeaderUserId(leaderUserId);
        return sysDeptRepository.save(dept);
    }

    private void assignDept(Long userId, Long deptId) {
        if (userId == null || deptId == null) {
            return;
        }
        userRepository.findById(userId).ifPresent(user -> {
            user.setDeptId(deptId);
            userRepository.save(user);
        });
    }

    private Long userId(String username) {
        return userRepository.findByUsername(username).map(SysUser::getId).orElse(null);
    }

    private void initRoleMenus() {
        // 幂等自愈：不再用「整表为空」守卫，改为每次启动都执行。
        // 原实现用 count()==0 守卫，一旦绑定被部分删除（例如 e2e 的菜单/角色管理用例
        // 跑在持久化 H2 库上），角色还在、绑定已丢，初始化永远跳过 → 登录后菜单/权限全空。
        //  - 绑定被误删 → 自动补回
        //  - 后续新增菜单 → 管理员自动获得授权
        // 之所以能安全反复执行：本块内所有写入都已幂等（addRoleMenu 与管理员的绑定循环
        // 都会先做存在性检查），不会产生重复行。
        List<SysMenu> allMenus = sysMenuRepository.findAll();
        if (!allMenus.isEmpty()) {
            // 管理员角色拥有所有菜单权限
            SysRole adminRole = sysRoleRepository.findByCode("admin").orElse(null);
            if (adminRole != null) {
                for (SysMenu menu : allMenus) {
                    // 幂等：已存在的绑定不重复插入（自愈重跑时不会产生重复行）
                    if (sysRoleMenuRepository.findByRoleIdAndMenuId(adminRole.getId(), menu.getId()) != null) {
                        continue;
                    }
                    SysRoleMenu rm = new SysRoleMenu();
                    rm.setRoleId(adminRole.getId());
                    rm.setMenuId(menu.getId());
                    rm.setPermissions(permissionJson(menu));
                    sysRoleMenuRepository.save(rm);
                }
            }

            // 法务角色拥有审批、AI助手等权限
            SysRole legalRole = sysRoleRepository.findByCode("legal").orElse(null);
            if (legalRole != null) {
                // 合同库查看
                addRoleMenu(legalRole.getId(), allMenus, "合同库", "[\"view\", \"detail\", \"export\"]");
                // 审批中心
                addRoleMenu(legalRole.getId(), allMenus, "审批中心", "[\"view\", \"add\", \"edit\"]");
                // AI助手
                addRoleMenu(legalRole.getId(), allMenus, "AI助手", "[\"view\"]");
                // 统计报表
                addRoleMenu(legalRole.getId(), allMenus, "统计报表", "[\"view\", \"export\"]");
            }

            // 业务角色拥有合同库、模板等权限
            SysRole businessRole = sysRoleRepository.findByCode("business").orElse(null);
            if (businessRole != null) {
                // 工作台
                addRoleMenu(businessRole.getId(), allMenus, "工作台", "[\"view\"]");
                // 合同库
                addRoleMenu(businessRole.getId(), allMenus, "合同库", "[\"view\", \"add\", \"edit\", \"detail\", \"export\"]");
                // 合同模板
                addRoleMenu(businessRole.getId(), allMenus, "合同模板", "[\"view\", \"detail\"]");
                // 审批中心
                addRoleMenu(businessRole.getId(), allMenus, "审批中心", "[\"view\"]");
            }

            // 财务角色
            SysRole financeRole = sysRoleRepository.findByCode("finance").orElse(null);
            if (financeRole != null) {
                // 工作台
                addRoleMenu(financeRole.getId(), allMenus, "工作台", "[\"view\"]");
                // 合同库
                addRoleMenu(financeRole.getId(), allMenus, "合同库", "[\"view\", \"detail\", \"export\"]");
                // 审批中心
                addRoleMenu(financeRole.getId(), allMenus, "审批中心", "[\"view\", \"add\", \"edit\"]");
                // 统计报表
                addRoleMenu(financeRole.getId(), allMenus, "统计报表", "[\"view\", \"export\"]");
            }

            log.info("角色菜单权限已初始化");
        }
    }

    /**
     * 初始化「快速预览体验」演示账号 demo/demo123（只读）。
     *
     * <p>登录页的「快速预览体验」按钮走真实登录，因此必须存在真实账号；
     * 该方法幂等：文件库中已存在 demo 时直接返回，便于持久化 H2 库升级后补齐账号。</p>
     */
    private void initDemoUser() {
        if (userRepository.findByUsername("demo").isPresent()) {
            return;
        }

        SysRole demoRole = sysRoleRepository.findByCode("demo").orElseGet(() -> {
            SysRole role = new SysRole();
            role.setName("演示");
            role.setCode("demo");
            role.setDescription("只读演示角色，供登录页『快速预览体验』使用");
            role.setStatus(1);
            role.setDataScope(1);
            return sysRoleRepository.save(role);
        });

        SysUser demo = new SysUser();
        demo.setUsername("demo");
        demo.setPasswordHash(passwordEncoder.encode("demo123"));
        demo.setRealName("演示用户");
        demo.setEmail("demo@company.com");
        demo.setMobile("13800138006");
        demo.setStatus(1);
        demo.setRoleId(demoRole.getId());
        demo.setAvatar("https://api.dicebear.com/7.x/avataaars/svg?seed=demo");
        userRepository.save(demo);

        // 只读可见菜单：不含任何新增/编辑/删除等按钮权限
        List<String> readonlyMenus = Arrays.asList(
                "工作台", "合同库", "合同模板", "审批中心", "待办任务", "已办任务", "我的申请", "统计报表");
        List<SysMenu> allMenus = sysMenuRepository.findAll();
        for (String menuName : readonlyMenus) {
            addRoleMenu(demoRole.getId(), allMenus, menuName, "[]");
        }

        log.info("演示只读账号已创建: demo/demo123");
    }

    /**
     * 为角色添加菜单权限（权限码取自菜单声明的 资源:操作）
     */
    private void addRoleMenu(Long roleId, List<SysMenu> menus, String menuName, String permissions) {
        for (SysMenu menu : menus) {
            if (menuName.equals(menu.getName())) {
                // 幂等：已绑定则跳过。这样 initRoleMenus 可以每次启动安全重跑，
                // 用于自愈被误删的绑定、并为后续新增菜单补授权，而不会插入重复行。
                if (sysRoleMenuRepository.findByRoleIdAndMenuId(roleId, menu.getId()) != null) {
                    return;
                }
                SysRoleMenu rm = new SysRoleMenu();
                rm.setRoleId(roleId);
                rm.setMenuId(menu.getId());
                rm.setPermissions(permissionJson(menu));
                sysRoleMenuRepository.save(rm);
                break;
            }
        }
    }

    /**
     * 将菜单声明的权限码序列化为 JSON 数组，无权限码时返回空数组
     */
    private String permissionJson(SysMenu menu) {
        if (menu.getPermission() != null && !menu.getPermission().isBlank()) {
            return "[\"" + menu.getPermission().trim() + "\"]";
        }
        return "[]";
    }

    private void initContracts() {
        if (contractRepository.count() == 0) {
            // 采购合同
            Contract c1 = new Contract();
            c1.setContractNo("CTR-20260315001");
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
            c2.setContractNo("CTR-20260315002");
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
            c3.setContractNo("CTR-20260315003");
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
            c4.setContractNo("CTR-20260315004");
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

            // 云服务合同
            Contract c5 = new Contract();
            c5.setContractNo("CTR-20260315005");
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

            // 采购合同2
            Contract c6 = new Contract();
            c6.setContractNo("CTR-20260315006");
            c6.setTitle("办公家具采购合同");
            c6.setType("采购合同");
            c6.setStatus("approved");
            c6.setPartyA("ABC科技有限公司");
            c6.setPartyB("家具城供应商");
            c6.setAmount(new BigDecimal("85000.00"));
            c6.setCurrency("CNY");
            c6.setStartDate(LocalDate.of(2026, 1, 15));
            c6.setEndDate(LocalDate.of(2026, 12, 31));
            c6.setCreatedBy(1L);
            contractRepository.save(c6);

            // 咨询合同
            Contract c7 = new Contract();
            c7.setContractNo("CTR-20260315007");
            c7.setTitle("管理咨询合同");
            c7.setType("服务合同");
            c7.setStatus("pending");
            c7.setPartyA("ABC科技有限公司");
            c7.setPartyB("管理咨询公司");
            c7.setAmount(new BigDecimal("200000.00"));
            c7.setCurrency("CNY");
            c7.setStartDate(LocalDate.of(2026, 3, 1));
            c7.setEndDate(LocalDate.of(2026, 8, 31));
            c7.setCreatedBy(1L);
            contractRepository.save(c7);

            // 维保合同
            Contract c8 = new Contract();
            c8.setContractNo("CTR-20260315008");
            c8.setTitle("设备维护保养合同");
            c8.setType("服务合同");
            c8.setStatus("draft");
            c8.setPartyA("ABC科技有限公司");
            c8.setPartyB("设备维护公司");
            c8.setAmount(new BigDecimal("50000.00"));
            c8.setCurrency("CNY");
            c8.setStartDate(LocalDate.of(2026, 4, 1));
            c8.setEndDate(LocalDate.of(2027, 3, 31));
            c8.setCreatedBy(1L);
            contractRepository.save(c8);

            log.info("默认合同数据已创建: 8个合同");
        }
    }

    /**
     * 初始化业务流程配置：businessKey -> processDefinitionKey。
     * 合同审批默认使用 contract_approval；另外预置 2/3 级流程便于切换。
     */
    private void initBusinessFlows() {
        if (businessFlowRepository.count() > 0) {
            return;
        }

        // 合同审批默认流程（与 ContractApprovalService.CONTRACT_APPROVAL_BUSINESS_KEY 保持一致）
        BusinessFlow contractApproval = new BusinessFlow();
        contractApproval.setBusinessKey("contract_approval");
        contractApproval.setBusinessName("合同审批");
        contractApproval.setDescription("合同签订前的审批流程（默认）");
        contractApproval.setProcessDefinitionKey("contractApproval");
        contractApproval.setProcessDefinitionName("合同审批流程(4级)");
        contractApproval.setStatus(1);
        businessFlowRepository.save(contractApproval);

        BusinessFlow contractApproval2 = new BusinessFlow();
        contractApproval2.setBusinessKey("contract_approval_2level");
        contractApproval2.setBusinessName("合同审批(2级)");
        contractApproval2.setDescription("合同审批流程（部门经理+总经理）");
        contractApproval2.setProcessDefinitionKey("contractApproval2Level");
        contractApproval2.setProcessDefinitionName("合同审批流程(2级)");
        contractApproval2.setStatus(1);
        businessFlowRepository.save(contractApproval2);

        BusinessFlow contractApproval3 = new BusinessFlow();
        contractApproval3.setBusinessKey("contract_approval_3level");
        contractApproval3.setBusinessName("合同审批(3级)");
        contractApproval3.setDescription("合同审批流程（部门经理+法务+总经理）");
        contractApproval3.setProcessDefinitionKey("contractApproval3Level");
        contractApproval3.setProcessDefinitionName("合同审批流程(3级)");
        contractApproval3.setStatus(1);
        businessFlowRepository.save(contractApproval3);

        log.info("默认业务流程配置已创建: contract_approval, contract_approval_2level, contract_approval_3level");
    }

    private void initDictTypes() {
        if (dictTypeRepository.count() == 0) {
            // Contract type dict
            SysDictType contractType = new SysDictType();
            contractType.setName("合同类型");
            contractType.setCode("contract_type");
            contractType.setStatus(1);
            contractType = dictTypeRepository.save(contractType);

            // Contract status dict
            SysDictType contractStatus = new SysDictType();
            contractStatus.setName("合同状态");
            contractStatus.setCode("contract_status");
            contractStatus.setStatus(1);
            contractStatus = dictTypeRepository.save(contractStatus);

            // Initialize contract type data
            String[][] contractTypeData = {
                {"采购合同", "purchase"},
                {"服务合同", "service"},
                {"租赁合同", "lease"},
                {"劳动合同", "labor"}
            };
            for (int i = 0; i < contractTypeData.length; i++) {
                SysDictData data = new SysDictData();
                data.setDictId(contractType.getId());
                data.setLabel(contractTypeData[i][0]);
                data.setValue(contractTypeData[i][1]);
                data.setSort(i + 1);
                data.setStatus(1);
                dictDataRepository.save(data);
            }

            // Initialize contract status data
            String[][] contractStatusData = {
                {"草稿", "draft"},
                {"待审核", "pending"},
                {"审核中", "reviewing"},
                {"已批准", "approved"},
                {"已拒绝", "rejected"},
                {"已终止", "terminated"}
            };
            for (int i = 0; i < contractStatusData.length; i++) {
                SysDictData data = new SysDictData();
                data.setDictId(contractStatus.getId());
                data.setLabel(contractStatusData[i][0]);
                data.setValue(contractStatusData[i][1]);
                data.setSort(i + 1);
                data.setStatus(1);
                dictDataRepository.save(data);
            }

            log.info("默认字典数据已创建: contract_type, contract_status");
        }
    }

    /**
     * 初始化平台级系统参数（幂等）。
     *
     * <p>作为「统一设置中心」的默认内容：覆盖 string / number / boolean / json
     * 四种值类型，且均标记为内置（内置参数在 UI 与后端均不允许删除）。</p>
     */
    private void initPlatformSettings() {
        saveBuiltinConfig("platform.name", "平台名称", "string", "ContractMasterPro",
                "platform", "平台显示名称", 1);
        saveBuiltinConfig("file.max_size", "附件大小上限(MB)", "number", "50",
                "file", "单个附件允许的最大体积", 1);
        saveBuiltinConfig("notification.email.enabled", "启用邮件通知", "boolean", "false",
                "notification", "是否发送邮件通知", 1);
        saveBuiltinConfig("notification.channels", "通知渠道", "json", "[\"in-app\",\"email\"]",
                "notification", "启用的通知渠道列表", 2);
    }

    private void saveBuiltinConfig(String key, String name, String type, String value,
                                   String group, String description, int sort) {
        if (sysConfigRepository.existsByConfigKey(key)) {
            return;
        }
        SysConfig config = new SysConfig();
        config.setConfigKey(key);
        config.setConfigName(name);
        config.setConfigType(type);
        config.setConfigValue(value);
        config.setConfigGroup(group);
        config.setDescription(description);
        config.setBuiltin(Boolean.TRUE);
        config.setStatus(1);
        config.setSort(sort);
        sysConfigRepository.save(config);
        log.info("内置系统参数已创建: {}", key);
    }
}
