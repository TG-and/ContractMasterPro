<template>
  <nav class="sidebar-menu" :class="{ 'collapsed': collapsed }">
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        :default-active="activeMenu"
        :default-openeds="defaultOpeneds"
        :router="true"
        class="sidebar-el-menu"
        :collapse="collapsed"
        background-color="transparent"
        text-color="#475569"
        active-text-color="#135bec"
        :unique-opened="false"
      >
        <template v-for="menu in visibleMenus" :key="menu.path || menu.name">
          <template v-if="menu.children && menu.children.length > 0">
            <el-sub-menu :index="menu.path || menu.name" :key="menu.path || menu.name">
              <template #title>
                <el-icon v-if="menu.icon" class="menu-icon">
                  <component :is="getIcon(menu.icon)" />
                </el-icon>
                <span class="menu-title">{{ menuTitle(menu) }}</span>
              </template>
              <template v-for="child in menu.children" :key="child.path">
                <template v-if="child.children && child.children.length > 0">
                  <el-sub-menu :index="child.path" :key="child.path">
                    <template #title>
                      <el-icon v-if="child.icon" class="menu-icon">
                        <component :is="getIcon(child.icon)" />
                      </el-icon>
                      <span class="menu-title">{{ menuTitle(child) }}</span>
                    </template>
                    <el-menu-item
                      v-for="grandchild in child.children"
                      :key="grandchild.path"
                      :index="grandchild.path"
                    >
                      <el-icon v-if="grandchild.icon" class="menu-icon">
                        <component :is="getIcon(grandchild.icon)" />
                      </el-icon>
                      <template #title>
                        <span class="menu-title">{{ menuTitle(grandchild) }}</span>
                      </template>
                    </el-menu-item>
                  </el-sub-menu>
                </template>
                <template v-else>
                  <el-menu-item :index="child.path" :key="child.path">
                    <el-icon v-if="child.icon" class="menu-icon">
                      <component :is="getIcon(child.icon)" />
                    </el-icon>
                    <template #title>
                      <span class="menu-title">{{ menuTitle(child) }}</span>
                    </template>
                  </el-menu-item>
                </template>
              </template>
            </el-sub-menu>
          </template>
          <template v-else>
            <el-menu-item :index="menu.path" :key="menu.path">
              <el-icon v-if="menu.icon" class="menu-icon">
                <component :is="getIcon(menu.icon)" />
              </el-icon>
              <template #title>
                <span class="menu-title">{{ menuTitle(menu) }}</span>
              </template>
            </el-menu-item>
          </template>
        </template>
      </el-menu>
    </el-scrollbar>
  </nav>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { getMenuI18nKey } from '@/config/menuI18n'
import {
  Odometer, Document, CircleCheck, DataAnalysis, 
  CopyDocument, Connection, Setting, MagicStick, Grid, 
  Folder, List, Key, User, Menu as MenuIcon, DocumentCopy, 
  Tools, Check, Operation, House, Monitor, Cpu, ChatDotRound, 
  Bell, Calendar, Timer, Coin, TrendCharts, Histogram, DataLine, 
  Files, FolderOpened, UserFilled, Avatar, Switch, CircleClose, 
  VideoPlay, Edit, Delete, View, Plus, Search, Refresh, Download, 
  Upload, Close, Warning, InfoFilled, SuccessFilled, CircleCheckFilled, 
  QuestionFilled, Star, StarFilled, Location, Phone, Message,
  Link, Paperclip, Picture, VideoCamera, Microphone, Headset, 
  Camera, Grid as GridIcon, Clock, Lock, Reading, OfficeBuilding, 
  Tickets, Aim, DataBoard
} from '@element-plus/icons-vue'

const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['menu-click'])

const route = useRoute()
const authStore = useAuthStore()
const { t, te } = useI18n()

/**
 * 菜单标题：优先使用 i18n，缺失时回退后端菜单名。
 * @param {{path?: string, name?: string}} menu
 */
const menuTitle = (menu) => {
  const key = getMenuI18nKey(menu)
  if (key && te(key)) return t(key)
  return menu?.name || ''
}

const handleMenuClick = (path) => {
  emit('menu-click', path)
}

