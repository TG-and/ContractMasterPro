/**
 * 展示层统一本地化格式化 composable。
 * 组合当前语言 + 用户时区 + 默认币种，供列表/详情/审计时间复用。
 */
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocaleStore } from '@/stores/locale'
import { formatCurrency, formatDateTime, formatNumber } from '@/utils/format'

export function useFormat() {
  const { locale } = useI18n()
  const localeStore = useLocaleStore()

  const fDateTime = (value, options = {}) =>
    formatDateTime(value, { locale: locale.value, timezone: localeStore.timezone, ...options })

  const fDate = (value) => fDateTime(value, { type: 'date' })

  const fCurrency = (amount, currency) =>
    formatCurrency(amount, currency || localeStore.defaultCurrency, locale.value)

  const fNumber = (value, options = {}) => formatNumber(value, locale.value, options)

  return {
    formatDateTime: fDateTime,
    formatDate: fDate,
    formatCurrency: fCurrency,
    formatNumber: fNumber,
    locale,
    timezone: computed(() => localeStore.timezone),
    defaultCurrency: computed(() => localeStore.defaultCurrency)
  }
}
