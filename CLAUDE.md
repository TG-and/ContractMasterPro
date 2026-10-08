# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ContractMasterPro** - Enterprise Contract Management System with Flowable Workflow Engine

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Vue 3 + Element Plus + Vite + Pinia |
| Backend | Spring Boot 3.2 + Flowable 6.8 + Spring Security + JWT |
| Database | H2 (dev) / PostgreSQL (prod) |
| Workflow | Flowable BPMN Engine 6.8 |

## Architecture

### Backend Structure (`backend/src/main/java/com/contract/`)

```
├── controller/     # REST API endpoints
├── service/        # Business logic
├── repository/     # Data access (JPA)
├── entity/         # JPA entities
├── dto/            # Data transfer objects
├── config/         # Security, CORS, Flowable config
├── listener/       # Flowable task/process listeners
├── aspect/         # AOP aspects (logging)
├── exception/      # Custom exceptions
└── interceptor/    # JWT auth interceptor
```

### Frontend Structure (`frontend/src/`)

```
├── modules/        # Feature modules (contracts, workflow, system, etc.)
├── views/         # Page components
├── components/    # Shared components
├── stores/        # Pinia state management
├── router/        # Vue Router config
├── api/           # API client modules
├── services/      # Business services
├── i18n/          # Internationalization
└── themes/        # UI theme configs
```

### Module Organization (Frontend)

Each feature module under `modules/` is self-contained:
- `modules/contracts/` - Contract CRUD, templates, library
- `modules/workflow/` - BPMN designer, process definitions, business-flow config
- `modules/system/` - Users, roles, departments, menus, logs
- `modules/approval/` - Approval center (todo, done, submit)
- `modules/dashboard/` - Dashboard statistics
- `modules/reports/` - Reports and analytics

## Commands

### Backend
```bash
cd backend
mvn clean install              # Build
mvn spring-boot:run           # Run (port 8080)
java -jar target/*.jar        # Run packaged JAR
```

### Frontend
```bash
cd frontend
npm install                   # Install dependencies
npm run dev                   # Dev server (port 3005)
npm run build                 # Production build
```

### Running Services
```bash
# Backend must run on port 8080
# Frontend dev proxy: /api/* → http://localhost:8080/api/*

# Default login: admin / admin123
```

## Key Patterns

### Backend API Response
```java
// Controller returns ResponseEntity with standard structure
return ResponseEntity.ok(result);

// JWT auth via Authorization header: Bearer <token>
```

### Frontend API Calls
```javascript
// Use withMockBackup pattern for API with fallback mock
import { getContracts } from '@/modules/contracts/api'

// Or direct request
import request from '@/utils/request'
request.get('/api/contracts')
```

### Workflow Integration
- BusinessFlow entity maps `businessKey` → `processDefinitionId`
- Contract approval uses Flowable runtime API to start/process instances
- Task listeners update contract status on completion

## Project-Specific Rules

### 必须使用 Agent Teams

所有功能开发必须通过 Agent Teams 执行，禁止直接在主会话实现功能代码。

| 任务类型 | 优先使用 Team | 原因 |
|---------|-------------|------|
| 页面+API同时开发 | fullstack-team | 减少上下文切换 |
| 纯前端修改 | frontend-team | 专注UI |
| 纯后端开发 | backend-team | 专注业务逻辑 |
| 流程相关 | workflow-team | 需Flowable专业知识 |
| 测试+验证 | test-team | 专业测试视角 |

### Agent Teams 成员

| Team | 成员 | 职责 |
|------|------|------|
| fullstack-team | fullstack-dev | 端到端功能开发 |
| frontend-team | frontend-dev | Vue组件、页面开发 |
| backend-team | backend-dev | Spring Boot API开发 |
| workflow-team | workflow-specialist | Flowable流程引擎 |
| test-team | qa-engineer | 功能测试验证 |

### Superpowers Skills 使用流程

1. **收到开发任务** → `Skill: superpowers:brainstorming` 分析需求
2. **制定计划** → `Skill: superpowers:writing-plans` 创建计划
3. **执行实现** → `Skill: superpowers:test-driven-development` 开发
4. **验证完成** → `Skill: superpowers:verification-before-completion` 验证
5. **代码审查** → `Skill: superpowers:requesting-code-review` Review

### 快捷命令

| 命令 | 说明 |
|------|------|
| `/agent team fullstack-team <任务>` | 全栈任务 |
| `/agent team frontend-team <任务>` | 前端任务 |
| `/agent team backend-team <任务>` | 后端任务 |
| `/agent team workflow-team <任务>` | 流程任务 |

## File Locations

- Teams配置：`~/.claude/teams/contract-management.json`
- 任务列表：`~/.claude/tasks/`
- 项目记忆：`~/.claude/projects/-Users-tonygong-Documents-contract-management-system/memory/`
