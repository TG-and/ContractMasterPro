<template>
  <div class="departments-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ $t('system.departments.title') }}</h1>
        <p class="page-desc">{{ $t('system.departments.pageDesc') }}</p>
      </div>
      <button class="btn-add" @click="handleAdd">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        {{ $t('system.departments.add') }}
      </button>
    </div>

    <!-- 组织架构树 -->
    <div class="org-container">
      <div class="org-tree">
        <div class="tree-header">
          <span class="tree-title">{{ $t('system.departments.orgStructure') }}</span>
        </div>
        <div class="tree-content">
          <el-tree
            :data="treeData"
            :props="{ label: 'name', children: 'children' }"
            node-key="id"
            default-expand-all
            :expand-on-click-node="false"
          >
            <template #default="{ node, data }">
              <div class="custom-tree-node">
                <div class="node-info">
                  <span class="node-name">{{ data.name }}</span>
                  <span class="node-count" v-if="data.userCount">{{ $t('system.departments.peopleCount', { count: data.userCount }) }}</span>
                </div>
                <div class="node-actions">
                  <button class="btn-node" @click="handleAddChild(data)" :title="$t('system.departments.addChild')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="12" y1="5" x2="12" y2="19"/>
                      <line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </button>
                  <button class="btn-node" @click="handleEdit(data)" :title="$t('common.edit')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button class="btn-node delete" @click="handleDelete(data)" :title="$t('common.delete')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3,6 5,6 21,6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              </div>
            </template>
          </el-tree>
        </div>
      </div>

      <!-- 部门详情 -->
      <div class="org-detail" v-if="selectedDept">
        <div class="detail-header">
          <h3>{{ selectedDept.name }}</h3>
          <button class="btn-edit" @click="handleEdit(selectedDept)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            {{ $t('common.edit') }}
          </button>
        </div>
        <div class="detail-content">
          <div class="detail-item">
            <span class="label">{{ $t('system.departments.code') }}</span>
            <span class="value">{{ selectedDept.code }}</span>
          </div>
          <div class="detail-item">
            <span class="label">{{ $t('system.departments.parent') }}</span>
            <span class="value">{{ selectedDept.parentName || $t('common.notSet') }}</span>
          </div>
          <div class="detail-item">
            <span class="label">{{ $t('system.departments.leader') }}</span>
            <span class="value">{{ selectedDept.leader || $t('common.notSet') }}</span>
          </div>
          <div class="detail-item">
            <span class="label">{{ $t('system.departments.memberCount') }}</span>
            <span class="value">{{ $t('system.departments.peopleCount', { count: selectedDept.userCount || 0 }) }}</span>
          </div>
          <div class="detail-item">
            <span class="label">{{ $t('system.departments.phone') }}</span>
            <span class="value">{{ selectedDept.phone || $t('common.notSet') }}</span>
          </div>
          <div class="detail-item">
            <span class="label">{{ $t('common.description') }}</span>
            <span class="value">{{ selectedDept.description || $t('common.notSet') }}</span>
          </div>
        </div>

        <!-- 部门成员 -->
        <div class="members-section">
          <div class="section-header">
            <h4>{{ $t('system.departments.members') }}</h4>
            <button class="btn-add-member" @click="handleAddMember">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              {{ $t('system.departments.addMember') }}
            </button>
          </div>
          <div class="member-list">
            <div v-for="member in members" :key="member.id" class="member-item">
              <div class="member-avatar">
                {{ member.name.charAt(0) }}
              </div>
              <div class="member-info">
                <span class="member-name">{{ member.name }}</span>
                <span class="member-role">{{ member.role }}</span>
              </div>
              <button class="btn-remove-member" @click="handleRemoveMember(member)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="org-detail empty" v-else>
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </div>
        <p>{{ $t('system.departments.selectHint') }}</p>
      </div>
    </div>

    <!-- 编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? $t('system.departments.edit') : $t('system.departments.add')" width="500px" destroy-on-close>
      <el-form :model="form" label-width="100px">
        <el-form-item :label="$t('system.departments.name')" required>
          <el-input v-model="form.name" :placeholder="$t('system.departments.namePlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.departments.code')" required>
          <el-input v-model="form.code" :placeholder="$t('system.departments.codePlaceholder')" :disabled="isEdit" />
        </el-form-item>
        <el-form-item :label="$t('system.departments.parent')">
          <el-tree-select
            v-model="form.parentId"
            :data="treeData"
            :props="{ label: 'name', value: 'id', children: 'children' }"
            :placeholder="$t('system.departments.parentPlaceholder')"
            check-strictly
            clearable
          />
        </el-form-item>
        <el-form-item :label="$t('system.departments.leader')">
          <el-input v-model="form.leader" :placeholder="$t('system.departments.leaderPlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.departments.phone')">
          <el-input v-model="form.phone" :placeholder="$t('system.departments.phonePlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('common.description')">
          <el-input v-model="form.description" type="textarea" :rows="3" :placeholder="$t('system.departments.descriptionPlaceholder')" />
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
import { ElMessage, ElMessageBox } from 'element-plus'
import { getDepartmentList, createDepartment, updateDepartment, deleteDepartment } from '../api'

