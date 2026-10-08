# 平台化架构重构设计方案

## 1. 现状问题分析

### 1.1 权限系统问题（CRITICAL）

| 问题 | 严重度 | 说明 |
|-----|-------|------|
| DataScopeInterceptor 从未注册 | CRITICAL | 数据权限过滤完全失效 |
| @DataScope 注解从未使用 | CRITICAL | 没有任何方法使用此注解 |
| 权限代码不匹配 | CRITICAL | SysRoleMenu 存 ["view","edit"]，但注解用 "system:role:create" |
| 业务查询无数据过滤 | CRITICAL | 所有合同数据可被任何用户访问 |
| JWT 不包含 userId | HIGH | DataScopeInterceptor 无法识别用户 |
| 用户只能有一个角色 | HIGH | 不符合 RBAC 标准 |

**权限代码不匹配详解：**
```java
// SysRoleMenu.permissions 存储的是：
["view", "edit", "delete"]  // 通用操作名

// 但 @RequiresPermissions 使用的是：
@RequiresPermissions("system:role:create")  // 资源:操作 格式

// 结果：永远不会匹配！
```

### 1.2 流程引擎问题（CRITICAL）

| 问题 | 严重度 | 说明 |
|-----|-------|------|
| TaskAssignListener 类不存在 | CRITICAL | Vue Flow 生成的 BPMN 引用错误类名 |
| Workflow 实体与 Flowable 断开 | CRITICAL | 自定义的 Workflow 不能驱动 Flowable |
| ProcessEndListener 找不到 contract | HIGH | businessKey vs contractId 混淆 |
| Role ID/Code 不匹配 | HIGH | 前端用数字 ID，BPMN 用字符串 Code |
| 硬编码默认密码 | HIGH | 安全漏洞 |
| 双重状态更新逻辑 | MEDIUM | ProcessEndListener 和 Service 都更新 |

---

## 2. 平台化架构设计

### 2.1 模块拆分

```
platform-root/
│
├── platform-common/                 # 公共模块
│   ├── common/annotation/           # 公共注解
│   ├── common/exception/            # 异常定义
│   ├── common/result/               # 统一响应
│   ├── common/util/                 # 工具类
│   └── common/constant/             # 常量定义
│
├── platform-system/                 # 系统管理（技术底座）
│   ├── platform-system-entity/      # 实体层
│   │   ├── SysUser.java
│   │   ├── SysRole.java
│   │   ├── SysDept.java
│   │   ├── SysMenu.java
│   │   └── SysRoleMenu.java
│   │
│   ├── platform-system-repository/  # 数据访问层
│   │   ├── SysUserRepository.java
│   │   ├── SysRoleRepository.java
│   │   └── SysMenuRepository.java
│   │
│   ├── platform-system-service/    # 服务层
│   │   ├── SysUserService.java
│   │   ├── SysRoleService.java
│   │   ├── SysMenuService.java
│   │   ├── SysPermissionService.java
│   │   └── SysConfigService.java
│   │
│   └── platform-system-controller/ # REST API
│       ├── SysUserController.java
│       ├── SysRoleController.java
│       └── SysMenuController.java
│
├── platform-security/               # 安全模块（技术底座）
│   ├── security-core/               # 核心安全
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthenticationFilter.java
│   │   ├── CustomUserDetails.java
│   │   └── SecurityContext.java
│   │
│   ├── permission/                  # 权限控制
│   │   ├── @RequiresPermissions    # 权限注解
│   │   ├── PermissionInterceptor   # 权限拦截器
│   │   └── PermissionService       # 权限计算
│   │
│   └── data-scope/                 # 数据权限
│       ├── @DataScope              # 数据范围注解
│       ├── DataScopeInterceptor    # 数据范围拦截器
│       ├── DataScopeCalculator     # 范围计算器
│       └── DataScopeAspect        # AOP切面
│
├── platform-workflow/              # 流程引擎（技术底座）
│   ├── workflow-core/              # 核心抽象
│   │   ├── BusinessFlow.java      # 业务-流程映射
│   │   ├── WorkflowDefinition     # 流程定义接口
│   │   └── WorkflowVariables      # 流程变量
│   │
│   ├── flowable-engine/            # Flowable 封装
│   │   ├── FlowableConfig.java    # 引擎配置
│   │   ├── FlowableIdentityInit   # 身份初始化
│   │   ├── ProcessService.java    # 流程操作服务
│   │   ├── TaskService.java       # 任务服务
│   │   └── HistoryService.java    # 历史服务
│   │
│   └── workflow-bpmn/             # BPMN 支持
│       ├── BpmnXmlConverter       # VueFlow→BPMN
│       └── TaskListeners          # 任务监听器
│
├── contract-application/           # 合同业务（可插拔）
│   ├── contract-entity/
│   ├── contract-controller/
│   ├── contract-service/
│   └── contract-listener/
│
└── frontend/
    ├── @platform/                  # 平台前端组件
    │   ├── components/            # 通用组件
    │   │   ├── form-designer/    # 表单设计器
    │   │   ├── table-config/     # 列表配置
    │   │   ├── permission-editor/ # 权限编辑
    │   │   └── workflow-designer/ # 流程设计器
    │   │
    │   └── views/                # 通用页面
    │       ├── system/           # 系统管理
    │       ├── workflow/         # 流程管理
    │       └── common/          # 通用页面
    │
    └── @business/                # 业务模块
        └── contract/             # 合同模块
```

