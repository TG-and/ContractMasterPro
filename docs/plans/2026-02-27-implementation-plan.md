# 企业级合同管理系统 - 实施计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 构建完整的企业级合同管理系统，覆盖合同起草、审批流转、智能审核到归档管理的全生命周期

**Architecture:** 模块化SPA架构，前端Vue 3 + Vite + Element Plus/Ant Design Vue双主题，后端Spring Boot + Flowable + PostgreSQL

**Tech Stack:** Vue 3, Vite, Element Plus, Ant Design Vue, vue-i18n, Spring Boot, Flowable, PostgreSQL, JWT

---

## 阶段一：项目基础设施搭建

### Task 1: 初始化前端项目结构

**Files:**
- Create: `frontend/package.json`
- Create: `frontend/vite.config.js`
- Create: `frontend/index.html`
- Create: `frontend/src/main.js`
- Create: `frontend/src/App.vue`

**Step 1: 创建项目目录和package.json**

```bash
mkdir -p /Users/tonygong/Documents/contract-management-system/frontend
cd /Users/tonygong/Documents/contract-management-system/frontend
```

```json
{
  "name": "contract-management-frontend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "vue": "^3.4.0",
    "vue-router": "^4.2.5",
    "pinia": "^2.1.7",
    "vue-i18n": "^9.9.0",
    "element-plus": "^2.5.0",
    "ant-design-vue": "^4.1.0",
    "axios": "^1.6.0",
    "@element-plus/icons-vue": "^2.3.0",
    "@ant-design/icons-vue": "^7.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "vite": "^5.0.0",
    "sass": "^1.69.0"
  }
}
```

**Step 2: 创建Vite配置**

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
```

**Step 3: 创建index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>合同管理系统</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

**Step 4: 创建main.js**

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import themes from './themes'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)
app.use(themes)

app.mount('#app')
```

**Step 5: 创建App.vue基础结构**

```vue
<template>
  <div id="app" :class="themeClass">
    <router-view />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
const themeClass = computed(() => themeStore.currentTheme)
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.element-plus {
  --el-color-primary: #409eff;
}

.ant-design-vue {
  --ant-primary-color: #1890ff;
}
</style>
```

**Step 6: Commit**

```bash
git add frontend/
git commit -m "feat: scaffold Vue 3 + Vite project structure"
```

---

### Task 2: 配置多语言系统 (vue-i18n)

**Files:**
- Create: `frontend/src/i18n/index.js`
- Create: `frontend/src/i18n/locales/zh-CN.json`
- Create: `frontend/src/i18n/locales/en-US.json`

**Step 1: 创建中文语言包**

```json
{
  "common": {
    "save": "保存",
    "cancel": "取消",
    "confirm": "确认",
    "delete": "删除",
    "edit": "编辑",
    "add": "新增",
    "search": "搜索",
    "reset": "重置",
    "submit": "提交",
    "back": "返回",
    "loading": "加载中...",
    "success": "操作成功",
    "error": "操作失败",
    "warning": "警告",
    "noData": "暂无数据"
  },
  "menu": {
    "dashboard": "工作台",
    "contracts": "合同库",
    "approval": "审批中心",
    "aiAssistant": "AI助手",
    "system": "系统管理"
  },
  "contract": {
    "title": "合同标题",
    "no": "合同编号",
    "type": "合同类型",
    "status": "合同状态",
    "partyA": "甲方",
    "partyB": "乙方",
    "amount": "金额",
    "currency": "币种",
    "startDate": "开始日期",
    "endDate": "结束日期",
    "content": "合同内容",
    "draft": "草稿",
    "pending": "待审批",
    "approved": "已通过",
    "rejected": "已驳回",
    "completed": "已完成",
    "archived": "已归档"
  },
  "approval": {
    "todo": "待办任务",
    "done": "已办任务",
    "initiate": "发起审批",
    "approve": "通过",
    "reject": "驳回",
    "transfer": "转办",
    "delegate": "加签",
    "opinion": "审批意见"
  },
  "ai": {
    "review": "AI审核",
    "riskAnalysis": "风险分析",
    "complianceCheck": "合规性校验",
    "suggestions": "修改建议",
    "riskLevel": "风险等级",
    "high": "高风险",
    "medium": "中风险",
    "low": "低风险"
  },
  "system": {
    "user": "用户管理",
    "role": "角色管理",
    "department": "部门管理",
    "config": "系统配置",
    "logs": "操作日志",
    "theme": "主题设置"
  },
  "auth": {
    "login": "登录",
    "logout": "退出登录",
    "username": "用户名",
    "password": "密码",
    "rememberMe": "记住我"
  },
  "date": {
    "format": "YYYY-MM-DD",
    "timeFormat": "YYYY-MM-DD HH:mm:ss"
  }
}
```

**Step 2: 创建英文语言包**

