// vue-i18n 多语言配置文件
import { createI18n } from 'vue-i18n'
import { messages, DEFAULT_LOCALE, FALLBACK_LOCALE, normalizeLocale } from '@/locales'

// 从 localStorage 获取保存的语言设置，默认中文
const savedLocale = normalizeLocale(
  typeof localStorage !== 'undefined' ? localStorage.getItem('locale') : DEFAULT_LOCALE
)

// 日期时间格式化配置
const datetimeFormats = {
  'zh-CN': {
    short: { year: 'numeric', month: '2-digit', day: '2-digit' },
    long: { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }
  },
  'en-US': {
    short: { year: 'numeric', month: '2-digit', day: '2-digit' },
    long: { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }
  }
}

// 数字格式化配置（金额按合同币种动态格式化，见 @/utils/format）
const numberFormats = {
  'zh-CN': {
    decimal: { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 },
    integer: { style: 'decimal', maximumFractionDigits: 0 }
  },
  'en-US': {
    decimal: { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 },
    integer: { style: 'decimal', maximumFractionDigits: 0 }
  }
}

// 创建 i18n 实例
const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: savedLocale,
  fallbackLocale: FALLBACK_LOCALE,
  messages,
  datetimeFormats,
  numberFormats
})

export default i18n
