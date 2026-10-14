/**
 * 路由/菜单路径 -> i18n key 映射（语言无关）。
 * 后端菜单名以稳定路径为准，展示时优先走 i18n，缺失则回退后端名称。
 */
export const MENU_I18N = {
  '/dashboard': 'menu.dashboard',
  '/contracts': 'menu.contracts',
  '/contracts/create': 'menu.contractCreate',
  '/contracts/:id': 'menu.contractDetail',
  '/contracts/:id/edit': 'menu.contractEdit',
  '/templates': 'menu.templates',
  '/templates/create': 'menu.templateCreate',
  '/templates/:id': 'menu.templateDetail',
  '/templates/:id/edit': 'menu.templateEdit',
  '/approval': 'menu.approval',
  '/approval/todo': 'menu.approvalTodo',
  '/approval/done': 'menu.approvalDone',
  '/approval/tasks': 'menu.approvalTasks',
  '/ai': 'menu.ai',
  '/ai/review': 'menu.aiReview',
  '/ai/history': 'menu.aiHistory',
  '/reports': 'menu.reports',
  '/reports/designer': 'menu.reportDesigner',
  '/workflow': 'menu.workflow',
  '/workflow/manage': 'menu.workflowManage',
  '/workflow/designer': 'menu.workflowDesigner',
  '/workflow/business-flow': 'menu.workflowBusinessFlow',
  '/workflow/permissions': 'menu.workflowPermissions',
  '/system': 'menu.system',
  '/system/users': 'menu.users',
  '/system/roles': 'menu.roles',
  '/system/departments': 'menu.departments',
  '/system/menus': 'menu.menus',
  '/system/permissions': 'menu.permissions',
  '/system/posts': 'menu.posts',
  '/system/logs': 'menu.logs',
  '/system/config': 'menu.config',
  '/platform': 'menu.platform',
  '/platform/dict': 'menu.dict',
  '/platform/settings': 'menu.settingsCenter',
  '/platform/approval-matrix': 'menu.approvalMatrix',
  '/platform/process-mapping': 'menu.processMapping',
  '/platform/clauses': 'menu.clauses',
  '/platform/form-designer': 'menu.formDesigner',
  '/platform/list-configurator': 'menu.listConfigurator',
  '/profile': 'menu.profile',
  '/messages': 'menu.messages'
}

/**
 * 根据菜单对象解析 i18n key。
 * @param {{path?: string}} menu
 * @returns {string|null}
 */
export function getMenuI18nKey(menu) {
  if (!menu || !menu.path) return null
  return MENU_I18N[menu.path] || null
}
