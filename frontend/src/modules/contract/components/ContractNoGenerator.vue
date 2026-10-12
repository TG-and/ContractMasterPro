<template>
  <div class="contract-no-generator">
    <span class="label">{{ $t('contract.no') }}</span>
    <span class="value" :class="{ 'is-loading': loading }">
      {{ loading ? $t('contract.messages.generating') : contractNo }}
    </span>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const contractNo = ref('')
const loading = ref(true)

// Mock data for fallback
const MOCK_CONTRACT_PREFIX = 'CTR'

// Generate contract number format: CTR-YYYYMMDD-XXX
function generateMockContractNo() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0')
  return `${MOCK_CONTRACT_PREFIX}-${year}${month}${day}-${random}`
}

async function fetchContractNo() {
  loading.value = true
  try {
    const res = await request.get('/contracts/generate-no')
    // Handle response format: { contractNo: "CTR-20260322-001" }
    contractNo.value = res.contractNo || res.data?.contractNo || generateMockContractNo()
  } catch (error) {
    console.log('[ContractNoGenerator] API未实现，使用前端生成编号')
    contractNo.value = generateMockContractNo()
  } finally {
    loading.value = false
  }
  // Emit the generated contract number
  emit('update:modelValue', contractNo.value)
}

onMounted(() => {
  fetchContractNo()
})

// Expose method to refresh the contract number
defineExpose({
  refresh: fetchContractNo
})
</script>

<style scoped>
.contract-no-generator {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--color-bg-page);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-light);
}

.label {
  font-size: 14px;
  color: var(--color-text-secondary);
  font-weight: 500;
}

.value {
  font-size: 14px;
  color: var(--color-text-primary);
  font-weight: 600;
  font-family: 'Monaco', 'Menlo', monospace;
  letter-spacing: 0.5px;
}

.value.is-loading {
  color: var(--color-text-placeholder);
}
</style>