### 2.2 权限系统正确实现

#### 2.2.1 数据模型

```sql
-- 用户表（支持多角色）
CREATE TABLE sys_user (
    id BIGINT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(200) NOT NULL,
    name VARCHAR(100),
    email VARCHAR(100),
    dept_id BIGINT,
    status INT DEFAULT 1,
    created_time DATETIME
);

-- 用户-角色关联表（多对多）
CREATE TABLE sys_user_role (
    user_id BIGINT,
    role_id BIGINT,
    PRIMARY KEY (user_id, role_id)
);

-- 角色表
CREATE TABLE sys_role (
    id BIGINT PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,  -- 如: ROLE_ADMIN, ROLE_USER
    name VARCHAR(100),
    data_scope INT,  -- 1=全部, 2=本部门, 3=本部门及子部门, 4=仅本人, 5=自定义
    data_dept_ids TEXT,  -- JSON: [1,2,3]
    status INT DEFAULT 1
);

-- 菜单表
CREATE TABLE sys_menu (
    id BIGINT PRIMARY KEY,
    name VARCHAR(100),
    parent_id BIGINT,
    path VARCHAR(200),
    component VARCHAR(200),
    permission VARCHAR(100),  -- 如: system:user:create
    type INT,  -- 0=目录, 1=菜单, 2=按钮
    order_num INT,
    status INT DEFAULT 1
);

-- 角色-菜单关联表
CREATE TABLE sys_role_menu (
    role_id BIGINT,
    menu_id BIGINT,
    permissions TEXT,  -- JSON: ["system:user:create", "system:user:update"]
    PRIMARY KEY (role_id, menu_id)
);

-- 部门表（支持树形）
CREATE TABLE sys_dept (
    id BIGINT PRIMARY KEY,
    name VARCHAR(100),
    parent_id BIGINT,
    leader_id BIGINT,
    sort_order INT
);
```

#### 2.2.2 权限注解使用

```java
// 正确用法：资源:操作 格式
@RequiresPermissions("system:user:create")
@RequiresPermissions({"system:user:create", "system:user:update"})  // 多权限

// SysRoleMenu.permissions 必须存储相同格式
{
  "permissions": ["system:user:create", "system:user:update", "system:user:delete"]
}
```

#### 2.2.3 数据权限过滤