const iconMap = {
  'Odometer': Odometer,
  'Document': Document,
  'CircleCheck': CircleCheck,
  'DataAnalysis': DataAnalysis,
  'CopyDocument': CopyDocument,
  'Connection': Connection,
  'Setting': Setting,
  'MagicStick': MagicStick,
  'Grid': Grid,
  'Folder': Folder,
  'List': List,
  'Key': Key,
  'User': User,
  'Menu': MenuIcon,
  'DocumentCopy': DocumentCopy,
  'Tools': Tools,
  'Check': Check,
  'Operation': Operation,
  'House': House,
  'Monitor': Monitor,
  'Cpu': Cpu,
  'ChatDotRound': ChatDotRound,
  'Bell': Bell,
  'Calendar': Calendar,
  'Timer': Timer,
  'Coin': Coin,
  'TrendCharts': TrendCharts,
  'Histogram': Histogram,
  'DataLine': DataLine,
  'Files': Files,
  'FolderOpened': FolderOpened,
  'UserFilled': UserFilled,
  'Avatar': Avatar,
  'Switch': Switch,
  'CircleClose': CircleClose,
  'VideoPlay': VideoPlay,
  'Edit': Edit,
  'Delete': Delete,
  'View': View,
  'Plus': Plus,
  'Search': Search,
  'Refresh': Refresh,
  'Download': Download,
  'Upload': Upload,
  'Close': Close,
  'Warning': Warning,
  'InfoFilled': InfoFilled,
  'SuccessFilled': SuccessFilled,
  'CircleCheckFilled': CircleCheckFilled,
  'QuestionFilled': QuestionFilled,
  'Star': Star,
  'StarFilled': StarFilled,
  'Location': Location,
  'Phone': Phone,
  'Message': Message,
  'Mail': Message,
  'Link': Link,
  'Paperclip': Paperclip,
  'Picture': Picture,
  'VideoCamera': VideoCamera,
  'Microphone': Microphone,
  'Headset': Headset,
  'CameraOutlined': Camera,
  'GridIcon': GridIcon,
  'Clock': Clock,
  'Lock': Lock,
  'Reading': Reading,
  'OfficeBuilding': OfficeBuilding,
  'Tickets': Tickets,
  'Aim': Aim,
  'DataBoard': DataBoard,
  'ScanOutlined': Aim,
  'HistoryOutlined': Clock,
  'ApartmentOutlined': OfficeBuilding,
  'LockOutlined': Lock,
  'IdcardOutlined': Tickets,
  'FileSearchOutlined': Search,
  'ToolOutlined': Tools,
  'BookOutlined': Reading,
  'FormOutlined': Edit,
  'dashboard': Odometer,
  'document': Document,
  'approval': CircleCheck,
  'chart': DataAnalysis,
  'template': DocumentCopy,
  'workflow': Operation,
  'setting': Setting,
  'ai': MagicStick,
  'system': Setting,
  'users': User,
  'roles': Key,
  'permissions': Key,
  'departments': House,
  'posts': UserFilled,
  'menus': MenuIcon,
  'logs': Document,
  'config': Setting,
  'DashboardOutlined': Odometer,
  'FileTextOutlined': Document,
  'CopyOutlined': DocumentCopy,
  'CheckCircleOutlined': CircleCheck,
  'RobotOutlined': MagicStick,
  'BarChartOutlined': TrendCharts,
  'SettingOutlined': Setting,
  'UserOutlined': User,
  'TeamOutlined': UserFilled,
  'SafetyOutlined': Key,
  'MenuOutlined': MenuIcon,
  'FileOutlined': Files,
  'HomeOutlined': House,
  'AppstoreOutlined': Grid,
  'LineChartOutlined': DataLine,
  'PieChartOutlined': Coin,
  'DesktopOutlined': Monitor,
  'CalendarOutlined': Calendar,
  'ClockCircleOutlined': Timer,
  'BellOutlined': Bell,
  'SearchOutlined': Search,
  'EditOutlined': Edit,
  'DeleteOutlined': Delete,
  'PlusOutlined': Plus,
  'DownloadOutlined': Download,
  'UploadOutlined': Upload,
  'EyeOutlined': View,
  'WarningOutlined': Warning,
  'InfoOutlined': InfoFilled,
  'QuestionCircleOutlined': QuestionFilled,
  'CheckOutlined': Check,
  'CloseOutlined': Close,
  'StarOutlined': Star,
  'HeartOutlined': StarFilled,
  'LocationOutlined': Location,
  'PhoneOutlined': Phone,
  'MailOutlined': Message,
  'LinkOutlined': Link,
  'PictureOutlined': Picture,
  'VideoCameraOutlined': VideoCamera,
  'MicrophoneOutlined': Microphone,
  'HeadsetOutlined': Headset,
  'CameraOutlined': Camera
}

const getIcon = (iconName) => {
  if (!iconName) return Odometer
  return iconMap[iconName] || iconMap[iconName.toLowerCase()] || Odometer
}

const activeMenu = computed(() => route.path)

const userMenus = computed(() => {
  const menus = authStore.userInfo?.menus || []
  console.log('[SidebarMenu] userMenus:', menus.length, 'menus')
  return menus
})

const hasMenuPermission = (menu) => {
  const permissions = authStore.userInfo?.permissions || []
  if (permissions.includes('*')) {
    return true
  }
  if (!menu.permission) {
    return true
  }
  const requiredPermission = menu.permission
  if (requiredPermission) {
    if (Array.isArray(requiredPermission)) {
      return requiredPermission.some(perm => permissions.includes(perm))
    }
    return permissions.includes(requiredPermission)
  }
  return true
}