```json
{
  "common": {
    "save": "Save",
    "cancel": "Cancel",
    "confirm": "Confirm",
    "delete": "Delete",
    "edit": "Edit",
    "add": "Add",
    "search": "Search",
    "reset": "Reset",
    "submit": "Submit",
    "back": "Back",
    "loading": "Loading...",
    "success": "Success",
    "error": "Error",
    "warning": "Warning",
    "noData": "No Data"
  },
  "menu": {
    "dashboard": "Dashboard",
    "contracts": "Contracts",
    "approval": "Approval Center",
    "aiAssistant": "AI Assistant",
    "system": "System"
  },
  "contract": {
    "title": "Contract Title",
    "no": "Contract No.",
    "type": "Contract Type",
    "status": "Status",
    "partyA": "Party A",
    "partyB": "Party B",
    "amount": "Amount",
    "currency": "Currency",
    "startDate": "Start Date",
    "endDate": "End Date",
    "content": "Content",
    "draft": "Draft",
    "pending": "Pending",
    "approved": "Approved",
    "rejected": "Rejected",
    "completed": "Completed",
    "archived": "Archived"
  },
  "approval": {
    "todo": "To Do",
    "done": "Done",
    "initiate": "Initiate",
    "approve": "Approve",
    "reject": "Reject",
    "transfer": "Transfer",
    "delegate": "Delegate",
    "opinion": "Opinion"
  },
  "ai": {
    "review": "AI Review",
    "riskAnalysis": "Risk Analysis",
    "complianceCheck": "Compliance Check",
    "suggestions": "Suggestions",
    "riskLevel": "Risk Level",
    "high": "High Risk",
    "medium": "Medium Risk",
    "low": "Low Risk"
  },
  "system": {
    "user": "User Management",
    "role": "Role Management",
    "department": "Department",
    "config": "System Config",
    "logs": "Operation Logs",
    "theme": "Theme"
  },
  "auth": {
    "login": "Login",
    "logout": "Logout",
    "username": "Username",
    "password": "Password",
    "rememberMe": "Remember Me"
  },
  "date": {
    "format": "YYYY-MM-DD",
    "timeFormat": "YYYY-MM-DD HH:mm:ss"
  }
}
```

**Step 3: 创建i18n配置**

```javascript
// src/i18n/index.js
import { createI18n } from 'vue-i18n'
import zhCN from './locales/zh-CN.json'
import enUS from './locales/en-US.json'

const savedLocale = localStorage.getItem('locale') || 'zh-CN'

const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'zh-CN',
  messages: {
    'zh-CN': zhCN,
    'en-US': enUS
  },
  datetimeFormats: {
    'zh-CN': {
      short: {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      },
      long: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
      }
    },
    'en-US': {
      short: {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      },
      long: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
      }
    }
  },
  numberFormats: {
    'zh-CN': {
      currency: {
        style: 'currency',
        currency: 'CNY',
        currencyDisplay: 'symbol'
      },
      decimal: {
        style: 'decimal',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    },
    'en-US': {
      currency: {
        style: 'currency',
        currency: 'USD',
        currencyDisplay: 'symbol'
      },
      decimal: {
        style: 'decimal',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    }
  }
})

export default i18n
```

**Step 4: Commit**

```bash
git add frontend/src/i18n/
git commit -m "feat: add i18n support with zh-CN and en-US"
```

---

### Task 3: 配置Pinia状态管理和主题系统

**Files:**
- Create: `frontend/src/stores/theme.js`
- Create: `frontend/src/stores/auth.js`
- Create: `frontend/src/themes/index.js`

**Step 1: 创建主题store**

```javascript
// src/stores/theme.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const currentTheme = ref(localStorage.getItem('theme') || 'element-plus')

  const isElementPlus = computed(() => currentTheme.value === 'element-plus')

  function setTheme(theme) {
    currentTheme.value = theme
    localStorage.setItem('theme', theme)
  }

  function toggleTheme() {
    setTheme(isElementPlus.value ? 'ant-design-vue' : 'element-plus')
  }

  return {
    currentTheme,
    isElementPlus,
    setTheme,
    toggleTheme
  }
})
```

**Step 2: 创建认证store**

```javascript
// src/stores/auth.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as apiLogin, logout as apiLogout } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{}'))

  const isLoggedIn = computed(() => !!token.value)

  async function login(username, password) {
    const res = await apiLogin({ username, password })
    token.value = res.token
    userInfo.value = res.user
    localStorage.setItem('token', res.token)
    localStorage.setItem('userInfo', JSON.stringify(res.user))
    return res
  }

  async function logout() {
    await apiLogout()
    token.value = ''
    userInfo.value = {}
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  function setUserInfo(info) {
    userInfo.value = info
    localStorage.setItem('userInfo', JSON.stringify(info))
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    login,
    logout,
    setUserInfo
  }
})
```

**Step 3: 创建主题加载插件**

```javascript
// src/themes/index.js
import { create } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

export default {
  install(app) {
    const pinia = create()
    app.use(pinia)

    const savedTheme = localStorage.getItem('theme') || 'element-plus'

    if (savedTheme === 'element-plus') {
      app.use(ElementPlus)
    } else {
      app.use(Antd)
    }
  }
}
```

**Step 4: Commit**

```bash
git add frontend/src/stores/ frontend/src/themes/
git commit -m "feat: add Pinia stores and theme system"
```

---

### Task 4: 配置路由系统

**Files:**
- Create: `frontend/src/router/index.js`
- Create: `frontend/src/router/modules/contracts.js`
- Create: `frontend/src/router/modules/approval.js`
- Create: `frontend/src/router/modules/ai.js`
- Create: `frontend/src/router/modules/system.js`

**Step 1: 创建基础路由配置**