```java
// 1. 在 Repository 层使用 @Query + @Param
@Query("SELECT c FROM Contract c WHERE c.deptId IN :deptIds")
List<Contract> findByDeptIds(@Param("deptIds") List<Long> deptIds);

// 2. 在 Service 层注入 DataScopeCalculator
@Service
public class ContractService {
    @Autowired
    private DataScopeCalculator dataScopeCalculator;

    public List<Contract> findAll(Long userId) {
        // 计算当前用户的数据范围
        DataScope scope = dataScopeCalculator.calculate(userId);

        if (scope.isAll()) {
            return contractRepository.findAll();
        } else if (scope.isDeptOnly()) {
            return contractRepository.findByDeptIds(scope.getDeptIds());
        } else if (scope.isSelfOnly()) {
            return contractRepository.findByCreatedBy(userId);
        }
        // ...
    }
}
```

### 2.3 流程引擎正确实现

#### 2.3.1 统一流程架构

```
┌─────────────────────────────────────────────────────────┐
│                    BusinessFlow                         │
│  businessKey → processDefinitionKey → processInstance  │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                   ProcessService                         │
│  - startProcess(businessKey, variables)                 │
│  - getTaskList(assignee)                                │
│  - completeTask(taskId, variables)                     │
│  - getProcessInstance(businessKey)                     │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                    Flowable Engine                       │
│  RuntimeService / TaskService / HistoryService         │
└─────────────────────────────────────────────────────────┘
```

#### 2.3.2 BPMN 生成正确实现

```java
@Component
public class VueFlowToBpmnConverter {

    public String convert(Nodes nodes, Edges edges) {
        StringBuilder xml = new StringBuilder();
        // ... XML header ...

        for (Node node : nodes) {
            if (node.getType().equals("approval")) {
                xml.append(convertToUserTask(node));
            } else if (node.getType().equals("gateway")) {
                xml.append(convertToExclusiveGateway(node));
            }
            // ...
        }

        for (Edge edge : edges) {
            if (edge.getData().getConditionType() != null) {
                xml.append(convertToSequenceFlow(edge));
            }
        }

        return xml.toString();
    }

    private String convertToUserTask(Node node) {
        // 关键：使用正确的 assignee 表达式
        String assignee = resolveAssignee(node.getData());

        return String.format("""
            <userTask id="%s" name="%s" flowable:assignee="%s" flowable:candidateGroups="%s">
                <extensionElements>
                    <flowable:taskListener event="create" delegateExpression="${taskNotifyListener}"/>
                </extensionElements>
            </userTask>
            """,
            node.getId(),
            node.getData().getName(),
            assignee,
            node.getData().getCandidateGroup()
        );
    }

    // 解决审批人：支持 assignee 和 candidateGroup
    private String resolveAssignee(NodeData data) {
        if ("user".equals(data.getAssigneeType())) {
            return "${" + data.getAssignee() + "}";  // 如: ${initiator}
        }
        return "";  // 使用 candidateGroup
    }
}
```

#### 2.3.3 任务监听器正确实现

```java
@Component("taskNotifyListener")
public class TaskNotifyListener implements JavaDelegate {

    @Override
    public void execute(DelegateExecution execution) {
        // 只做通知，不做任务分配
        String taskName = execution.getCurrentActivityName();
        String assignee = execution.getVariable("assignee", String.class);
        String candidateGroup = execution.getVariable("candidateGroup", String.class);

        if (assignee != null) {
            // 发送通知给 assignee
            notificationService.notifyUser(assignee, taskName);
        }
        if (candidateGroup != null) {
            // 发送通知给组内所有成员
            notificationService.notifyGroup(candidateGroup, taskName);
        }
    }
}
```

#### 2.3.4 身份同步正确实现

