<template>
  <div class="role-permissions-page">
    <div class="page-header">
      <h1>{{ $t('system.rolePermissions.title', { role: roleName }) }}</h1>
    </div>

    <el-row :gutter="20">
      <!-- 左侧：菜单树 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>{{ $t('system.rolePermissions.menuPermissions') }}</span>
          </template>
          <el-tree
            ref="menuTreeRef"
            :data="menuTree"
            :props="{ label: 'name', children: 'children' }"
            node-key="id"
            show-checkbox
            @check="handleMenuCheck"
          />
        </el-card>
      </el-col>

      <!-- 右侧：按钮权限 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>{{ $t('system.rolePermissions.buttonPermissions') }}</span>
          </template>
          <el-checkbox-group v-model="selectedButtonPermissions">
            <el-checkbox
              v-for="perm in availablePermissions"
              :key="perm.code"
              :label="perm.code"
            >
              {{ perm.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-card>

        <el-card style="margin-top: 20px">
          <template #header>
            <span>{{ $t('system.rolePermissions.dataScope') }}</span>
          </template>
          <el-form label-width="120px">
            <el-form-item :label="$t('system.rolePermissions.dataScope')">
              <el-select v-model="dataScope">
                <el-option :value="1" :label="$t('system.roles.dataScope.all')" />
                <el-option :value="2" :label="$t('system.roles.dataScope.dept')" />
                <el-option :value="3" :label="$t('system.roles.dataScope.deptAndChildren')" />
                <el-option :value="4" :label="$t('system.roles.dataScope.self')" />
                <el-option :value="5" :label="$t('system.roles.dataScope.custom')" />
              </el-select>
            </el-form-item>

            <el-form-item v-if="dataScope === 5" :label="$t('system.rolePermissions.specifyDepartments')">
              <el-select v-model="selectedDeptIds" multiple>
                <el-option
                  v-for="dept in departments"
                  :key="dept.id"
                  :label="dept.name"
                  :value="dept.id"
                />
              </el-select>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>

    <div class="actions">
      <el-button @click="handleCancel">{{ $t('common.cancel') }}</el-button>
      <el-button type="primary" @click="handleSave" :loading="saving">{{ $t('common.save') }}</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const roleId = route.params.id
const roleName = ref('')

const menuTree = ref([])
const selectedMenuIds = ref([])
const availablePermissions = ref([])
const selectedButtonPermissions = ref([])
const dataScope = ref(1)
const selectedDeptIds = ref([])
const departments = ref([])
const saving = ref(false)
const menuTreeRef = ref(null)

const handleMenuCheck = () => {
  selectedMenuIds.value = menuTreeRef.value.getCheckedKeys()
}

const loadData = async () => {
  try {
    // 加载菜单树
    const { getMenuTree } = await import('@/api/system')
    const menuRes = await getMenuTree()
    menuTree.value = menuRes.data || []

    // 加载角色已有权限
    const { getRoleMenus } = await import('@/api/system')
    try {
      const permRes = await getRoleMenus(roleId)
      if (permRes.data) {
        selectedMenuIds.value = permRes.data.menuIds || []
        selectedButtonPermissions.value = permRes.data.permissions || []
        dataScope.value = permRes.data.dataScope || 1
      }
    } catch (e) {
      console.warn('获取角色权限失败:', e)
    }

    // 加载可用按钮权限
    const { getButtonPermissions } = await import('@/api/system')
    try {
      const btnRes = await getButtonPermissions()
      availablePermissions.value = btnRes.data || btnRes || []
    } catch (e) {
      console.warn('获取按钮权限失败:', e)
      availablePermissions.value = []
    }

    // 加载部门列表
    const { getDepartments } = await import('@/api/system')
    try {
      const deptRes = await getDepartments()
      departments.value = deptRes.data || []
    } catch (e) {
      console.warn('获取部门失败:', e)
    }
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

const handleSave = async () => {
  saving.value = true
  try {
    const { assignRoleMenus } = await import('@/api/system')
    await assignRoleMenus(roleId, {
      menuIds: selectedMenuIds.value,
      permissions: selectedButtonPermissions.value,
      dataScope: dataScope.value,
      dataDeptIds: JSON.stringify(selectedDeptIds.value)
    })
    ElMessage.success(t('system.rolePermissions.saveSuccess'))
    router.push('/system/roles')
  } catch (error) {
    ElMessage.error(t('common.saveFailed'))
  } finally {
    saving.value = false
  }
}

const handleCancel = () => {
  router.push('/system/roles')
}

onMounted(() => {
  roleName.value = route.query.name || ''
  loadData()
})
</script>

<style scoped>
.role-permissions-page {
  padding: 20px;
}
.page-header {
  margin-bottom: 20px;
}
.page-header h1 {
  font-size: 20px;
  margin: 0;
}
.actions {
  margin-top: 20px;
  text-align: right;
}
</style>