```javascript
// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/views/layout/index.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: 'menu.dashboard' }
      },
      ...contractRoutes,
      ...approvalRoutes,
      ...aiRoutes,
      ...systemRoutes
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && authStore.isLoggedIn) {
    next('/')
  } else {
    next()
  }
})

export default router

// 模块路由分别定义
const contractRoutes = [
  {
    path: 'contracts',
    name: 'ContractList',
    component: () => import('@/modules/contract/views/list.vue'),
    meta: { title: 'menu.contracts' }
  },
  {
    path: 'contracts/create',
    name: 'ContractCreate',
    component: () => import('@/modules/contract/views/edit.vue'),
    meta: { title: 'contract.create' }
  },
  {
    path: 'contracts/:id',
    name: 'ContractDetail',
    component: () => import('@/modules/contract/views/detail.vue'),
    meta: { title: 'contract.detail' }
  },
  {
    path: 'contracts/:id/edit',
    name: 'ContractEdit',
    component: () => import('@/modules/contract/views/edit.vue'),
    meta: { title: 'contract.edit' }
  }
]

const approvalRoutes = [
  {
    path: 'approval/todo',
    name: 'ApprovalTodo',
    component: () => import('@/modules/approval/views/todo.vue'),
    meta: { title: 'approval.todo' }
  },
  {
    path: 'approval/done',
    name: 'ApprovalDone',
    component: () => import('@/modules/approval/views/done.vue'),
    meta: { title: 'approval.done' }
  }
]

const aiRoutes = [
  {
    path: 'ai/review',
    name: 'AIReview',
    component: () => import('@/modules/ai-assistant/views/review.vue'),
    meta: { title: 'ai.review' }
  },
  {
    path: 'ai/history',
    name: 'AIHistory',
    component: () => import('@/modules/ai-assistant/views/history.vue'),
    meta: { title: 'ai.history' }
  }
]

const systemRoutes = [
  {
    path: 'system/users',
    name: 'SystemUsers',
    component: () => import('@/modules/system/views/users.vue'),
    meta: { title: 'system.user' }
  },
  {
    path: 'system/roles',
    name: 'SystemRoles',
    component: () => import('@/modules/system/views/roles.vue'),
    meta: { title: 'system.role' }
  },
  {
    path: 'system/departments',
    name: 'SystemDepartments',
    component: () => import('@/modules/system/views/departments.vue'),
    meta: { title: 'system.department' }
  },
  {
    path: 'system/config',
    name: 'SystemConfig',
    component: () => import('@/modules/system/views/config.vue'),
    meta: { title: 'system.config' }
  },
  {
    path: 'system/logs',
    name: 'SystemLogs',
    component: () => import('@/modules/system/views/logs.vue'),
    meta: { title: 'system.logs' }
  }
]
```

**Step 2: Commit**

```bash
git add frontend/src/router/
git commit -m "feat: add Vue Router with module routes"
```

---

### Task 5: 创建后端项目基础结构

**Files:**
- Create: `backend/pom.xml`
- Create: `backend/src/main/java/com/contract/ContractApplication.java`
- Create: `backend/src/main/resources/application.yml`

**Step 1: 创建Maven配置**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.contract</groupId>
    <artifactId>contract-management</artifactId>
    <version>1.0.0</version>
    <packaging>jar</packaging>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
    </parent>

    <properties>
        <java.version>17</java.version>
        <flowable.version>6.8.0</flowable.version>
    </properties>

    <dependencies>
        <!-- Spring Boot Starters -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>

        <!-- Flowable -->
        <dependency>
            <groupId>org.flowable</groupId>
            <artifactId>flowable-spring-boot-starter</artifactId>
            <version>${flowable.version}</version>
        </dependency>

        <!-- Database -->
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
            <scope>runtime</scope>
        </dependency>

        <!-- JWT -->
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>0.12.3</version>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-impl</artifactId>
            <version>0.12.3</version>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-jackson</artifactId>
            <version>0.12.3</version>
            <scope>runtime</scope>
        </dependency>

        <!-- Lombok -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>

        <!-- Test -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>
```

**Step 2: 创建主启动类**

```java
package com.contract;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ContractApplication {
    public static void main(String[] args) {
        SpringApplication.run(ContractApplication.class, args);
    }
}
```

**Step 3: 创建配置文件**

```yaml
server:
  port: 8080

spring:
  application:
    name: contract-management
  datasource:
    url: jdbc:postgresql://localhost:5432/contract_db
    username: postgres
    password: postgres
    driver-class-name: org.postgresql.Driver
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        format_sql: true

flowable:
  async-executor-activate: true
  database-schema-update: true

jwt:
  secret: your-256-bit-secret-key-for-jwt-token-signing
  expiration: 86400000
```

**Step 4: Commit**

```bash
git add backend/
git commit -m "feat: scaffold Spring Boot backend project"
```

---

## 阶段二：核心功能实现

### Task 6: 实现用户认证模块

**Files:**
- Create: `backend/src/main/java/com/contract/entity/SysUser.java`
- Create: `backend/src/main/java/com/contract/repository/UserRepository.java`
- Create: `backend/src/main/java/com/contract/service/AuthService.java`
- Create: `backend/src/main/java/com/contract/controller/AuthController.java`
- Create: `backend/src/main/java/com/contract/config/SecurityConfig.java`
- Create: `backend/src/main/java/com/contract/config/JwtTokenProvider.java`

**Step 1: 创建用户实体**

```java
package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "sys_user")
public class SysUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 50)
    private String username;

    @Column(nullable = false)
    private String passwordHash;

    @Column(length = 100)
    private String realName;

    @Column(length = 100)
    private String email;

    @Column(length = 20)
    private String mobile;

    @Column(name = "dept_id")
    private Long deptId;

    private Integer status = 1;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
```

**Step 2: 创建JWT提供者**

```java
package com.contract.config;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class JwtTokenProvider {

    @Value("${jwt.secret}")
    private String jwtSecret;

    @Value("${jwt.expiration}")
    private long jwtExpiration;

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(jwtSecret.getBytes(StandardCharsets.UTF_8));
    }

    public String generateToken(String username) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpiration);

        return Jwts.builder()
                .subject(username)
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(getSigningKey())
                .compact();
    }

    public String getUsernameFromToken(String token) {
        Claims claims = Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
        return claims.getSubject();
    }

    public boolean validateToken(String token) {
        try {
            Jwts.parser().verifyWith(getSigningKey()).build().parseSignedClaims(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
}
```

**Step 3: 创建认证服务**

```java
package com.contract.service;

import com.contract.config.JwtTokenProvider;
import com.contract.entity.SysUser;
import com.contract.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final JwtTokenProvider jwtTokenProvider;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public Map<String, Object> login(String username, String password) {
        SysUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户名或密码错误"));

        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            throw new RuntimeException("用户名或密码错误");
        }

        if (user.getStatus() != 1) {
            throw new RuntimeException("账号已被禁用");
        }

        String token = jwtTokenProvider.generateToken(username);

        Map<String, Object> result = new HashMap<>();
        result.put("token", token);
        result.put("user", Map.of(
                "id", user.getId(),
                "username", user.getUsername(),
                "realName", user.getRealName(),
                "email", user.getEmail()
        ));
        return result;
    }

    public SysUser getCurrentUser(String username) {
        return userRepository.findByUsername(username).orElse(null);
    }
}
```

**Step 4: 创建认证控制器**

```java
package com.contract.controller;