const visibleMenus = computed(() => {
  const menus = userMenus.value
  const permissions = authStore.userInfo?.permissions || []
  const hasAllPermissions = permissions.includes('*')

  const filterMenus = (menuList) => {
    return menuList
      .filter(menu => menu.type === 'page' && menu.visible !== false)
      .filter(menu => hasAllPermissions || hasMenuPermission(menu))
      .map(menu => {
        if (menu.children && menu.children.length > 0) {
          const filteredChildren = filterMenus(menu.children)
          return { ...menu, children: filteredChildren }
        }
        return menu
      })
      .filter(menu => {
        if (menu.children && menu.children.length === 0) {
          delete menu.children
        }
        return true
      })
  }

  return filterMenus(menus)
})

const defaultOpeneds = computed(() => {
  const currentPath = route.path
  const opens = []
  
  const findParentMenus = (menus, parentPath = '') => {
    for (const menu of menus) {
      if (menu.path === currentPath) {
        if (parentPath) {
          opens.push(parentPath)
        }
        return true
      }
      if (menu.children && menu.children.length > 0) {
        if (findParentMenus(menu.children, menu.path || menu.name)) {
          opens.push(menu.path || menu.name)
          return true
        }
      }
    }
    return false
  }
  
  findParentMenus(visibleMenus.value)
  return opens
})

watch(() => route.path, (newPath) => {
}, { immediate: true })
</script>

<style scoped>
.sidebar-menu {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--color-bg-sidebar, #ffffff);
  overflow: hidden;
  height: 100%;
}

.sidebar-menu :deep(.el-scrollbar) {
  height: 100%;
  flex: 1;
}

.sidebar-menu :deep(.scrollbar-wrapper) {
  overflow-x: hidden !important;
}

.sidebar-menu :deep(.el-scrollbar__wrap) {
  overflow-x: hidden;
}

.sidebar-el-menu {
  border-right: none;
  background: transparent;
  width: 100% !important;
}

.sidebar-el-menu:not(.el-menu--collapse) {
  width: 240px;
}

.sidebar-el-menu :deep(.el-menu-item),
.sidebar-el-menu :deep(.el-sub-menu__title) {
  height: 48px;
  line-height: 48px;
  border-radius: 8px;
  margin: 4px 8px;
  transition: all 0.2s ease;
}

.sidebar-el-menu :deep(.el-menu-item:hover),
.sidebar-el-menu :deep(.el-sub-menu__title:hover) {
  background: rgba(64, 158, 255, 0.1) !important;
}

.sidebar-el-menu :deep(.el-menu-item.is-active) {
  background: rgba(64, 158, 255, 0.15) !important;
  color: #409EFF !important;
  font-weight: 500;
}

.sidebar-el-menu :deep(.el-menu-item.is-active)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  height: 60%;
  width: 3px;
  background: #409EFF;
  border-radius: 0 2px 2px 0;
}

.sidebar-el-menu :deep(.el-sub-menu .el-menu-item) {
  height: 44px;
  line-height: 44px;
  padding-left: 52px !important;
  margin: 2px 8px;
}

.sidebar-el-menu :deep(.el-sub-menu .el-menu-item:hover) {
  background: rgba(64, 158, 255, 0.08) !important;
}

.sidebar-el-menu :deep(.el-sub-menu .el-menu-item.is-active) {
  background: rgba(64, 158, 255, 0.12) !important;
  color: #409EFF !important;
}

.sidebar-el-menu :deep(.el-sub-menu .el-sub-menu__title) {
  height: 44px;
  line-height: 44px;
  margin: 2px 8px;
}

.sidebar-el-menu :deep(.el-sub-menu .el-sub-menu .el-menu-item) {
  padding-left: 68px !important;
}

.menu-icon {
  font-size: 18px;
  margin-right: 8px;
}

.menu-title {
  font-size: 14px;
}

.sidebar-el-menu.el-menu--collapse {
  width: 64px !important;
}

.sidebar-el-menu.el-menu--collapse :deep(.el-sub-menu__title) {
  padding-left: 0 !important;
  justify-content: center;
}

.sidebar-el-menu.el-menu--collapse :deep(.el-menu-item) {
  padding-left: 0 !important;
  justify-content: center;
}

.sidebar-el-menu.el-menu--collapse :deep(.menu-icon) {
  margin-right: 0;
}

.sidebar-el-menu :deep(.el-sub-menu__icon-arrow) {
  font-size: 12px;
  transition: transform 0.2s ease;
}

.sidebar-el-menu :deep(.el-sub-menu.is-opened > .el-sub-menu__title .el-sub-menu__icon-arrow) {
  transform: rotate(180deg);
}

@media screen and (max-width: 768px) {
  .sidebar-menu {
    width: 100%;
  }
  
  .sidebar-el-menu:not(.el-menu--collapse) {
    width: 100%;
  }
  
  .sidebar-el-menu :deep(.el-menu-item),
  .sidebar-el-menu :deep(.el-sub-menu__title) {
    height: 52px;
    line-height: 52px;
  }
}
</style>