```java
@Component
public class FlowableIdentityInitializer {

    @Autowired
    private UserService userService;

    @Autowired
    private RoleService roleService;

    @PostConstruct
    public void init() {
        // 同步用户
        List<User> users = userService.getAllUsers();
        for (User user : users) {
            syncUserToFlowable(user);
        }

        // 同步角色
        List<Role> roles = roleService.getAllRoles();
        for (Role role : roles) {
            syncRoleToFlowable(role);
        }

        // 同步用户-角色关联
        for (User user : users) {
            List<String> roleCodes = userService.getRoleCodes(user.getId());
            for (String roleCode : roleCodes) {
                identityService.createMembership(user.getUsername(), roleCode);
            }
        }
    }

    private void syncUserToFlowable(User user) {
        org.flowable.idm.api.User flowableUser =
            identityService.createUserQuery().userId(user.getUsername()).singleResult();

        if (flowableUser == null) {
            flowableUser = identityService.newUser(user.getUsername());
        }

        flowableUser.setDisplayName(user.getName());
        flowableUser.setEmail(user.getEmail());
        // 不设置通用密码，每个用户用自己的密码
        identityService.saveUser(flowableUser);
    }
}
```

### 2.4 前端组件化设计

```
frontend/src/
├── @platform/
│   ├── components/
│   │   ├── form-designer/          # 表单设计器
│   │   │   ├── index.vue           # 主组件
│   │   │   ├── DraggableForm.vue   # 可拖拽表单
│   │   │   ├── PropertyPanel.vue   # 属性面板
│   │   │   └── FieldConfig.vue     # 字段配置
│   │   │
│   │   ├── workflow-designer/      # 流程设计器
│   │   │   ├── index.vue
│   │   │   ├── NodePanel.vue       # 节点属性
│   │   │   ├── EdgePanel.vue       # 连线属性
│   │   │   └── GatewayPanel.vue    # 网关属性
│   │   │
│   │   ├── permission-editor/      # 权限编辑器
│   │   │   ├── RolePermTree.vue    # 角色权限树
│   │   │   └── UserRoleSelect.vue  # 用户角色选择
│   │   │
│   │   └── table-config/           # 列表配置器
│   │       ├── ColumnEditor.vue    # 列编辑
│   │       └── SearchConfig.vue    # 搜索配置
│   │
│   └── views/
│       ├── system/                 # 系统管理
│       │   ├── user.vue
│       │   ├── role.vue
│       │   └── menu.vue
│       │
│       └── workflow/              # 流程管理
│           ├── designer.vue        # 流程设计器
│           ├── definition.vue      # 流程定义
│           └── instance.vue        # 流程实例
│
└── @business/
    ├── contract/                   # 合同模块
    │   ├── views/
    │   │   ├── list.vue           # 使用平台组件
    │   │   ├── detail.vue
    │   │   └── form.vue           # 使用表单设计器
    │   │
    │   └── config/
    │       ├── form-fields.json   # 表单字段配置
    │       └── list-columns.json  # 列表列配置
    │
    └── order/                     # 订单模块（未来）
        └── ...
```

---

## 3. 重构实施计划

### 阶段一：修复权限系统（1周）

| 任务 | 说明 |
|-----|------|
| 1.1 创建 sys_user_role 关联表 | 支持用户多角色 |
| 1.2 修复权限代码存储 | SysRoleMenu.permissions 存储正确格式 |
| 1.3 注册 DataScopeInterceptor | 在 SecurityConfig 中添加 |
| 1.4 实现 DataScopeCalculator | 计算用户数据范围 |
| 1.5 在 ContractService 添加数据过滤 | 按部门/本人过滤 |
| 1.6 修复 JWT 添加 userId | Token 包含用户 ID |

### 阶段二：修复流程引擎（1周）

| 任务 | 说明 |
|-----|------|
| 2.1 修复 BPMN 生成 | 正确的监听器类名 |
| 2.2 统一 Workflow 和 Flowable | 删除重复的 WorkflowService |
| 2.3 修复 ProcessEndListener | 正确获取 contractId |
| 2.4 统一 Role ID/Code | 前端后端使用一致的 role code |
| 2.5 删除硬编码密码 | FlowableIdentityInit 正确同步 |

### 阶段三：平台化拆分（2周）

| 任务 | 说明 |
|-----|------|
| 3.1 创建 Maven multi-module 结构 | 分离 platform-common, platform-system, platform-workflow |
| 3.2 抽取 platform-common | 公共类、注解、异常 |
| 3.3 抽取 platform-system | 用户、角色、菜单、权限 |
| 3.4 抽取 platform-workflow | Flowable 封装 |
| 3.5 前端组件库分离 | @platform 组件包 |

