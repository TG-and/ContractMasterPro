# 企业管理系统UI设计规范

> **日期**: 2026-03-22
> **版本**: 1.0.0
> **状态**: 已批准

---

## 一、设计原则

1. **简洁专业** - 界面干净整洁，信息层次分明
2. **高效直观** - 操作路径短，反馈即时
3. **统一一致** - 全站风格统一，交互一致
4. **灵活可扩展** - 支持主题切换，组件可复用

---

## 二、主题系统

### 2.1 预置主题

| 主题名称 | 主色 | 浅主色 | 风格描述 |
|---------|------|--------|---------|
| **科技蓝（默认）** | #135bec | rgba(19,91,236,0.1) | 专业、科技感，通用企业 |
| **商务绿** | #2e7d32 | rgba(46,125,50,0.1) | 稳重、环保，金融/环保行业 |
| **活力橙** | #f57c00 | rgba(245,124,0,0.1) | 温暖、活力，电商/零售 |
| **极简紫** | #7c4dff | rgba(124,77,255,0.1) | 优雅、现代，创意/科技 |
| **深空暗色** | #6366f1 | rgba(99,102,241,0.1) | 暗色系、护眼，长时间使用 |

### 2.2 语义色（所有主题通用）

| 用途 | 色值 | 说明 |
|------|------|------|
| 成功 | #67c23a | 操作成功、正常状态 |
| 警告 | #e6a23c | 警告提示、需要关注 |
| 危险 | #f56c6c | 错误、删除、危险操作 |
| 信息 | #909399 | 信息提示、低优先级 |
| 链接 | 主色 | 可点击文字 |

### 2.3 文字色

| 用途 | 浅色主题 | 深色主题 |
|------|---------|---------|
| 主要文字 | #303133 | #f5f7fa |
| 次要文字 | #606266 | #c0c4cc |
| 占位符文字 | #c0c4cc | #606266 |
| 禁用文字 | #c0c4cc | #606266 |

### 2.4 背景色

| 用途 | 浅色主题 | 深色主题 |
|------|---------|---------|
| 页面背景 | #f5f7fa | #0d1117 |
| 侧边栏背景 | #ffffff | #161b22 |
| 卡片背景 | #ffffff | #1c2128 |
| 表格斑马纹 | #fafafa | #161b22 |
| 边框 | #e4e7ed | #30363d |

---

## 三、设计基础

### 3.1 字体

```css
--font-family: 'Inter', 'Chinese', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-size-xs: 12px;
--font-size-sm: 13px;
--font-size-base: 14px;
--font-size-lg: 16px;
--font-size-xl: 18px;
--font-size-2xl: 20px;
```

### 3.2 字体粗细

| 名称 | 值 | 用途 |
|------|------|------|
| 常规 | 400 | 正文文字 |
| 中等 | 500 | 菜单、按钮 |
| 半粗 | 600 | 标题 |
| 加粗 | 700 | 重要标题 |

### 3.3 间距系统

基于 4px 网格：

| 名称 | 值 | 用途 |
|------|------|------|
| xs | 4px | 紧凑间距 |
| sm | 8px | 组件内间距 |
| md | 12px | 表单项间距 |
| lg | 16px | 区块间距 |
| xl | 24px | 页面内间距 |
| 2xl | 32px | 区块间间距 |

### 3.4 圆角

| 名称 | 值 | 用途 |
|------|------|------|
| none | 0 | 无圆角 |
| sm | 4px | 输入框、按钮 |
| md | 8px | 卡片、弹窗 |
| lg | 12px | 大卡片 |
| full | 9999px | 圆形、胶囊按钮 |

### 3.5 阴影

```css
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 4px 12px rgba(0,0,0,0.1);
--shadow-lg: 0 8px 24px rgba(0,0,0,0.15);
--shadow-menu: 0 4px 16px rgba(0,0,0,0.12);
```

---

## 四、布局规范

### 4.1 页面布局

```
┌─────────────────────────────────────────────┐
│                  头部 60px                   │
├────────┬────────────────────────────────────┤
│        │                                    │
│ 侧边栏  │           内容区                   │
│ 64px/  │         padding: 24px             │
│ 240px  │                                    │
│        │                                    │
│        │                                    │
└────────┴────────────────────────────────────┘
```

### 4.2 尺寸规范

