<template>
  <div class="menus-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ $t('system.menus.title') }}</h1>
        <p class="page-desc">{{ $t('system.menus.pageDesc') }}</p>
      </div>
      <button class="btn-add" @click="handleAddRoot">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        {{ $t('system.menus.addRoot') }}
      </button>
    </div>

    <!-- 菜单树形表格 -->
    <div class="table-container">
      <el-table
        :data="menuTreeData"
        row-key="id"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        default-expand-all
        border
      >
        <el-table-column prop="name" :label="$t('system.menus.name')" min-width="180">
          <template #default="{ row }">
            <div class="menu-name-cell">
              <el-icon v-if="row.icon" class="menu-icon">
                <component :is="row.icon" />
              </el-icon>
              <span>{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="type" :label="$t('common.type')" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.type === 'page' ? 'primary' : 'warning'" size="small">
              {{ row.type === 'page' ? $t('system.menus.typePage') : $t('system.menus.typeButton') }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="path" :label="$t('system.menus.routePath')" min-width="150">
          <template #default="{ row }">
            <span v-if="row.type === 'page'">{{ row.path || '-' }}</span>
            <span v-else class="perm-code">{{ row.permission || '-' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="component" :label="$t('system.menus.componentPath')" min-width="150">
          <template #default="{ row }">
            {{ row.component || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="sort" :label="$t('common.sort')" width="80" align="center">
          <template #default="{ row }">
            <div class="sort-controls">
              <button
                class="sort-btn"
                @click="handleMoveUp(row)"
                :disabled="row.isFirst"
                :title="$t('system.menus.moveUp')"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="18,15 12,9 6,15"/>
                </svg>
              </button>
              <span class="sort-num">{{ row.sort }}</span>
              <button
                class="sort-btn"
                @click="handleMoveDown(row)"
                :disabled="row.isLast"
                :title="$t('system.menus.moveDown')"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6,9 12,15 18,9"/>
                </svg>
              </button>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="status" :label="$t('common.status')" width="80" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              :active-value="1"
              :inactive-value="0"
              @change="handleStatusChange(row)"
            />
          </template>
        </el-table-column>
        <el-table-column :label="$t('common.actions')" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <div class="action-buttons">
              <button class="btn-action" @click="handleAddChild(row)" :title="$t('system.menus.addChild')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <button class="btn-action" @click="handleEdit(row)" :title="$t('common.edit')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
              <button class="btn-action" @click="handlePermission(row)" :title="$t('system.roles.permissions')" v-if="row.type === 'button'">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </button>
              <button class="btn-action delete" @click="handleDelete(row)" :title="$t('common.delete')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3,6 5,6 21,6"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 新增/编辑菜单弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? $t('system.menus.edit') : $t('system.menus.add')"
      width="600px"
      destroy-on-close
    >
      <el-form :model="form" label-width="100px" :rules="formRules" ref="formRef">
        <el-form-item :label="$t('system.menus.parent')" v-if="!isRootMenu">
          <el-tree-select
            v-model="form.parentId"
            :data="menuTreeData"
            :props="{ label: 'name', value: 'id', children: 'children' }"
            :placeholder="$t('system.menus.parentPlaceholder')"
            check-strictly
            clearable
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item :label="$t('system.menus.type')" required>
          <el-radio-group v-model="form.type">
            <el-radio value="page">{{ $t('system.menus.typePage') }}</el-radio>
            <el-radio value="button">{{ $t('system.menus.typeButton') }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item :label="$t('system.menus.name')" prop="name">
          <el-input v-model="form.name" :placeholder="$t('system.menus.namePlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.menus.routePath')" v-if="form.type === 'page'" prop="path">
          <el-input v-model="form.path" :placeholder="$t('system.menus.pathPlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.menus.componentPath')" v-if="form.type === 'page'">
          <el-input v-model="form.component" :placeholder="$t('system.menus.componentPlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.menus.permission')" v-if="form.type === 'button'" prop="permission">
          <el-input v-model="form.permission" :placeholder="$t('system.menus.permissionPlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.menus.icon')" v-if="form.type === 'page'">
          <div class="icon-select-wrapper">
            <el-input v-model="form.icon" :placeholder="$t('system.menus.iconPlaceholder')" readonly @click="iconPickerVisible = true">
              <template #prefix>
                <el-icon v-if="form.icon">
                  <component :is="form.icon" />
                </el-icon>
              </template>
            </el-input>
            <el-button @click="iconPickerVisible = true">{{ $t('system.menus.selectIcon') }}</el-button>
          </div>
        </el-form-item>
        <el-form-item :label="$t('common.sort')" prop="sort">
          <el-input-number v-model="form.sort" :min="0" :max="999" />
        </el-form-item>
        <el-form-item :label="$t('common.status')">
          <el-switch
            v-model="form.status"
            :active-value="1"
            :inactive-value="0"
            :active-text="$t('common.enabled')"
            :inactive-text="$t('common.disabled')"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" @click="handleSubmit">{{ $t('common.confirm') }}</el-button>
      </template>
    </el-dialog>

    <!-- 图标选择器 -->
    <el-dialog
      v-model="iconPickerVisible"
      :title="$t('system.menus.selectIcon')"
      width="600px"
      destroy-on-close
    >
      <div class="icon-grid">
        <div
          v-for="icon in iconList"
          :key="icon"
          class="icon-item"
          :class="{ active: form.icon === icon }"
          @click="selectIcon(icon)"
        >
          <el-icon :size="24">
            <component :is="icon" />
          </el-icon>
          <span class="icon-name">{{ icon }}</span>
        </div>
      </div>
    </el-dialog>

    <!-- 权限配置弹窗 -->
    <el-dialog
      v-model="permissionVisible"
      :title="$t('system.roles.permissions')"
      width="500px"
      destroy-on-close
    >
      <div class="permission-config">
        <p class="perm-tip">{{ $t('system.menus.currentMenu', { name: currentMenu?.name }) }}</p>
        <div class="perm-list">
          <div
            v-for="perm in permissionOptions"
            :key="perm.value"
            class="perm-item"
          >
            <el-checkbox
              v-model="perm.checked"
              :label="perm.label"
              :true-label="perm.value"
            />
            <el-input
              v-if="perm.checked"
              v-model="perm.code"
              :placeholder="$t('system.menus.permissionCode')"
              size="small"
              style="width: 180px; margin-left: 12px"
            />
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="permissionVisible = false">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" @click="handlePermissionSubmit">{{ $t('common.confirm') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getMenuList, createMenu, updateMenu, deleteMenu } from '../api'

const { t } = useI18n()

// 菜单树数据
const menuTreeData = ref([])

// 弹窗控制
const dialogVisible = ref(false)
const iconPickerVisible = ref(false)
const permissionVisible = ref(false)

// 表单状态
const isEdit = ref(false)
const isRootMenu = ref(false)
const currentMenu = ref(null)
const formRef = ref(null)

// 表单数据
const form = reactive({
  id: null,
  parentId: null,
  name: '',
  type: 'page',
  path: '',
  component: '',
  permission: '',
  icon: '',
  sort: 0,
  status: 1
})

// 表单验证规则
const formRules = {
  name: [{ required: true, message: t('system.menus.nameRequired'), trigger: 'blur' }],
  path: [{ required: true, message: t('system.menus.pathRequired'), trigger: 'blur' }],
  permission: [{ required: true, message: t('system.menus.permissionRequired'), trigger: 'blur' }]
}

// 图标列表
const iconList = [
  'HomeFilled',
  'User',
  'UserFilled',
  'Setting',
  'Document',
  'Folder',
  'FolderOpened',
  'Files',
  'List',
  'Grid',
  'Menu',
  'MenuFilled',
  'Bell',
  'Message',
  'Search',
  'Lock',
  'Key',
  'Shield',
  'House',
  'OfficeBuilding',
  'School',
  'Calendar',
  'Clock',
  'Star',
  'StarFilled',
  'Heart',
  'HeartFilled',
  'Flag',
  'Location',
  'Phone',
  'Link',
  'Connection',
  'Upload',
  'Download',
  'Edit',
  'Delete',
  'Plus',
  'Minus',
  'Check',
  'Close',
  'Refresh',
  'View',
  'Hide',
  'More',
  'MoreFilled',
  'Tools',
  'Management',
  'DataAnalysis',
  'PieChart',
  'TrendCharts',
  'Monitor',
  'Platform',
  'Histogram',
  'Grid',
  'Operation',
  'Workflow',
  'Ticket',
  'TicketFilled',
  'UserFilled',
  'CreditCard',
  'Wallet',
  'Money',
  'BankCard',
  'Coin',
  'Discount',
  'PriceTag',
  'ShoppingCart',
  'ShoppingCartFull',
  'Box',
  'Present',
  'Medal',
  'Trophy',
  'TrophyBase',
  'First',
  'Top',
  'TopLeft',
  'TopRight',
  'BottomLeft',
  'BottomRight',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'DArrowLeft',
  'DArrowRight',
  'Sort',
  'SortUp',
  'SortDown',
  'Rank',
  'Filter',
  'Select',
  'Done',
  'Info',
  'Warning',
  'CircleCheck',
  'CircleClose',
  'Success',
  'Error',
  'Question',
  'Bulb',
  'Reading',
  'DataLine',
  'TrendCharts',
  'Odometer',
  'Soccer',
  'Basketball',
  'Football',
  'Baseball',
  'WineGlass',
  'GobletFull',
  'Food',
  'Chicken',
  'Dish',
  'DishDot',
  'IceCream',
  'IceCreamRound',
  'IceDrink',
  'Coffee',
  'Tea',
  'Glass',
  'GlassCup',
  'Bowl',
  'Knife',
  'ForkSpoon',
  'Mic',
  'Headset',
  'VideoCamera',
  'Camera',
  'Picture',
  'PictureFilled',
  'PictureRounded',
  'Brush',
  'Crop',
  'Scissor',
  'MagicStick',
  'Pointer',
  'Coordinate',
  'Aim',
  'Position',
  'Ticket',
  'OfficeBuilding',
  'School',
  'House',
  'HomeFilled',
  'Store',
  'Restaurant',
  'Cinema',
  'Bank',
  'Hospital',
  'Post',
  'Guide',
  'Traffic',
  'RoadSign',
  'Bus',
  'Taxi',
  'Truck',
  'Ship',
  'Airplane',
  'Train',
  'Car',
  'Bicycle',
  'Motorcycle',
  'LocationInformation',
  'Place',
  'MapLocation',
  'Compass',
  'Sunrise',
  'Sunny',
  'Moon',
  'Cloudy',
  'PartlyCloudy',
  'CloudyAndSun',
  'Cloud',
  'Lightning',
  'Rainy',
  'Pouring',
  'Drizzling',
  'Windy',
  'NFWindy',
  'TurnOff',
  'SwitchButton',
  'ToggleLeft',
  'ToggleRight',
  'MoonNight',
  'Sunset',
  'Sunrise1',
  'CloudyAndMoon',
  'Moonrise',
  'Moonset'
]

// 权限配置选项
function createPermissionOptions() {
  return [
    { value: 'view', label: t('system.menus.permView'), code: 'view', checked: false },
    { value: 'add', label: t('system.menus.permAdd'), code: 'add', checked: false },
    { value: 'edit', label: t('system.menus.permEdit'), code: 'edit', checked: false },
    { value: 'delete', label: t('system.menus.permDelete'), code: 'delete', checked: false },
    { value: 'export', label: t('system.menus.permExport'), code: 'export', checked: false }
  ]
}
const permissionOptions = ref(createPermissionOptions())

// 模拟菜单数据
const mockMenuData = [
  {
    id: 1,
    name: '工作台',
    type: 'page',
    path: '/dashboard',
    component: 'dashboard/index',
    icon: 'HomeFilled',
    sort: 1,
    status: 1,
    children: []
  },
  {
    id: 2,
    name: '合同管理',
    type: 'page',
    path: '/contract',
    component: 'contract/list',
    icon: 'Document',
    sort: 2,
    status: 1,
    children: [
      {
        id: 21,
        name: '合同列表',
        type: 'page',
        path: '/contract/list',
        component: 'contract/list',
        icon: 'List',
        sort: 1,
        status: 1
      },
      {
        id: 22,
        name: '合同编辑',
        type: 'button',
        permission: 'contract:edit',
        sort: 2,
        status: 1
      },
      {
        id: 23,
        name: '合同删除',
        type: 'button',
        permission: 'contract:delete',
        sort: 3,
        status: 1
      }
    ]
  },
  {
    id: 3,
    name: '审批管理',
    type: 'page',
    path: '/approval',
    component: 'approval/todo',
    icon: 'Checked',
    sort: 3,
    status: 1,
    children: [
      {
        id: 31,
        name: '待审批',
        type: 'page',
        path: '/approval/todo',
        component: 'approval/todo',
        icon: 'Clock',
        sort: 1,
        status: 1
      },
      {
        id: 32,
        name: '已审批',
        type: 'page',
        path: '/approval/done',
        component: 'approval/done',
        icon: 'CircleCheck',
        sort: 2,
        status: 1
      }
    ]
  },
  {
    id: 4,
    name: '系统管理',
    type: 'page',
    path: '/system',
    component: 'system/users',
    icon: 'Setting',
    sort: 4,
    status: 1,
    children: [
      {
        id: 41,
        name: '用户管理',
        type: 'page',
        path: '/system/users',
        component: 'system/users',
        icon: 'User',
        sort: 1,
        status: 1
      },
      {
        id: 42,
        name: '角色管理',
        type: 'page',
        path: '/system/roles',
        component: 'system/roles',
        icon: 'UserFilled',
        sort: 2,
        status: 1
      },
      {
        id: 43,
        name: '部门管理',
        type: 'page',
        path: '/system/departments',
        component: 'system/departments',
        icon: 'OfficeBuilding',
        sort: 3,
        status: 1
      },
      {
        id: 44,
        name: '菜单管理',
        type: 'page',
        path: '/system/menus',
        component: 'system/menus',
        icon: 'Menu',
        sort: 4,
        status: 1
      }
    ]
  },
  {
    id: 5,
    name: 'AI 助手',
    type: 'page',
    path: '/ai-assistant',
    component: 'ai-assistant/index',
    icon: 'MagicStick',
    sort: 5,
    status: 1,
    children: [
      {
        id: 51,
        name: '智能审查',
        type: 'page',
        path: '/ai-assistant/review',
        component: 'ai-assistant/review',
        icon: 'Search',
        sort: 1,
        status: 1
      },
      {
        id: 52,
        name: '历史记录',
        type: 'page',
        path: '/ai-assistant/history',
        component: 'ai-assistant/history',
        icon: 'Clock',
        sort: 2,
        status: 1
      }
    ]
  }
]

// 处理新增根菜单
function handleAddRoot() {
  isEdit.value = false
  isRootMenu.value = true
  resetForm()
  form.parentId = null
  dialogVisible.value = true
}

// 处理新增子菜单
function handleAddChild(parent) {
  isEdit.value = false
  isRootMenu.value = false
  resetForm()
  form.parentId = parent.id
  form.type = 'page'
  dialogVisible.value = true
}

// 处理编辑
function handleEdit(row) {
  isEdit.value = true
  isRootMenu.value = !row.parentId
  form.id = row.id
  form.parentId = row.parentId
  form.name = row.name
  form.type = row.type
  form.path = row.path || ''
  form.component = row.component || ''
  form.permission = row.permission || ''
  form.icon = row.icon || ''
  form.sort = row.sort
  form.status = row.status
  dialogVisible.value = true
}

// 处理删除
async function handleDelete(row) {
  const hasChildren = row.children && row.children.length > 0
  const message = hasChildren
    ? t('system.menus.deleteConfirmWithChildren', { name: row.name })
    : t('system.menus.deleteConfirm', { name: row.name })

  try {
    await ElMessageBox.confirm(
      message,
      t('common.confirmDelete'),
      { type: 'warning', confirmButtonText: t('common.confirm'), cancelButtonText: t('common.cancel') }
    )

    // 模拟删除
    ElMessage.success(t('common.deleteSuccess'))
    loadMenuData()
  } catch {
    // 用户取消
  }
}

// 处理状态切换
function handleStatusChange(row) {
  ElMessage.success(row.status === 1 ? t('system.menus.enabledMsg') : t('system.menus.disabledMsg'))
}

// 处理上移
function handleMoveUp(row) {
  ElMessage.success(t('system.menus.movedUp', { name: row.name }))
}

// 处理下移
function handleMoveDown(row) {
  ElMessage.success(t('system.menus.movedDown', { name: row.name }))
}

// 处理权限配置
function handlePermission(row) {
  currentMenu.value = row
  // 重置权限选项
  permissionOptions.value = createPermissionOptions()

  // 如果已有权限码，解析并选中
  if (row.permissions && row.permissions.length > 0) {
    row.permissions.forEach(p => {
      const opt = permissionOptions.value.find(o => o.value === p.code)
      if (opt) {
        opt.checked = true
        opt.code = p.code
      }
    })
  }

  permissionVisible.value = true
}

// 提交权限配置
function handlePermissionSubmit() {
  const selectedPerms = permissionOptions.value
    .filter(p => p.checked)
    .map(p => ({ code: p.code, label: p.label }))

  if (selectedPerms.length === 0) {
    ElMessage.warning(t('system.menus.selectPermissionRequired'))
    return
  }

  ElMessage.success(t('system.menus.permissionSaveSuccess'))
  permissionVisible.value = false
}

// 选择图标
function selectIcon(icon) {
  form.icon = icon
  iconPickerVisible.value = false
}

// 提交表单
function handleSubmit() {
  if (!form.name) {
    ElMessage.warning(t('system.menus.nameRequired'))
    return
  }

  if (form.type === 'page' && !form.path) {
    ElMessage.warning(t('system.menus.pathRequiredPage'))
    return
  }

  if (form.type === 'button' && !form.permission) {
    ElMessage.warning(t('system.menus.permissionRequiredButton'))
    return
  }

  ElMessage.success(isEdit.value ? t('common.updateSuccess') : t('common.addSuccess'))
  dialogVisible.value = false
  loadMenuData()
}

// 重置表单
function resetForm() {
  form.id = null
  form.parentId = null
  form.name = ''
  form.type = 'page'
  form.path = ''
  form.component = ''
  form.permission = ''
  form.icon = ''
  form.sort = 0
  form.status = 1
}

// 加载菜单数据
async function loadMenuData() {
  // 设置排序标记
  const setSortFlag = (items) => {
    items.forEach((item, index) => {
      item.isFirst = index === 0
      item.isLast = index === items.length - 1
      if (item.children && item.children.length > 0) {
        setSortFlag(item.children)
      }
    })
  }

  try {
    // 尝试调用API获取菜单数据
    const res = await getMenuList()
    const menuData = res.data || res
    setSortFlag(menuData)
    menuTreeData.value = menuData
  } catch (error) {
    // API调用失败，使用模拟数据
    console.log('使用模拟菜单数据')
    setSortFlag(mockMenuData)
    menuTreeData.value = [...mockMenuData]
  }
}

onMounted(() => {
  loadMenuData()
})
</script>

<style scoped>
.menus-page {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.page-desc {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

.btn-add {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background: #1e40af;
  cursor: pointer;
}

.btn-add svg { width: 16px; height: 16px; }
.btn-add:hover { background: #1e3a8a; }

.table-container {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
}

.menu-name-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.menu-icon {
  font-size: 16px;
  color: #6366f1;
}

.perm-code {
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 12px;
  color: #6366f1;
  background: #eef2ff;
  padding: 2px 6px;
  border-radius: 4px;
}

.sort-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.sort-btn {
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 4px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
}

.sort-btn svg { width: 12px; height: 12px; color: #94a3b8; }
.sort-btn:hover:not(:disabled) { background: #f1f5f9; }
.sort-btn:hover:not(:disabled) svg { color: #135bec; }
.sort-btn:disabled { opacity: 0.3; cursor: not-allowed; }

.sort-num {
  font-size: 12px;
  color: #64748b;
  min-width: 20px;
  text-align: center;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.btn-action {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.btn-action svg { width: 14px; height: 14px; color: #94a3b8; }
.btn-action:hover { background: #f1f5f9; }
.btn-action:hover svg { color: #135bec; }
.btn-action.delete:hover svg { color: #ef4444; }

.icon-select-wrapper {
  display: flex;
  gap: 8px;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  max-height: 400px;
  overflow-y: auto;
  padding: 8px;
}

.icon-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.icon-item:hover {
  border-color: #135bec;
  background: #eff6ff;
}

.icon-item.active {
  border-color: #135bec;
  background: #dbeafe;
}

.icon-name {
  font-size: 11px;
  color: #64748b;
  text-align: center;
  word-break: break-all;
}

.permission-config {
  padding: 8px 0;
}

.perm-tip {
  font-size: 14px;
  color: #64748b;
  margin-bottom: 16px;
}

.perm-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.perm-item {
  display: flex;
  align-items: center;
}

:deep(.el-table) {
  font-size: 14px;
}

:deep(.el-table th) {
  background: #f8fafc !important;
  font-weight: 600;
  color: #1e293b;
}

:deep(.el-table td) {
  padding: 12px 0;
}

:deep(.el-tree-table) {
  width: 100%;
}

:deep(.el-dialog__body) {
  padding: 20px 24px;
}

:deep(.el-form-item) {
  margin-bottom: 20px;
}
</style>