import com.contract.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");
        return ResponseEntity.ok(authService.login(username, password));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout() {
        return ResponseEntity.ok().build();
    }

    @GetMapping("/current")
    public ResponseEntity<Map<String, Object>> getCurrentUser(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.replace("Bearer ", "");
        String username = new com.contract.config.JwtTokenProvider().getUsernameFromToken(token);
        var user = authService.getCurrentUser(username);
        return ResponseEntity.ok(Map.of(
                "id", user.getId(),
                "username", user.getUsername(),
                "realName", user.getRealName()
        ));
    }
}
```

**Step 5: 创建安全配置**

```java
package com.contract.config;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtTokenProvider jwtTokenProvider;

    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .anyRequest().authenticated()
            )
            .addFilterBefore(new JwtAuthenticationFilter(jwtTokenProvider),
                org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
```

**Step 6: Commit**

```bash
git add backend/src/main/java/com/contract/
git commit -m "feat: add user authentication with JWT"
```

---

### Task 7: 实现合同管理模块

**Files:**
- Create: `backend/src/main/java/com/contract/entity/Contract.java`
- Create: `backend/src/main/java/com/contract/repository/ContractRepository.java`
- Create: `backend/src/main/java/com/contract/service/ContractService.java`
- Create: `backend/src/main/java/com/contract/controller/ContractController.java`

**Step 1: 创建合同实体**

```java
package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "contract")
public class Contract {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 50)
    private String contractNo;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(length = 50)
    private String type;

    @Column(length = 20)
    private String status = "draft";

    @Column(length = 200)
    private String partyA;

    @Column(length = 200)
    private String partyB;

    @Column(precision = 18, scale = 2)
    private BigDecimal amount;

    @Column(length = 10)
    private String currency = "CNY";

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Column(name = "file_url", length = 500)
    private String fileUrl;

    @Column(name = "created_by")
    private Long createdBy;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (contractNo == null) {
            contractNo = "CTR-" + System.currentTimeMillis();
        }
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
```

**Step 2: 创建合同服务**

```java
package com.contract.service;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ContractService {

    private final ContractRepository contractRepository;

    public Page<Contract> findAll(Pageable pageable) {
        return contractRepository.findAll(pageable);
    }

    public List<Contract> search(String keyword) {
        return contractRepository.searchByKeyword(keyword);
    }

    public Optional<Contract> findById(Long id) {
        return contractRepository.findById(id);
    }

    @Transactional
    public Contract create(Contract contract) {
        return contractRepository.save(contract);
    }

    @Transactional
    public Contract update(Long id, Contract contract) {
        Contract existing = contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("合同不存在"));
        existing.setTitle(contract.getTitle());
        existing.setType(contract.getType());
        existing.setPartyA(contract.getPartyA());
        existing.setPartyB(contract.getPartyB());
        existing.setAmount(contract.getAmount());
        existing.setCurrency(contract.getCurrency());
        existing.setStartDate(contract.getStartDate());
        existing.setEndDate(contract.getEndDate());
        existing.setContent(contract.getContent());
        return contractRepository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        contractRepository.deleteById(id);
    }

    @Transactional
    public Contract submit(Long id) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("合同不存在"));
        contract.setStatus("pending");
        return contractRepository.save(contract);
    }
}
```

**Step 3: 创建合同控制器**

```java
package com.contract.controller;

