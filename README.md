# ContractMasterPro

<p align="center">
  <img src="frontend/public/logo.svg" alt="ContractMasterPro Logo" width="120" />
</p>

<p align="center">
  <a href="https://github.com/TG-and/ContractMasterPro/releases">
    <img src="https://img.shields.io/github/release/TG-and/ContractMasterPro.svg" alt="Latest Release" />
  </a>
  <a href="https://github.com/TG-and/ContractMasterPro/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/TG-and/ContractMasterPro.svg" alt="License" />
  </a>
  <a href="https://github.com/TG-and/ContractMasterPro/stargazers">
    <img src="https://img.shields.io/github/stars/TG-and/ContractMasterPro.svg" alt="Stars" />
  </a>
  <a href="https://github.com/TG-and/ContractMasterPro/network">
    <img src="https://img.shields.io/github/forks/TG-and/ContractMasterPro.svg" alt="Forks" />
  </a>
</p>

> Enterprise Contract Management System with Flowable Workflow Engine

## Overview

ContractMasterPro is a comprehensive enterprise contract management system built with Spring Boot and Vue.js. It provides complete contract lifecycle management, approval workflows, role-based access control, and powerful reporting capabilities.

## Features

### Core Functionality
- **Contract Management** - Full CRUD operations, version control, and document management
- **Contract Templates** - Reusable templates for common contract types
- **Approval Workflows** - Multi-level approval processes with Flowable BPMN engine
- **Workflow Designer** - Visual drag-and-drop workflow designer with Vue Flow

### System Management
- **User Management** - Create, edit, and manage system users
- **Role Management** - Define roles with specific permissions
- **Menu Management** - Configure menu access control
- **Department Management** - Organizational structure management
- **Operation Logs** - Complete audit trail of all operations
- **System Configuration** - Flexible system settings

### Additional Features
- **Message Notifications** - In-app notifications for approvals and updates
- **AI Contract Review** - AI-powered contract analysis
- **Reports & Analytics** - Contract statistics and trend analysis
- **Report Designer** - Custom report builder with drag-and-drop
- **Personal Center** - Profile management, password change, login history

## Tech Stack

### Backend
- **Framework**: Spring Boot 3.2
- **Workflow Engine**: Flowable 6.8
- **Security**: Spring Security + JWT
- **Database**: H2 (dev) / PostgreSQL (prod)
- **ORM**: Spring Data JPA

### Frontend
- **Framework**: Vue 3 (Composition API)
- **UI Library**: Element Plus + Arco Design
- **State Management**: Pinia
- **Workflow Designer**: Vue Flow
- **Charts**: ECharts
- **Internationalization**: vue-i18n
- **Build Tool**: Vite

## Quick Start

### Prerequisites
- JDK 17+
- Node.js 18+
- Maven 3.8+

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will start at: http://localhost:8080

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at: http://localhost:3005

### Default Accounts

| Role | Username | Password | Description |
|------|----------|----------|-------------|
| Administrator | admin | admin123 | Full system access |
| Legal | legal | legal123 | Legal review permissions |
| Business | business | business123 | Business contract management |
| Finance | finance | finance123 | Financial approval permissions |

## Project Structure

```
contract-management-system/
├── backend/                    # Spring Boot Backend
│   ├── src/main/java/com/contract/
│   │   ├── config/          # Configuration classes
│   │   ├── controller/      # REST API controllers
│   │   ├── entity/          # JPA entities
│   │   ├── repository/      # Data repositories
│   │   ├── service/         # Business logic
│   │   └── listener/        # Flowable event listeners
│   └── src/main/resources/
│       └── processes/       # BPMN workflow files
│
├── frontend/                 # Vue 3 Frontend
│   ├── src/
│   │   ├── api/            # API integrations
│   │   ├── modules/        # Feature modules
│   │   ├── router/         # Vue Router config
│   │   ├── stores/         # Pinia stores
│   │   ├── utils/          # Utility functions
│   │   └── views/           # Page components
│   └── public/             # Static assets
│
├── docs/                    # Documentation
│   └── PRD.md              # Product requirements
│
└── tests/                   # E2E tests
    └── e2e/               # Playwright test cases
```

## API Documentation

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/current` - Get current user

### Contracts
- `GET /api/contracts` - List contracts (paginated)
- `POST /api/contracts` - Create contract
- `GET /api/contracts/{id}` - Get contract details
- `PUT /api/contracts/{id}` - Update contract
- `DELETE /api/contracts/{id}` - Delete contract

### Workflow
- `GET /api/workflow/process-definitions` - List process definitions
- `POST /api/workflow/process-definitions/deploy` - Deploy process
- `GET /api/workflow/instances` - List process instances
- `GET /api/workflow/tasks` - List tasks

### System
- `GET /api/system/users` - List users
- `GET /api/system/roles` - List roles
- `GET /api/system/menus` - List menus
- `GET /api/system/logs` - List operation logs

## Workflow Designer

The system includes a visual workflow designer built with Vue Flow. You can:

1. Create new workflows with drag-and-drop
2. Add various node types (start, end, user tasks, gateways)
3. Configure assignment rules for each node
4. Deploy workflows directly to the Flowable engine

## Testing

Run E2E tests with Playwright:

```bash
# Install dependencies
cd tests
npm install

# Run all tests
npx playwright test

# Run specific test file
npx playwright test e2e/contract.spec.js
```

## Security

- JWT-based authentication
- Role-based access control (RBAC)
- Menu-level permission control
- Button-level permission control
- Complete operation audit logging

## internationalization

The system supports multiple languages:
- 简体中文 (Simplified Chinese)
- English

Language can be changed in System Settings.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Spring Boot](https://spring.io/projects/spring-boot)
- [Flowable](https://flowable.com/)
- [Vue.js](https://vuejs.org/)
- [Element Plus](https://element-plus.org/)
- [Vue Flow](https://vueflow.dev/)

---

<p align="center">Made with ❤️ by ContractMasterPro Team</p>
