<template>
  <nav class="sidebar-menu">
    <template v-for="item in menus" :key="item.icon">
      <!-- 一级菜单图标 -->
      <div
        class="menu-icon-item"
        :class="{ active: isActive(item) }"
        :title="item.title"
        @click="handleIconClick(item)"
      >
        <el-tooltip :content="item.title" placement="right" :show-after="300">
          <component :is="getIcon(item.icon)" class="icon" />
        </el-tooltip>
      </div>

      <!-- 浮窗子菜单 -->
      <Teleport to="body">
        <Transition name="popup">
          <div
            v-if="activePopup === item.icon"
            class="menu-popup"
            :style="popupStyle"
            @click.stop
          >
            <div class="popup-header">{{ item.title }}</div>
            <div class="popup-content">
              <template v-for="child in item.children" :key="child.path">
                <router-link
                  v-if="!child.children"
                  :to="child.path"
                  class="popup-item"
                  :class="{ active: isActivePath(child.path) }"
                  @click="closePopup"
                >
                  {{ child.title }}
                </router-link>
              </template>
            </div>
          </div>
        </Transition>
      </Teleport>
    </template>

    <!-- 遮罩层 -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="activePopup"
          class="popup-overlay"
          @click="closePopup"
        />
      </Transition>
    </Teleport>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const route = useRoute()

// 菜单配置
const menus = ref([
  { icon: 'Odometer', title: '工作台', path: '/dashboard' },
  { icon: 'Document', title: '合同库', path: '/contracts' },
  { icon: 'CircleCheck', title: '审批中心', path: '/approval/todo' },
  { icon: 'DataAnalysis', title: '报表中心', path: '/reports' },
  { icon: 'CopyDocument', title: '合同模板', path: '/templates' },
  { icon: 'Connection', title: '工作流', path: '/workflow' },
  { icon: 'Setting', title: '系统管理', children: [
    { title: '用户管理', path: '/system/users' },
    { title: '角色管理', path: '/system/roles' },
    { title: '权限分配', path: '/system/roles/permissions' },
    { title: '部门管理', path: '/system/departments' },
    { title: '岗位管理', path: '/system/posts' },
    { title: '菜单管理', path: '/system/menus' },
    { title: 'AI服务配置', path: '/system/config/ai' },
    { title: '审批规则配置', path: '/system/config/approval' },
    { title: '文件存储配置', path: '/system/config/file' }
  ]},
  { icon: 'MagicStick', title: 'AI助手', path: '/ai/review' }
])

// 激活的浮窗
const activePopup = ref(null)
const popupStyle = ref({})

// 获取图标组件
function getIcon(iconName) {
  return ElementPlusIconsVue[iconName] || ElementPlusIconsVue['Circle']
}

// 检查菜单是否激活
function isActive(item) {
  if (item.path) {
    return route.path.startsWith(item.path)
  }
  if (item.children) {
    return item.children.some(child => {
      if (child.children) {
        return child.children.some(gc => route.path.startsWith(gc.path))
      }
      return route.path.startsWith(child.path)
    })
  }
  return false
}

function isActivePath(path) {
  return route.path.startsWith(path)
}

// 处理图标点击
function handleIconClick(item) {
  if (item.children) {
    if (activePopup.value === item.icon) {
      closePopup()
    } else {
      showPopup(item)
    }
  } else {
    closePopup()
  }
}

// 显示浮窗
function showPopup(item) {
  activePopup.value = item.icon
  // 计算浮窗位置
  const menuIconItem = document.querySelector(`.menu-icon-item[title="${item.title}"]`)
  if (menuIconItem) {
    const rect = menuIconItem.getBoundingClientRect()
    popupStyle.value = {
      position: 'fixed',
      top: `${rect.bottom + 8}px`,
      left: `${rect.left}px`,
      zIndex: 9999
    }
  }
}

// 关闭浮窗
function closePopup() {
  activePopup.value = null
}

// ESC 键关闭
function handleKeydown(e) {
  if (e.key === 'Escape') {
    closePopup()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.sidebar-menu {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  gap: 4px;
  background: var(--color-bg-sidebar);
}

.menu-icon-item {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.menu-icon-item:hover {
  background: var(--color-primary-light);
}

.menu-icon-item.active {
  background: var(--color-primary-light);
}

.menu-icon-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 24px;
  background: var(--color-primary);
  border-radius: 0 3px 3px 0;
}

.icon {
  width: 22px;
  height: 22px;
  color: var(--color-text-regular);
  transition: color 0.2s ease;
}

.menu-icon-item:hover .icon,
.menu-icon-item.active .icon {
  color: var(--color-primary);
}

/* 浮窗样式 */
.menu-popup {
  min-width: 200px;
  background: var(--color-bg-card);
  border-radius: 12px;
  box-shadow: var(--shadow-menu);
  padding: 8px;
  border: 1px solid var(--color-border);
}

.popup-header {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-primary);
  padding: 8px 12px 12px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 8px;
}

.popup-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.popup-item {
  display: block;
  padding: 10px 12px;
  font-size: 14px;
  color: var(--color-text-regular);
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.15s ease;
}

.popup-item:hover {
  background: var(--color-primary-light);
  color: var(--color-primary);
}

.popup-item.active {
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-weight: 500;
}

/* 遮罩层 */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.1);
  z-index: 9998;
}

/* 动画 */
.popup-enter-active,
.popup-leave-active {
  transition: all 0.2s ease;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
