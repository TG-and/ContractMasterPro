/**
 * 本地化偏好 Store —— 语言 / 时区 / 默认币种。
 *
 * 持久化策略：
 * - 浏览器：localStorage（刷新后保持，未登录也可用）；
 * - 用户偏好：登录后 best-effort 同步到后端（sys_user.locale / timezone / default_currency）。
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import i18n from '@/i18n'
import { DEFAULT_LOCALE, FALLBACK_LOCALE, LOCALES, normalizeLocale, getElementLocale } from '@/locales'
import { getBrowserTimezone } from '@/utils/format'
import { getEnabledCurrencies, updateUserPreferences } from '@/api/platform'
import { useAuthStore } from '@/stores/auth'

const LOCALE_KEY = 'locale'
const TIMEZONE_KEY = 'timezone'
const CURRENCY_KEY = 'defaultCurrency'

function readStorage(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback
  } catch (e) {
    return fallback
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch (e) {
    /* ignore */
  }
}

export const useLocaleStore = defineStore('locale', () => {
  const locale = ref(normalizeLocale(readStorage(LOCALE_KEY, DEFAULT_LOCALE)))
  const timezone = ref(readStorage(TIMEZONE_KEY, getBrowserTimezone()))
  const defaultCurrency = ref((readStorage(CURRENCY_KEY, 'CNY') || 'CNY').toUpperCase())

  /** 币种主数据（后端不可用时使用兜底字典） */
  const currencies = ref([])
  const currenciesLoaded = ref(false)

  const elementLocale = computed(() => getElementLocale(locale.value))
  const availableLocales = LOCALES

  /** 应用语言到 vue-i18n 与 <html lang> */
  function applyLocale(next) {
    const normalized = normalizeLocale(next)
    locale.value = normalized
    i18n.global.locale.value = normalized
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', normalized)
    }
  }

  /**
   * 切换语言（即时生效 + 持久化 + 同步用户偏好）。
   * @param {string} next
   */
  function setLocale(next) {
    applyLocale(next)
    writeStorage(LOCALE_KEY, locale.value)
    syncPreferences()
  }

  function setTimezone(next) {
    timezone.value = next || getBrowserTimezone()
    writeStorage(TIMEZONE_KEY, timezone.value)
    syncPreferences()
  }

  function setDefaultCurrency(next) {
    defaultCurrency.value = (next || 'CNY').toUpperCase()
    writeStorage(CURRENCY_KEY, defaultCurrency.value)
    syncPreferences()
  }

  /**
   * 应用登录用户携带的偏好（登录 / 获取完整用户信息后调用）。
   * @param {{locale?: string, timezone?: string, defaultCurrency?: string}} prefs
   */
  function applyUserPreferences(prefs = {}) {
    if (!prefs) return
    const nextLocale = prefs.locale || prefs.language
    if (nextLocale && normalizeLocale(nextLocale) !== locale.value) {
      applyLocale(nextLocale)
      writeStorage(LOCALE_KEY, locale.value)
    }
    if (prefs.timezone) {
      timezone.value = prefs.timezone
      writeStorage(TIMEZONE_KEY, timezone.value)
    }
    if (prefs.defaultCurrency) {
      defaultCurrency.value = String(prefs.defaultCurrency).toUpperCase()
      writeStorage(CURRENCY_KEY, defaultCurrency.value)
    }
  }

  /** 尽力同步到后端；未登录或接口不可用时不阻塞交互 */
  async function syncPreferences() {
    try {
      const authStore = useAuthStore()
      if (!authStore.token) return
      await updateUserPreferences({
        locale: locale.value,
        timezone: timezone.value,
        defaultCurrency: defaultCurrency.value
      })
    } catch (e) {
      /* best-effort */
    }
  }

  /**
   * 加载币种主数据（带兜底）。
   */
  async function loadCurrencies(force = false) {
    if (currenciesLoaded.value && !force) return currencies.value
    try {
      const data = await getEnabledCurrencies()
      const list = Array.isArray(data) ? data : (data && data.content) || []
      if (list.length) {
        currencies.value = list
        currenciesLoaded.value = true
      }
    } catch (e) {
      /* 使用兜底字典 */
    }
    return currencies.value
  }

  /** 初始化：确保 i18n / html lang 与存储一致 */
  function init() {
    applyLocale(locale.value)
  }

  return {
    locale,
    timezone,
    defaultCurrency,
    currencies,
    elementLocale,
    availableLocales,
    applyLocale,
    setLocale,
    setTimezone,
    setDefaultCurrency,
    applyUserPreferences,
    syncPreferences,
    loadCurrencies,
    init
  }
})

export { FALLBACK_LOCALE }