| 元素 | 尺寸 |
|------|------|
| 侧边栏宽度（收起） | 64px |
| 侧边栏宽度（展开） | 240px |
| 头部高度 | 60px |
| 侧边栏图标大小 | 20px × 20px |
| 菜单浮窗最小宽度 | 180px |
| 内容区内边距 | 24px |
| 卡片间距 | 16px |

---

## 五、侧边栏菜单

### 5.1 交互模式

- **收起态**：只显示图标，hover 显示 tooltip
- **点击图标**：展开浮窗子菜单
- **点击空白/选择菜单**：关闭浮窗

### 5.2 浮窗样式

```css
.menu-popup {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.12);
  padding: 8px;
  min-width: 180px;
}
```

### 5.3 菜单项样式

| 状态 | 文字色 | 背景色 |
|------|--------|--------|
| 默认 | #606266 | transparent |
| Hover | #303133 | #f5f7fa |
| 选中 | 主色 | 浅主色 rgba(19,91,236,0.1) |

---

## 六、按钮规范

### 6.1 按钮类型

| 类型 | 样式 | 用途 |
|------|------|------|
| 主要按钮 | 实心主色背景 | 主操作 |
| 默认按钮 | 白底+边框 | 次要操作 |
| 文字按钮 | 无背景无边框 | 辅助操作 |
| 危险按钮 | 实心红色 | 危险操作 |

### 6.2 按钮尺寸

| 尺寸 | 高度 | 内边距 | 字体大小 |
|------|------|--------|---------|
| 小 | 28px | 0 12px | 12px |
| 中（默认） | 32px | 0 16px | 14px |
| 大 | 40px | 0 20px | 14px |

### 6.3 按钮状态

| 状态 | 变化 |
|------|------|
| Hover | 亮度+5%，轻微上移 |
| Active | 亮度-5%，轻微下沉 |
| Disabled | opacity: 0.5，cursor: not-allowed |
| Loading | 显示loading图标，文字可选 |

### 6.4 按钮图标

- 图标与文字间距：8px
- 图标大小：与文字等大
- 纯图标按钮：正方形 32px × 32px

---

## 七、表单规范

### 7.1 输入框

| 状态 | 边框色 | 背景色 |
|------|--------|--------|
| 默认 | #dcdfe6 | #ffffff |
| Focus | 主色 | #ffffff |
| Error | #f56c6c | #fef0f0 |
| Disabled | #e4e7ed | #f5f7fa |

**尺寸**：
- 高度：32px（中）、28px（小）、40px（大）
- 内边距：0 12px
- 圆角：4px

### 7.2 选择器

- 与输入框样式一致
- 下拉箭头：16px × 16px
- 下拉面板：
  - 圆角：8px
  - 阴影：menu shadow
  - 最大高度：240px（超出滚动）

### 7.3 复选框/单选框

| 元素 | 尺寸 | 选中色 |
|------|------|--------|
| 复选框 | 16px × 16px | 主色 |
| 单选框 | 16px × 16px | 主色 |
| 开关 | 40px × 20px | 主色/成功色 |

### 7.4 表单布局

- 标签宽度：固定 100px 或自适应
- 表单项间距：24px
- 表单区块间距：32px
- 必填标识：红色星号

---

## 八、表格规范

### 8.1 表格样式

| 元素 | 样式 |
|------|------|
| 表头背景 | #fafafa |
| 表头文字 | #606266，粗体 |
| 表格行高 | 48px |
| 斑马纹 | #fafafa（可选） |
| 边框 | 1px solid #e4e7ed |

### 8.2 表格交互

| 交互 | 效果 |
|------|------|
| 行 Hover | 背景 #f5f7fa |
| 行选中 | 背景 rgba(19,91,236,0.1) |
| 排序图标 | 上/下箭头，亮色表示激活 |
| 可悬停列 | 鼠标变为 grab |

### 8.3 分页器

- 高度：32px
- 按钮尺寸：32px × 32px
- 当前页：主色背景
- 页码间隔：4px

---

## 九、卡片规范

### 9.1 基础卡片

```css
.card {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.1);
  padding: 20px;
}
```

### 9.2 统计卡片

- 图标区域：40px × 40px，浅色背景
- 数字：24px，粗体
- 标签：13px，次要文字色
- 变化指示：绿色上箭头/红色下箭头

### 9.3 卡片状态

| 状态 | 效果 |
|------|------|
| Hover | 轻微上移 2px，阴影加深 |
| 可点击 | cursor: pointer |
| 选中 | 2px 主色边框 |

---

## 十、对话框/抽屉

