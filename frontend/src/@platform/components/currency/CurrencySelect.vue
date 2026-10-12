<template>
  <el-select
    :model-value="modelValue"
    filterable
    :placeholder="t('currency.selectCurrency')"
    :style="{ width: '100%' }"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <el-option
      v-for="item in options"
      :key="item.code"
      :label="optionLabel(item)"
      :value="item.code"
    />
  </el-select>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocaleStore } from '@/stores/locale'
import { FALLBACK_CURRENCIES } from '@/utils/format'

defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])

const { t, locale } = useI18n()
const localeStore = useLocaleStore()

const options = computed(() => {
  const list = localeStore.currencies && localeStore.currencies.length
    ? localeStore.currencies
    : FALLBACK_CURRENCIES
  return list.filter((c) => c.enabled !== false)
})

function optionLabel(item) {
  const symbol = item.symbol ? ` (${item.symbol})` : ''
  // 币种名称属于主数据，按语言给出中文名或代码（避免机翻）
  const name = locale.value === 'zh-CN' ? item.name : item.code
  return `${item.code} · ${name}${symbol}`
}

onMounted(() => {
  localeStore.loadCurrencies()
})
</script>
