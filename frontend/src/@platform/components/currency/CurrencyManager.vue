<template>
  <div class="currency-manager">
    <div class="currency-manager__header">
      <div>
        <h3 class="currency-manager__title">{{ t('currency.title') }}</h3>
        <p class="currency-manager__desc">{{ t('currency.desc') }}</p>
      </div>
      <div class="currency-manager__actions">
        <el-button :icon="Refresh" @click="load">{{ t('common.refresh') }}</el-button>
        <el-button type="primary" :icon="Plus" @click="openCreate">{{ t('currency.add') }}</el-button>
      </div>
    </div>

    <el-table :data="list" v-loading="loading" border stripe>
      <el-table-column prop="code" :label="t('currency.code')" width="120" />
      <el-table-column prop="name" :label="t('currency.name')" min-width="160" />
      <el-table-column prop="symbol" :label="t('currency.symbol')" width="110" />
      <el-table-column prop="decimals" :label="t('currency.decimals')" width="120" align="center" />
      <el-table-column :label="t('common.status')" width="120" align="center">
        <template #default="{ row }">
          <el-tag :type="row.enabled ? 'success' : 'info'">
            {{ row.enabled ? t('currency.enabled') : t('currency.disabled') }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="sortOrder" :label="t('currency.sortOrder')" width="100" align="center" />
      <el-table-column :label="t('common.actions')" width="160" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">{{ t('common.edit') }}</el-button>
          <el-button link type="danger" @click="remove(row)">{{ t('common.delete') }}</el-button>
        </template>
      </el-table-column>
      <template #empty>{{ t('common.noData') }}</template>
    </el-table>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? t('currency.edit') : t('currency.add')"
      width="480px"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item :label="t('currency.code')" prop="code">
          <el-input
            v-model="form.code"
            :disabled="isEdit"
            :placeholder="t('currency.codePlaceholder')"
            maxlength="3"
            style="text-transform: uppercase"
          />
        </el-form-item>
        <el-form-item :label="t('currency.name')" prop="name">
          <el-input v-model="form.name" :placeholder="t('currency.namePlaceholder')" />
        </el-form-item>
        <el-form-item :label="t('currency.symbol')" prop="symbol">
          <el-input v-model="form.symbol" :placeholder="t('currency.symbolPlaceholder')" maxlength="10" />
        </el-form-item>
        <el-form-item :label="t('currency.decimals')" prop="decimals">
          <el-input-number v-model="form.decimals" :min="0" :max="4" />
        </el-form-item>
        <el-form-item :label="t('currency.enabled')" prop="enabled">
          <el-switch v-model="form.enabled" />
          <span class="currency-manager__tip">{{ t('currency.enabledTip') }}</span>
        </el-form-item>
        <el-form-item :label="t('currency.sortOrder')" prop="sortOrder">
          <el-input-number v-model="form.sortOrder" :min="0" :max="9999" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ t('common.cancel') }}</el-button>
        <el-button type="primary" :loading="saving" @click="submit">{{ t('common.confirm') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Refresh } from '@element-plus/icons-vue'
import {
  getCurrencies,
  createCurrency,
  updateCurrency,
  deleteCurrency
} from '@/api/platform'
import { useLocaleStore } from '@/stores/locale'

const { t } = useI18n()
const localeStore = useLocaleStore()

const list = ref([])
const loading = ref(false)
const saving = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const formRef = ref(null)

const form = reactive({
  code: '',
  name: '',
  symbol: '',
  decimals: 2,
  enabled: true,
  sortOrder: 0
})

const rules = computed(() => ({
  code: [
    { required: true, message: t('currency.codeRequired'), trigger: 'blur' },
    { pattern: /^[A-Za-z]{3}$/, message: t('currency.codeFormat'), trigger: 'blur' }
  ],
  name: [{ required: true, message: t('currency.nameRequired'), trigger: 'blur' }],
  decimals: [{ required: true, message: t('currency.decimalsRequired'), trigger: 'change' }]
}))

async function load() {
  loading.value = true
  try {
    const data = await getCurrencies()
    list.value = Array.isArray(data) ? data : (data && data.content) || []
    // 同步 Store 中的币种缓存，供合同表单下拉使用
    localeStore.currencies = list.value.filter((c) => c.enabled)
  } catch (e) {
    ElMessage.error(t('currency.loadFailed'))
  } finally {
    loading.value = false
  }
}

function resetForm() {
  form.code = ''
  form.name = ''
  form.symbol = ''
  form.decimals = 2
  form.enabled = true
  form.sortOrder = list.value.length
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row) {
  isEdit.value = true
  editingId.value = row.id
  form.code = row.code
  form.name = row.name
  form.symbol = row.symbol
  form.decimals = row.decimals
  form.enabled = row.enabled
  form.sortOrder = row.sortOrder
  dialogVisible.value = true
}

async function submit() {
  if (!formRef.value) return
  try {
    await formRef.value.validate()
  } catch (e) {
    return
  }
  saving.value = true
  try {
    const payload = { ...form, code: (form.code || '').toUpperCase() }
    if (isEdit.value) {
      await updateCurrency(editingId.value, payload)
      ElMessage.success(t('currency.updateSuccess'))
    } else {
      await createCurrency(payload)
      ElMessage.success(t('currency.createSuccess'))
    }
    dialogVisible.value = false
    await load()
  } catch (e) {
    /* 错误消息已由请求拦截器提示 */
  } finally {
    saving.value = false
  }
}

async function remove(row) {
  try {
    await ElMessageBox.confirm(
      t('currency.deleteConfirm', { code: row.code }),
      t('common.warning'),
      { type: 'warning' }
    )
  } catch (e) {
    return
  }
  try {
    await deleteCurrency(row.id)
    ElMessage.success(t('currency.deleteSuccess'))
    await load()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

onMounted(load)

defineExpose({ load })
</script>

<style scoped>
.currency-manager {
  padding: 4px 0;
}

.currency-manager__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 16px;
}

.currency-manager__title {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.currency-manager__desc {
  margin: 0;
  font-size: 13px;
  color: #64748b;
}

.currency-manager__actions {
  display: flex;
  gap: 8px;
}

.currency-manager__tip {
  margin-left: 12px;
  font-size: 12px;
  color: #94a3b8;
}
</style>