### 10.1 对话框（Modal）

| 元素 | 样式 |
|------|------|
| 遮罩 | rgba(0,0,0,0.5) |
| 内容框圆角 | 12px |
| 内边距 | 24px |
| 标题高度 | 56px |
| 底部按钮区高度 | 56px |

### 10.2 抽屉（Drawer）

| 元素 | 样式 |
|------|------|
| 宽度 | 400px（小）/ 600px（中）/ 800px（大） |
| 圆角 | 0（左侧）12px（右侧） |
| 遮罩 | rgba(0,0,0,0.3) |

### 10.3 确认对话框

- 图标：24px × 24px
- 图标颜色：警告-橙色，危险-红色
- 按钮：确认（主色/危险色），取消（默认）

---

## 十一、提示信息

### 11.1 Message

| 类型 | 样式 |
|------|------|
| 成功 | 绿色图标 |
| 警告 | 橙色图标 |
| 错误 | 红色图标 |
| 信息 | 蓝色图标 |

- 位置：顶部居中
- 圆角：8px
- 自动关闭：3秒（可配置）

### 11.2 Notification

- 位置：右上角
- 宽度：320px
- 圆角：8px
- 手动关闭按钮

### 11.3 Tooltip

- 背景：#303133（深色）
- 文字：白色
- 圆角：4px
- 最大宽度：200px

---

## 十二、空状态与加载

### 12.1 空状态

- 图标：64px × 64px，灰色
- 标题：16px，粗体
- 描述：14px，次要文字色
- 操作按钮（可选）：位于描述下方

### 12.2 骨架屏

- 背景：线性渐变动画
- 动画：左到右，1.5秒
- 圆角：与实际内容一致

### 12.3 Loading

- 图标：32px，主色
- 遮罩：半透明背景
- 文字（可选）：居中显示

---

## 十三、状态规范

### 13.1 通用状态

| 状态 | 视觉表现 |
|------|---------|
| Normal | 默认样式 |
| Hover | 背景变浅/加深，cursor: pointer |
| Active/Pressed | 颜色加深，轻微下沉 |
| Focus | 主色边框（2px） |
| Disabled | opacity: 0.5，cursor: not-allowed |
| Loading | 显示loading图标，禁止交互 |

### 13.2 语义状态颜色

| 状态 | 颜色 | 使用场景 |
|------|------|---------|
| Success | #67c23a | 成功、操作完成 |
| Warning | #e6a23c | 警告、需要处理 |
| Error/Danger | #f56c6c | 错误、删除 |
| Info | #909399 | 信息、低优先级 |

---

## 十四、图标规范

### 14.1 图标库

**统一使用 Element Plus 图标库**

### 14.2 图标尺寸

| 场景 | 尺寸 |
|------|------|
| 菜单图标 | 20px |
| 按钮图标 | 14px / 16px |
| 输入框前缀/后缀 | 16px |
| 卡片图标 | 24px / 32px |
| 空状态图标 | 64px |

### 14.3 常用图标对照

| 功能 | Element Plus 图标名 |
|------|-------------------|
| 首页/工作台 | Odometer |
| 文档/合同 | Document |
| 审批 | CircleCheck |
| 报表 | DataAnalysis |
| 模板 | CopyDocument |
| 工作流 | Connection |
| 设置 | Setting |
| 用户 | User |
| 角色 | UserFilled |
| 部门 | Organization |
| 菜单 | Menu |
| 日志 | DocumentCopy |
| AI | MagicStick |
| 添加 | Plus |
| 编辑 | Edit |
| 删除 | Delete |
| 搜索 | Search |
| 重置 | Refresh |
| 导出 | Download |
| 导入 | Upload |
| 保存 | Check |
| 取消 | Close |
| 返回 | ArrowLeft |
| 展开 | ArrowRight |
| 上箭头 | ArrowUp |
| 下箭头 | ArrowDown |

---

## 十五、主题切换

### 15.1 切换机制

- 主题配置存储在 `localStorage.theme`
- 支持手动切换和跟随系统
- 切换时应用 CSS 变量过渡动画（0.3s）

### 15.2 实现方式