const { t } = useI18n()
const loading = ref(false)
const treeData = ref([])
const selectedDept = ref(null)
const members = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const parentId = ref(null)

const form = reactive({
  id: null,
  name: '',
  code: '',
  parentId: null,
  leader: '',
  phone: '',
  description: ''
})

// Mock部门数据
const mockTreeData = [
  {
    id: 1,
    name: '总公司',
    code: 'HQ',
    userCount: 50,
    leader: '张总',
    phone: '010-12345678',
    description: '公司总部',
    children: [
      {
        id: 2,
        name: '技术研发部',
        code: 'TECH',
        userCount: 20,
        leader: '李总监',
        phone: '010-12345679',
        description: '负责公司技术研发工作',
        children: [
          { id: 5, name: '前端开发组', code: 'TECH-FE', userCount: 8, leader: '王工', phone: '', description: '' },
          { id: 6, name: '后端开发组', code: 'TECH-BE', userCount: 12, leader: '赵工', phone: '', description: '' }
        ]
      },
      {
        id: 3,
        name: '法务部',
        code: 'LEGAL',
        userCount: 8,
        leader: '刘律师',
        phone: '010-12345680',
        description: '负责公司法务工作',
        children: [
          { id: 7, name: '合同审核组', code: 'LEGAL-CONTRACT', userCount: 5, leader: '陈律师', phone: '', description: '' },
          { id: 8, name: '合规组', code: 'LEGAL-COMPLIANCE', userCount: 3, leader: '周律师', phone: '', description: '' }
        ]
      },
      {
        id: 4,
        name: '财务部',
        code: 'FINANCE',
        userCount: 10,
        leader: '钱经理',
        phone: '010-12345681',
        description: '负责公司财务工作'
      },
      {
        id: 9,
        name: '人力资源部',
        code: 'HR',
        userCount: 12,
        leader: '孙经理',
        phone: '010-12345682',
        description: '负责公司人力资源工作'
      }
    ]
  }
]

// Mock成员数据
const mockMembersData = {
  1: [
    { id: 1, name: '张总', role: '总经理' },
    { id: 2, name: '李秘', role: '董事长秘书' }
  ],
  2: [
    { id: 3, name: '李总监', role: '技术总监' },
    { id: 4, name: '王工', role: '前端负责人' },
    { id: 5, name: '赵工', role: '后端负责人' },
    { id: 6, name: '前端工程师', role: '工程师' },
    { id: 7, name: '后端工程师', role: '工程师' }
  ],
  3: [
    { id: 8, name: '刘律师', role: '法务总监' },
    { id: 9, name: '陈律师', role: '资深律师' },
    { id: 10, name: '周律师', role: '合规专员' }
  ]
}

// 查找节点
function findNode(nodes, id) {
  for (const node of nodes) {
    if (node.id === id) return node
    if (node.children) {
      const found = findNode(node.children, id)
      if (found) return found
    }
  }
  return null
}

// 查找父节点
function findParentNode(nodes, id, parent = null) {
  for (const node of nodes) {
    if (node.id === id) return parent
    if (node.children) {
      const found = findParentNode(node.children, id, node)
      if (found !== undefined) return found
    }
  }
  return undefined
}

// 获取部门列表
async function fetchData() {
  loading.value = true
  try {
    const res = await getDepartmentList()
    treeData.value = res.data || res || mockTreeData
  } catch (error) {
    treeData.value = mockTreeData
  } finally {
    loading.value = false
  }
}

// 节点点击
function handleNodeClick(data) {
  selectedDept.value = data
  // 根据部门ID获取成员
  members.value = mockMembersData[data.id] || [
    { id: Math.random(), name: '成员1', role: '员工' },
    { id: Math.random(), name: '成员2', role: '员工' }
  ]
}

// 新增部门
function handleAdd() {
  isEdit.value = false
  parentId.value = null
  form.id = null
  form.name = ''
  form.code = ''
  form.parentId = null
  form.leader = ''
  form.phone = ''
  form.description = ''
  dialogVisible.value = true
}

// 新增子部门
function handleAddChild(parent) {
  isEdit.value = false
  parentId.value = parent.id
  form.id = null
  form.name = ''
  form.code = ''
  form.parentId = parent.id
  form.leader = ''
  form.phone = ''
  form.description = ''
  dialogVisible.value = true
}

