# 全球化（i18n / 币种 / 时区）开发与扩展指南

本文件说明 ContractMasterPro 的多语言、多币种、多时区实现方式，以及**新增语言 / 币种 / 时区**的标准步骤。

## 1. 前端多语言（vue-i18n）

### 1.1 目录结构

```
frontend/src/locales/
  index.js              # 语言注册中心：messages / LOCALES / elementLocales / normalizeLocale
  utils.js              # deepMerge / mergeLocaleModules
  zh-CN/
    index.js            # 自动装载本目录下所有模块文件（import.meta.glob）
    common.js           # 通用文案（按钮、状态、提示）—— 全站共用
    menu.js             # 菜单/侧边栏名称
    nav.js              # 布局/顶栏/导航
    auth.js             # 登录/认证
    dashboard.js        # 工作台
    contract.js         # 合同业务
    template.js         # 合同模板
    approval.js         # 审批中心
    workflow.js         # 流程管理
    report.js           # 报表
    system.js           # 系统管理（含 dept / role）
    ai.js               # AI 助手
    message.js          # 消息中心
    platform.js         # 平台管理（设计器/列表配置器）
    currency.js         # 币种管理
    ...
  en-US/
    index.js
    （与 zh-CN 同名的模块文件）
```

每个语言目录下的 `index.js` 使用 `import.meta.glob(['./*.js', '!./index.js'])` **自动装载**同目录所有模块文件，
因此**新增一个模块文件无需修改任何索引**。

### 1.2 页面中使用

- 模板：`{{ $t('contract.title') }}`（`main.js` 中已开启 `globalInjection: true`，无需引入）
- `<script setup>`：
  ```js
  import { useI18n } from 'vue-i18n'
  const { t, locale } = useI18n()
  const label = computed(() => t('contract.title'))
  ```
- 动态拼接一律用具名插值，不要做字符串拼接：
  ```js
  t('approval.daysAgo', { days: 3 })
  ```

### 1.3 状态枚举

不要改动后端返回的枚举值（如 `draft`），只做展示映射：

```js
const statusText = (s) => t('contract.status.' + s)
```

### 1.4 新增一种语言（例如日语 ja-JP）

1. 复制 `frontend/src/locales/en-US/` 为 `frontend/src/locales/ja-JP/`，翻译各模块文件（键名保持不变）。
2. 在 `frontend/src/locales/index.js` 中：
   - `import jaJP from './ja-JP'`，并加入 `messages`；
   - 在 `LOCALES` 中追加 `{ value: 'ja-JP', label: '日本語', shortLabel: 'JA' }`；
   - 在 `elementLocales` 中登记 Element Plus 语言包：
     `import elementJa from 'element-plus/es/locale/lang/ja'`，加入 `'ja-JP': elementJa`。
3. 后端：在 `platform-common/src/main/resources/` 增加 `messages_ja_JP.properties`，并在
   `platform-common/.../config/LocaleConfig.java` 的 `setSupportedLocales` 中加入 `Locale.JAPANESE`。
4. 无需改动任何页面代码。

### 1.5 Element Plus 自身文案

`App.vue` 通过 `<el-config-provider :locale="localeStore.elementLocale">` 包裹全站，
切换语言时 Element Plus 的分页、日期选择器、表格空数据等文案会同步切换。

## 2. 多币种

- 主数据：`sys_currency`（`platform-system`），字段 `code / name / symbol / decimals / enabled / sortOrder`。
  接口：`GET /api/system/currencies`、`GET /api/system/currencies/enabled`、`POST/PUT/DELETE /api/system/currencies`。
  UI：系统设置 → 币种管理（`@platform/components/currency/CurrencyManager.vue`）。
- 合同：`contract.currency` 保存 ISO 4217 代码。
- 展示：统一使用 `@/utils/format` 的 `formatCurrency(amount, currencyCode, locale)`，
  不要在各页面自行 `toLocaleString`。
- 统计：金额一律**按币种分组**，禁止把不同币种直接相加。后端提供
  `GET /api/contracts/stats-by-currency`（每组返回 count / totalAmount / averageAmount / maxAmount / minAmount）。

## 3. 多时区

- 偏好：`sys_user.timezone`（IANA 时区，如 `Asia/Shanghai`），通过
  `PUT /api/system/profile/preferences` 保存。
- 展示：统一使用 `@/utils/format` 的 `formatDateTime(input, { locale, timezone, type })`；
  时区清单见 `COMMON_TIMEZONES`。
- 后端返回的时间视为服务器本地时间/UTC，前端按用户时区在展示层转换，不改动存储值。

## 4. 后端消息本地化

- 文案文件：`platform-common/src/main/resources/messages.properties`（兜底）、
  `messages_zh_CN.properties`、`messages_en_US.properties`。
- 语言解析：`platform-common/.../config/LocaleConfig.java` 注册 `AcceptHeaderLocaleResolver`，
  默认 `zh-CN`，支持 `zh-CN` / `en-US`。
- 统一响应体 `ApiResponse` 的默认 message、`GlobalExceptionHandler`、`PermissionInterceptor`
  均通过 `MessageSourceHolder.get(key, args...)` 按 `Accept-Language` 本地化。
- 前端 `axios` 请求拦截器自动携带当前语言的 `Accept-Language` 头。
- 新增文案：同时在两个语言文件中添加同名 key，代码中调用 `MessageSourceHolder.get("your.key")`。