```javascript
// 主题变量映射
const themes = {
  '科技蓝': {
    '--color-primary': '#135bec',
    '--color-primary-light': 'rgba(19,91,236,0.1)',
    '--color-bg-page': '#f5f7fa',
    '--color-bg-sidebar': '#ffffff',
    '--color-text-primary': '#303133',
    // ...
  },
  '深空暗色': {
    '--color-primary': '#6366f1',
    '--color-primary-light': 'rgba(99,102,241,0.1)',
    '--color-bg-page': '#0d1117',
    '--color-bg-sidebar': '#161b22',
    '--color-text-primary': '#f5f7fa',
    // ...
  }
}
```

### 15.3 主题选择器

- 位置：头部右侧用户区域下拉菜单
- 预览：显示主题色块
- 实时切换预览

---

## 十六、组件清单

### 16.1 布局组件

| 组件 | 说明 |
|------|------|
| Layout | 页面布局容器 |
| Sidebar | 侧边栏（图标模式） |
| Header | 页面头部 |
| Content | 内容区域 |
| Footer | 页面底部（可选） |

### 16.2 导航组件

| 组件 | 说明 |
|------|------|
| SidebarMenu | 图标侧边栏菜单 |
| MenuPopup | 浮窗子菜单 |
| Breadcrumb | 面包屑导航 |
| Tabs | 标签页 |
| Steps | 步骤条 |

### 16.3 数据展示

| 组件 | 说明 |
|------|------|
| Table | 表格 |
| Card | 卡片 |
| Statistic | 统计数字 |
| Progress | 进度条 |
| Timeline | 时间线 |
| Badge | 徽标 |

### 16.4 表单组件

| 组件 | 说明 |
|------|------|
| Input | 输入框 |
| Select | 选择器 |
| Radio | 单选框 |
| Checkbox | 复选框 |
| Switch | 开关 |
| Slider | 滑块 |
| DatePicker | 日期选择 |
| TimePicker | 时间选择 |
| Upload | 上传 |
| Form | 表单容器 |

### 16.5 反馈组件

| 组件 | 说明 |
|------|------|
| Button | 按钮 |
| Message | 消息提示 |
| Notification | 通知 |
| Dialog | 对话框 |
| Drawer | 抽屉 |
| Tooltip | 气泡提示 |
| Popover | 弹出框 |
| Loading | 加载 |

---

## 十七、验证清单

### 17.1 开发前检查

- [ ] 所有组件支持主题变量
- [ ] 颜色使用 CSS 变量而非硬编码
- [ ] 间距使用 spacing 系统
- [ ] 圆角使用 radius 系统
- [ ] 阴影使用 shadow 系统

### 17.2 开发后检查

- [ ] 组件在所有主题下显示正确
- [ ] 组件状态（hover/active/disabled）正常
- [ ] 响应式布局正常
- [ ] 动画流畅（60fps）
- [ ] 无样式冲突

---

## 附录A：CSS变量完整列表

```css
:root {
  /* 主色 */
  --color-primary: #135bec;
  --color-primary-light: rgba(19,91,236,0.1);

  /* 语义色 */
  --color-success: #67c23a;
  --color-warning: #e6a23c;
  --color-danger: #f56c6c;
  --color-info: #909399;

  /* 文字色 */
  --color-text-primary: #303133;
  --color-text-regular: #606266;
  --color-text-secondary: #909399;
  --color-text-placeholder: #c0c4cc;

  /* 边框色 */
  --color-border-base: #dcdfe6;
  --color-border-light: #e4e7ed;
  --color-border-lighter: #ebeef5;
  --color-border-extra-light: #f2f6fc;

  /* 背景色 */
  --color-bg-page: #f5f7fa;
  --color-bg-overlay: #ffffff;

  /* 字体 */
  --font-family: 'Inter', 'Chinese', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-size-xs: 12px;
  --font-size-sm: 13px;
  --font-size-base: 14px;
  --font-size-lg: 16px;
  --font-size-xl: 18px;

  /* 间距 */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 12px;
  --spacing-lg: 16px;
  --spacing-xl: 24px;
  --spacing-2xl: 32px;

  /* 圆角 */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-full: 9999px;

  /* 阴影 */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.15);

  /* 布局 */
  --sidebar-width-collapsed: 64px;
  --sidebar-width-expanded: 240px;
  --header-height: 60px;
}
```

---

## 附录B：常见问题

### Q1: 如何添加新主题？

在 `themes` 对象中添加新的主题配置，覆盖所有 CSS 变量。

### Q2: 第三方组件如何支持主题？

使用 `CSS 变量覆盖` 或 `Element Plus 主题变量`。

### Q3: 深色主题下图片如何处理？

使用 CSS `filter: brightness()` 或提供深色版本图片。