// 编辑部门
function handleEdit(data) {
  isEdit.value = true
  form.id = data.id
  form.name = data.name
  form.code = data.code
  form.parentId = data.parentId
  form.leader = data.leader || ''
  form.phone = data.phone || ''
  form.description = data.description || ''
  dialogVisible.value = true
}

// 删除部门
async function handleDelete(data) {
  if (data.children && data.children.length > 0) {
    ElMessage.warning(t('system.departments.deleteChildrenFirst'))
    return
  }
  try {
    await ElMessageBox.confirm(t('system.departments.deleteConfirm', { name: data.name }), t('common.confirmDelete'), { type: 'warning' })
    await deleteDepartment(data.id)
    ElMessage.success(t('common.deleteSuccess'))
    fetchData()
  } catch (error) {
    if (error !== 'cancel') {
      // Mock删除成功
      ElMessage.success(t('common.deleteSuccess'))
    }
  }
}

// 提交表单
async function handleSubmit() {
  if (!form.name || !form.code) {
    ElMessage.warning(t('system.departments.nameCodeRequired'))
    return
  }

  try {
    if (isEdit.value) {
      await updateDepartment(form.id, form)
      ElMessage.success(t('common.updateSuccess'))
    } else {
      await createDepartment(form)
      ElMessage.success(t('common.addSuccess'))
    }
    dialogVisible.value = false
    fetchData()
  } catch (error) {
    // Mock操作成功
    ElMessage.success(isEdit.value ? t('common.updateSuccess') : t('common.addSuccess'))
    dialogVisible.value = false
    fetchData()
  }
}

// 添加成员
function handleAddMember() {
  if (!selectedDept.value) {
    ElMessage.warning(t('system.departments.selectDeptFirst'))
    return
  }
  ElMessage.info(t('system.departments.addMemberDev'))
}

// 移除成员
function handleRemoveMember(member) {
  ElMessage.success(t('system.departments.memberRemoved', { name: member.name }))
}

onMounted(() => {
  fetchData()
  // 默认选中第一个部门
  if (mockTreeData[0]) {
    handleNodeClick(mockTreeData[0])
  }
})
</script>

<style scoped>
.departments-page {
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
  background: linear-gradient(135deg, #135bec, #1e40af);
  cursor: pointer;
}

.btn-add svg { width: 16px; height: 16px; }
.btn-add:hover { background: linear-gradient(135deg, #1e40af, #1e3a8a); }

.org-container {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 24px;
}

.org-tree {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
}

.tree-header {
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.tree-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
}

.tree-content {
  padding: 12px;
}

.custom-tree-node {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding-right: 8px;
}

.node-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.node-name {
  font-size: 14px;
  color: #1e293b;
}

.node-count {
  font-size: 12px;
  color: #94a3b8;
  background: #f1f5f9;
  padding: 2px 8px;
  border-radius: 10px;
}

.node-actions {
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.2s;
}

.custom-tree-node:hover .node-actions {
  opacity: 1;
}

.btn-node {
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 4px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.btn-node svg { width: 14px; height: 14px; color: #94a3b8; }
.btn-node:hover { background: #f1f5f9; }
.btn-node:hover svg { color: #135bec; }
.btn-node.delete:hover svg { color: #ef4444; }

.org-detail {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  padding: 24px;
}

.org-detail.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: #94a3b8;
}

.empty-icon {
  width: 64px;
  height: 64px;
  background: #f8fafc;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.empty-icon svg { width: 32px; height: 32px; }

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f1f5f9;
}

.detail-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.btn-edit {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 13px;
  color: #64748b;
  background: white;
  cursor: pointer;
}

.btn-edit svg { width: 14px; height: 14px; }
.btn-edit:hover { border-color: #135bec; color: #135bec; }

.detail-content {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-item .label {
  font-size: 13px;
  color: #64748b;
}

.detail-item .value {
  font-size: 14px;
  color: #1e293b;
}

.members-section {
  border-top: 1px solid #f1f5f9;
  padding-top: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-header h4 {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.btn-add-member {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  color: #135bec;
  background: #eff6ff;
  cursor: pointer;
}

.btn-add-member svg { width: 14px; height: 14px; }

.member-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.member-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
}

.member-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #135bec, #6366f1);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 500;
}

.member-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.member-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.member-role {
  font-size: 12px;
  color: #64748b;
}

.btn-remove-member {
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

.btn-remove-member svg { width: 14px; height: 14px; color: #94a3b8; }
.btn-remove-member:hover { background: #fee2e2; }
.btn-remove-member:hover svg { color: #ef4444; }

@media (max-width: 1024px) {
  .org-container { grid-template-columns: 1fr; }
}
</style>