### 阶段四：业务模块插件化（1周）

| 任务 | 说明 |
|-----|------|
| 4.1 创建 contract-application 模块 | 合同业务 |
| 4.2 配置 Spring Boot 自动装配 | 业务模块可插拔 |
| 4.3 前端业务模块分离 | @business/contract |

---

## 4. 验收标准

### 权限系统
- [ ] 用户可以拥有多个角色
- [ ] @RequiresPermissions 注解正确生效
- [ ] DataScopeInterceptor 正确拦截
- [ ] 本部门数据权限下，用户只能看本部门数据
- [ ] ContractService 查询自动添加数据过滤

### 流程引擎
- [ ] Vue Flow 设计的流程可以正确部署
- [ ] 流程实例可以正确启动
- [ ] 任务可以分配给用户/角色
- [ ] 角色对应的用户可以看到自己的待办
- [ ] 流程完成后 contract 状态正确更新

### 平台化
- [ ] Maven 模块可以独立 build
- [ ] platform-system 可以复用到其他项目
- [ ] platform-workflow 可以复用到其他项目
- [ ] 新增业务模块只需创建新 module

---

## 5. 风险与约束

| 风险 | 缓解措施 |
|-----|---------|
| 重构影响现有功能 | 分阶段执行，每阶段验证 |
| 数据迁移 | 保留原有表结构，新增关联表 |
| 前端组件重构 | 保持 API 兼容，逐步替换 |

---

## 6. 核心技术要点

### 6.1 权限计算
```java
public class DataScopeCalculator {

    public DataScope calculate(Long userId) {
        SysUser user = userService.getById(userId);
        List<String> roleCodes = userRoleService.getRoleCodesByUserId(userId);

        // 取权限最宽松的角色
        SysRole role = roleService.getMostPermissiveRole(roleCodes);

        DataScope scope = new DataScope();
        scope.setType(role.getDataScope());
        scope.setDeptIds(role.getDataDeptIds());
        scope.setUserId(userId);
        scope.setDeptId(user.getDeptId());

        return scope;
    }
}
```

### 6.2 流程变量传递
```java
public class WorkflowService {

    public ProcessInstance startProcess(String businessKey, Object businessData) {
        // 1. 获取业务流程配置
        BusinessFlow businessFlow = businessFlowService.getByBusinessKey(businessKey);

        // 2. 提取流程变量
        Map<String, Object> variables = extractVariables(businessData);

        // 3. 启动流程
        return runtimeService.startProcessInstanceByKey(
            businessFlow.getProcessDefinitionKey(),
            businessKey,
            variables
        );
    }

    private Map<String, Object> extractVariables(Object businessData) {
        Map<String, Object> vars = new HashMap<>();
        // 反射提取字段
        for (Field field : businessData.getClass().getDeclaredFields()) {
            field.setAccessible(true);
            vars.put(field.getName(), field.get(businessData));
        }
        return vars;
    }
}
```

---

## 7. 文件修改清单

### 后端

| 文件 | 操作 | 说明 |
|-----|------|------|
| sys_user_role | 新建 | 用户角色关联表 |
| SysUser.roleId → userRoles | 修改 | 一对多关系 |
| SysRoleMenu.permissions | 修改 | 存储正确格式 |
| SecurityConfig | 修改 | 注册 DataScopeInterceptor |
| DataScopeInterceptor | 修改 | 正确计算数据范围 |
| ContractService | 修改 | 添加数据过滤 |
| FlowableConfig | 修改 | 修复 BPMN 生成 |
| VueFlowToBpmnConverter | 新建 | 正确的转换器 |
| WorkflowService | 重构 | 删除重复实现 |

### 前端

| 文件 | 操作 | 说明 |
|-----|------|------|
| @platform/components | 新建 | 平台组件库 |
| designer.vue | 重构 | 修复属性绑定 |
| workflow/api | 统一 | 与后端接口对齐 |