import com.contract.entity.Contract;
import com.contract.service.ContractService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractController {

    private final ContractService contractService;

    @GetMapping
    public ResponseEntity<Page<Contract>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(contractService.findAll(PageRequest.of(page, size)));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Contract>> search(@RequestParam String keyword) {
        return ResponseEntity.ok(contractService.search(keyword));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Contract> getById(@PathVariable Long id) {
        return contractService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Contract> create(@RequestBody Contract contract) {
        return ResponseEntity.ok(contractService.create(contract));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Contract> update(@PathVariable Long id, @RequestBody Contract contract) {
        return ResponseEntity.ok(contractService.update(id, contract));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        contractService.delete(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<Contract> submit(@PathVariable Long id) {
        return ResponseEntity.ok(contractService.submit(id));
    }
}
```

**Step 4: Commit**

```bash
git add backend/src/main/java/com/contract/
git commit -m "feat: add contract management module"
```

---

### Task 8: 前端 - 登录页面实现

**Files:**
- Create: `frontend/src/views/login/index.vue`
- Create: `frontend/src/api/auth.js`

**Step 1: 创建API封装**

```javascript
// src/api/auth.js
import axios from 'axios'

const request = axios.create({
  baseURL: '/api',
  timeout: 10000
})

request.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const login = (data) => request.post('/auth/login', data)
export const logout = () => request.post('/auth/logout')
export const getCurrentUser = () => request.get('/auth/current')

export default request
```

**Step 2: 创建登录页面**

```vue
<template>
  <div class="login-container">
    <div class="login-box">
      <h1 class="title">{{ $t('auth.login') }}</h1>
      <el-form ref="formRef" :model="form" :rules="rules" class="login-form">
        <el-form-item prop="username">
          <el-input
            v-model="form.username"
            :placeholder="$t('auth.username')"
            prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="form.password"
            :placeholder="$t('auth.password')"
            type="password"
            prefix-icon="Lock"
            @keyup.enter="handleLogin"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            :loading="loading"
            class="login-button"
            @click="handleLogin"
          >
            {{ $t('auth.login') }}
          </el-button>
        </el-form-item>
      </el-form>
      <div class="language-switch">
        <el-switch
          v-model="isEnglish"
          :active-text="'English'"
          :inactive-text="'中文'"
          @change="handleLanguageChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { login } from '@/api/auth'

const router = useRouter()
const { locale } = useI18n()
const authStore = useAuthStore()

const formRef = ref()
const loading = ref(false)
const isEnglish = ref(locale.value === 'en-US')

const form = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

async function handleLogin() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  try {
    const res = await login(form)
    await authStore.login(form.username, form.password)
    ElMessage.success('登录成功')
    router.push('/')
  } catch (error) {
    ElMessage.error(error.message || '登录失败')
  } finally {
    loading.value = false
  }
}

function handleLanguageChange(value) {
  locale.value = value ? 'en-US' : 'zh-CN'
  localStorage.setItem('locale', locale.value)
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
  width: 400px;
  padding: 40px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.title {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-size: 24px;
}

.login-form {
  margin-top: 20px;
}

.login-button {
  width: 100%;
}

.language-switch {
  margin-top: 20px;
  text-align: center;
}
</style>
```

**Step 3: Commit**

```bash
git add frontend/src/views/login/ frontend/src/api/
git commit -m "feat: add login page with i18n support"
```

---

### Task 9: 前端 - 主布局实现

**Files:**
- Create: `frontend/src/views/layout/index.vue`
- Create: `frontend/src/views/layout/components/Sidebar.vue`
- Create: `frontend/src/views/layout/components/Header.vue`

**Step 1: 创建主布局**

```vue
<template>
  <div class="layout-container">
    <Sidebar />
    <div class="main-container">
      <Header />
      <div class="content-wrapper">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'
</script>

<style scoped>
.layout-container {
  display: flex;
  min-height: 100vh;
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: #f5f7fa;
}
</style>
```

**Step 2: 创建侧边栏**

```vue
<template>
  <div class="sidebar">
    <div class="logo">
      <h2>合同管理系统</h2>
    </div>
    <el-menu
      :default-active="activeMenu"
      :router="true"
      class="sidebar-menu"
    >
      <el-menu-item index="/dashboard">
        <span>{{ $t('menu.dashboard') }}</span>
      </el-menu-item>
      <el-menu-item index="/contracts">
        <span>{{ $t('menu.contracts') }}</span>
      </el-menu-item>
      <el-menu-item index="/approval/todo">
        <span>{{ $t('menu.approval') }}</span>
      </el-menu-item>
      <el-menu-item index="/ai/review">
        <span>{{ $t('menu.aiAssistant') }}</span>
      </el-menu-item>
      <el-menu-item index="/system/users">
        <span>{{ $t('menu.system') }}</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style scoped>
.sidebar {
  width: 220px;
  background: #304156;
  min-height: 100vh;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #263445;
}

.logo h2 {
  color: white;
  font-size: 18px;
  margin: 0;
}

.sidebar-menu {
  border: none;
  background: transparent;
}

.sidebar-menu :deep(.el-menu-item) {
  color: #bfcbd9;
}

.sidebar-menu :deep(.el-menu-item:hover) {
  background: #263445;
}

.sidebar-menu :deep(.el-menu-item.is-active) {
  background: #409eff;
  color: white;
}
</style>
```

**Step 3: 创建头部**

```vue
<template>
  <div class="header">
    <div class="header-left">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item>{{ $t(`menu.${currentMenu}`) }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="header-right">
      <el-dropdown @command="handleCommand">
        <span class="user-info">
          <el-avatar :size="32">{{ userInfo.realName || userInfo.username }}</el-avatar>
          <span class="username">{{ userInfo.realName || userInfo.username }}</span>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="theme">
              {{ $t('system.theme') }}
            </el-dropdown-item>
            <el-dropdown-item command="language">
              {{ isEnglish ? '中文' : 'English' }}
            </el-dropdown-item>
            <el-dropdown-item command="logout">
              {{ $t('auth.logout') }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'

const route = useRoute()
const router = useRouter()
const { t, locale } = useI18n()
const authStore = useAuthStore()
const themeStore = useThemeStore()

const userInfo = computed(() => authStore.userInfo)
const isEnglish = computed(() => locale.value === 'en-US')

const currentMenu = computed(() => {
  const path = route.path
  if (path.startsWith('/contracts')) return 'contracts'
  if (path.startsWith('/approval')) return 'approval'
  if (path.startsWith('/ai')) return 'aiAssistant'
  if (path.startsWith('/system')) return 'system'
  return 'dashboard'
})

function handleCommand(command) {
  if (command === 'logout') {
    authStore.logout()
    router.push('/login')
  } else if (command === 'theme') {
    themeStore.toggleTheme()
    location.reload()
  } else if (command === 'language') {
    locale.value = isEnglish.value ? 'zh-CN' : 'en-US'
    localStorage.setItem('locale', locale.value)
  }
}
</script>

<style scoped>
.header {
  height: 60px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.username {
  margin-left: 8px;
}
</style>
```

**Step 4: Commit**

```bash
git add frontend/src/views/layout/
git commit -m "feat: add main layout with sidebar and header"
```

---

### Task 10: 前端 - 合同列表页面

**Files:**
- Create: `frontend/src/modules/contract/views/list.vue`
- Create: `frontend/src/modules/contract/api/index.js`

**Step 1: 创建合同API**

```javascript
// src/modules/contract/api/index.js
import request from '@/api/auth'

export const getContractList = (params) => request.get('/contracts', { params })
export const getContractById = (id) => request.get(`/contracts/${id}`)
export const createContract = (data) => request.post('/contracts', data)
export const updateContract = (id, data) => request.put(`/contracts/${id}`, data)
export const deleteContract = (id) => request.delete(`/contracts/${id}`)
export const submitContract = (id) => request.post(`/contracts/${id}/submit`)
export const searchContracts = (keyword) => request.get('/contracts/search', { params: { keyword } })
```

**Step 2: 创建合同列表页面**

```vue
<template>
  <div class="contract-list">
    <div class="toolbar">
      <el-button type="primary" @click="handleCreate">
        {{ $t('common.add') }}
      </el-button>
      <el-input
        v-model="searchKeyword"
        :placeholder="$t('common.search')"
        style="width: 300px; margin-left: 10px"
        @keyup.enter="handleSearch"
      >
        <template #append>
          <el-button :icon="Search" @click="handleSearch" />
        </template>
      </el-input>
    </div>

    <el-table :data="tableData" v-loading="loading" style="margin-top: 20px">
      <el-table-column prop="contractNo" :label="$t('contract.no')" width="180" />
      <el-table-column prop="title" :label="$t('contract.title')" />
      <el-table-column prop="type" :label="$t('contract.type')" width="120" />
      <el-table-column prop="status" :label="$t('contract.status')" width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">
            {{ $t(`contract.${row.status}`) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="partyA" :label="$t('contract.partyA')" width="150" />
      <el-table-column prop="partyB" :label="$t('contract.partyB')" width="150" />
      <el-table-column prop="amount" :label="$t('contract.amount')" width="120">
        <template #default="{ row }">
          {{ formatCurrency(row.amount, row.currency) }}
        </template>
      </el-table-column>
      <el-table-column :label="$t('common.edit')" width="150" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="handleView(row)">
            {{ $t('common.edit') }}
          </el-button>
          <el-button link type="danger" @click="handleDelete(row)">
            {{ $t('common.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      v-model:current-page="pagination.page"
      v-model:page-size="pagination.size"
      :total="pagination.total"
      :page-sizes="[10, 20, 50]"
      layout="total, sizes, prev, pager, next"
      style="margin-top: 20px; justify-content: flex-end"
      @size-change="fetchData"
      @current-change="fetchData"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
import { getContractList, deleteContract } from '../api'

const router = useRouter()
const { t, n } = useI18n()

const loading = ref(false)
const searchKeyword = ref('')
const tableData = ref([])

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

async function fetchData() {
  loading.value = true
  try {
    const params = { page: pagination.page - 1, size: pagination.size }
    if (searchKeyword.value) {
      const res = await searchContracts(searchKeyword.value)
      tableData.value = res.content || res
      pagination.total = res.totalElements || res.length
    } else {
      const res = await getContractList(params)
      tableData.value = res.content || res
      pagination.total = res.totalElements || 0
    }
  } catch (error) {
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
}

function handleCreate() {
  router.push('/contracts/create')
}

function handleView(row) {
  router.push(`/contracts/${row.id}`)
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm('确定删除该合同吗？', '提示', {
      type: 'warning'
    })
    await deleteContract(row.id)
    ElMessage.success('删除成功')
    fetchData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

function handleSearch() {
  pagination.page = 1
  fetchData()
}

function getStatusType(status) {
  const types = {
    draft: 'info',
    pending: 'warning',
    approved: 'success',
    rejected: 'danger',
    completed: 'success',
    archived: 'info'
  }
  return types[status] || 'info'
}

function formatCurrency(amount, currency) {
  if (!amount) return '-'
  return new Intl.NumberFormat(currency === 'USD' ? 'en-US' : 'zh-CN', {
    style: 'currency',
    currency: currency || 'CNY'
  }).format(amount)
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.contract-list {
  background: white;
  padding: 20px;
  border-radius: 4px;
}

.toolbar {
  display: flex;
  align-items: center;
}
</style>
```

**Step 3: Commit**

```bash
git add frontend/src/modules/contract/
git commit -m "feat: add contract list page"
```

---

### Task 11: 前端 - 审批中心实现

**Files:**
- Create: `frontend/src/modules/approval/views/todo.vue`
- Create: `frontend/src/modules/approval/api/index.js`

**Step 1: 创建审批API**

```javascript
// src/modules/approval/api/index.js
import request from '@/api/auth'

export const getTodoList = (params) => request.get('/approval/todo', { params })
export const getDoneList = (params) => request.get('/approval/done', { params })
export const getApprovalDetail = (id) => request.get(`/approval/${id}`)
export const approve = (id, data) => request.post(`/approval/${id}/approve`, data)
export const reject = (id, data) => request.post(`/approval/${id}/reject`, data)
export const transfer = (id, data) => request.post(`/approval/${id}/transfer`, data)
```

**Step 2: 创建待办任务页面**

```vue
<template>
  <div class="approval-todo">
    <el-tabs v-model="activeTab" @tab-change="handleTabChange">
      <el-tab-pane :label="$t('approval.todo')" name="todo">
        <el-table :data="tableData" v-loading="loading" style="margin-top: 20px">
          <el-table-column prop="title" :label="$t('contract.title')" />
          <el-table-column prop="processName" label="流程名称" width="150" />
          <el-table-column prop="currentNode" label="当前节点" width="120" />
          <el-table-column prop="initiator" label="发起人" width="100" />
          <el-table-column prop="createdAt" label="创建时间" width="180">
            <template #default="{ row }">
              {{ formatDate(row.createdAt) }}
            </template>
          </el-table-column>
          <el-table-column :label="$t('common.edit')" width="200" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" size="small" @click="handleApprove(row)">
                {{ $t('approval.approve') }}
              </el-button>
              <el-button type="danger" size="small" @click="handleReject(row)">
                {{ $t('approval.reject') }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <el-tab-pane :label="$t('approval.done')" name="done">
        <el-table :data="tableData" v-loading="loading" style="margin-top: 20px">
          <el-table-column prop="title" :label="$t('contract.title')" />
          <el-table-column prop="processName" label="流程名称" width="150" />
          <el-table-column prop="result" label="审批结果" width="100">
            <template #default="{ row }">
              <el-tag :type="row.result === 'approved' ? 'success' : 'danger'">
                {{ row.result === 'approved' ? '通过' : '驳回' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createdAt" label="审批时间" width="180" />
        </el-table>
      </el-tab-pane>
    </el-tabs>

    <el-pagination
      v-model:current-page="pagination.page"
      v-model:page-size="pagination.size"
      :total="pagination.total"
      layout="total, prev, pager, next"
      style="margin-top: 20px; justify-content: flex-end"
      @current-change="fetchData"
    />

    <el-dialog v-model="dialogVisible" title="审批处理" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item :label="$t('approval.opinion')">
          <el-input
            v-model="form.opinion"
            type="textarea"
            :rows="4"
            :placeholder="$t('approval.opinion')"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" @click="handleSubmit">{{ $t('common.confirm') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { getTodoList, getDoneList, approve, reject } from '../api'

const { t } = useI18n()

const activeTab = ref('todo')
const loading = ref(false)
const tableData = ref([])
const dialogVisible = ref(false)
const currentRow = ref(null)
const actionType = ref('')

const form = reactive({
  opinion: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

async function fetchData() {
  loading.value = true
  try {
    const api = activeTab.value === 'todo' ? getTodoList : getDoneList
    const res = await api({ page: pagination.page - 1, size: pagination.size })
    tableData.value = res.content || res
    pagination.total = res.totalElements || 0
  } catch (error) {
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
}

function handleTabChange() {
  pagination.page = 1
  fetchData()
}

function handleApprove(row) {
  currentRow.value = row
  actionType.value = 'approve'
  dialogVisible.value = true
}

function handleReject(row) {
  currentRow.value = row
  actionType.value = 'reject'
  dialogVisible.value = true
}

async function handleSubmit() {
  try {
    if (actionType.value === 'approve') {
      await approve(currentRow.value.id, { opinion: form.opinion })
      ElMessage.success('审批通过')
    } else {
      await reject(currentRow.value.id, { opinion: form.opinion })
      ElMessage.success('已驳回')
    }
    dialogVisible.value = false
    form.opinion = ''
    fetchData()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

function formatDate(date) {
  if (!date) return '-'
  return new Date(date).toLocaleString()
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.approval-todo {
  background: white;
  padding: 20px;
  border-radius: 4px;
}
</style>
```

**Step 3: Commit**

```bash
git add frontend/src/modules/approval/
git commit -m "feat: add approval center module"
```

---

### Task 12: 前端 - AI助手模块

**Files:**
- Create: `frontend/src/modules/ai-assistant/views/review.vue`
- Create: `frontend/src/modules/ai-assistant/api/index.js`

**Step 1: 创建AI API**

```javascript
// src/modules/ai-assistant/api/index.js
import request from '@/api/auth'

export const reviewContract = (data) => request.post('/ai/review', data)
export const getReviewResult = (contractId) => request.get(`/ai/review/${contractId}`)
export const getReviewHistory = (params) => request.get('/ai/history', { params })
```

**Step 2: 创建AI审核页面**

```vue
<template>
  <div class="ai-review">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>{{ $t('ai.review') }}</span>
        </div>
      </template>

      <el-form :model="form" label-width="120px">
        <el-form-item :label="$t('contract.no')">
          <el-input v-model="form.contractNo" placeholder="请输入合同编号" />
        </el-form-item>
        <el-form-item :label="$t('contract.content')">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="10"
            :placeholder="$t('contract.content')"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="handleReview">
            {{ $t('ai.review') }}
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card v-if="result" style="margin-top: 20px">
      <template #header>
        <div class="card-header">
          <span>{{ $t('ai.riskAnalysis') }}</span>
          <el-tag :type="getRiskType(result.riskLevel)">
            {{ $t(`ai.${result.riskLevel}`) }}
          </el-tag>
        </div>
      </template>

      <div v-if="result.issues && result.issues.length > 0">
        <el-alert
          v-for="(issue, index) in result.issues"
          :key="index"
          :title="issue.title"
          :type="issue.severity === 'high' ? 'error' : issue.severity === 'medium' ? 'warning' : 'info'"
          style="margin-bottom: 10px"
          show-icon
        >
          <template #default>
            <p>{{ issue.description }}</p>
          </template>
        </el-alert>
      </div>

      <el-divider v-if="result.suggestions" />

      <div v-if="result.suggestions">
        <h4>{{ $t('ai.suggestions') }}</h4>
        <div class="suggestions-content">
          {{ result.suggestions }}
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { reviewContract } from '../api'

const { t } = useI18n()

const loading = ref(false)
const result = ref(null)

const form = reactive({
  contractNo: '',
  content: ''
})

async function handleReview() {
  if (!form.content) {
    ElMessage.warning('请输入合同内容')
    return
  }

  loading.value = true
  try {
    const res = await reviewContract(form)
    result.value = res
    ElMessage.success('审核完成')
  } catch (error) {
    ElMessage.error('审核失败')
  } finally {
    loading.value = false
  }
}

function getRiskType(level) {
  const types = {
    high: 'danger',
    medium: 'warning',
    low: 'success'
  }
  return types[level] || 'info'
}
</script>

<style scoped>
.ai-review {
  background: white;
  padding: 20px;
  border-radius: 4px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.suggestions-content {
  padding: 15px;
  background: #f5f7fa;
  border-radius: 4px;
  white-space: pre-wrap;
  line-height: 1.6;
}
</style>
```

**Step 3: Commit**

```bash
git add frontend/src/modules/ai-assistant/
git commit -m "feat: add AI assistant module"
```

---

### Task 13: 前端 - 系统管理模块

**Files:**
- Create: `frontend/src/modules/system/views/users.vue`
- Create: `frontend/src/modules/system/views/roles.vue`
- Create: `frontend/src/modules/system/views/config.vue`

**Step 1: 创建用户管理页面**

```vue
<template>
  <div class="system-users">
    <div class="toolbar">
      <el-button type="primary" @click="handleAdd">
        {{ $t('common.add') }}
      </el-button>
    </div>

    <el-table :data="tableData" v-loading="loading" style="margin-top: 20px">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="username" :label="$t('auth.username')" />
      <el-table-column prop="realName" label="姓名" />
      <el-table-column prop="email" label="邮箱" />
      <el-table-column prop="mobile" label="手机" />
      <el-table-column prop="status" :label="$t('contract.status')" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">
            {{ row.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="$t('common.edit')" width="150" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="handleEdit(row)">
            {{ $t('common.edit') }}
          </el-button>
          <el-button link type="danger" @click="handleDelete(row)">
            {{ $t('common.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      v-model:current-page="pagination.page"
      :total="pagination.total"
      layout="total, prev, pager, next"
      style="margin-top: 20px; justify-content: flex-end"
      @current-change="fetchData"
    />

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="姓名">
          <el-input v-model="form.realName" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="form.email" />
        </el-form-item>
        <el-form-item label="手机">
          <el-input v-model="form.mobile" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="1">启用</el-radio>
            <el-radio :value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" @click="handleSubmit">{{ $t('common.save') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getUserList, createUser, updateUser, deleteUser } from '../api'

const { t } = useI18n()

const loading = ref(false)
const tableData = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const currentId = ref(null)

const pagination = reactive({
  page: 1,
  total: 0
})

const form = reactive({
  username: '',
  realName: '',
  email: '',
  mobile: '',
  status: 1
})

const dialogTitle = computed(() => isEdit.value ? '编辑用户' : '新增用户')

async function fetchData() {
  loading.value = true
  try {
    const res = await getUserList({ page: pagination.page - 1, size: 10 })
    tableData.value = res.content || res
    pagination.total = res.totalElements || 0
  } catch (error) {
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
}

function handleAdd() {
  isEdit.value = false
  Object.assign(form, { username: '', realName: '', email: '', mobile: '', status: 1 })
  dialogVisible.value = true
}

function handleEdit(row) {
  isEdit.value = true
  currentId.value = row.id
  Object.assign(form, row)
  dialogVisible.value = true
}

async function handleSubmit() {
  try {
    if (isEdit.value) {
      await updateUser(currentId.value, form)
      ElMessage.success('更新成功')
    } else {
      await createUser(form)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    fetchData()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm('确定删除该用户吗？', '提示', { type: 'warning' })
    await deleteUser(row.id)
    ElMessage.success('删除成功')
    fetchData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.system-users {
  background: white;
  padding: 20px;
  border-radius: 4px;
}

.toolbar {
  display: flex;
}
</style>
```

**Step 2: 创建系统配置页面**

```vue
<template>
  <div class="system-config">
    <el-card>
      <template #header>
        <span>{{ $t('system.theme') }}</span>
      </template>
      <el-form label-width="120px">
        <el-form-item label="当前主题">
          <el-radio-group v-model="currentTheme" @change="handleThemeChange">
            <el-radio value="element-plus">Element Plus</el-radio>
            <el-radio value="ant-design-vue">Ant Design Vue</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card style="margin-top: 20px">
      <template #header>
        <span>语言设置</span>
      </template>
      <el-form label-width="120px">
        <el-form-item label="界面语言">
          <el-select v-model="currentLocale" @change="handleLocaleChange">
            <el-option value="zh-CN" label="中文" />
            <el-option value="en-US" label="English" />
          </el-select>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/stores/theme'

const { locale } = useI18n()
const themeStore = useThemeStore()

const currentTheme = ref(themeStore.currentTheme)
const currentLocale = ref(locale.value)

function handleThemeChange(value) {
  themeStore.setTheme(value)
  location.reload()
}

function handleLocaleChange(value) {
  locale.value = value
  localStorage.setItem('locale', value)
}
</script>

<style scoped>
.system-config {
  background: white;
  padding: 20px;
  border-radius: 4px;
}
</style>
```

**Step 3: Commit**

```bash
git add frontend/src/modules/system/
git commit -m "feat: add system management module"
```

---

## 实施检查清单

- [x] 阶段一：项目基础设施搭建
  - [x] Task 1: 初始化前端项目结构
  - [x] Task 2: 配置多语言系统
  - [x] Task 3: 配置Pinia状态管理和主题系统
  - [x] Task 4: 配置路由系统
  - [x] Task 5: 创建后端项目基础结构

- [ ] 阶段二：核心功能实现
  - [x] Task 6: 实现用户认证模块
  - [x] Task 7: 实现合同管理模块
  - [x] Task 8: 前端 - 登录页面实现
  - [x] Task 9: 前端 - 主布局实现
  - [x] Task 10: 前端 - 合同列表页面
  - [x] Task 11: 前端 - 审批中心实现
  - [x] Task 12: 前端 - AI助手模块
  - [x] Task 13: 前端 - 系统管理模块

- [ ] 阶段三：集成与部署
  - [ ] Flowable流程引擎集成
  - [ ] AI智能审核服务集成
  - [ ] 电子签章接口预留
  - [ ] SSO集成预留
  - [ ] 部署与测试

---

**文档版本**: v1.0
**创建日期**: 2026-02-27
