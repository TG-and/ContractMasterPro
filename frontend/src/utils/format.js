/**
 * 本地化格式化工具 —— 币种 / 日期 / 数字 / 时区。
 *
 * 设计原则：
 * - 所有展示层（列表、详情、审计时间、统计）统一调用本模块，避免各处自行 toLocaleString。
 * - 币种使用 ISO 4217 代码 + `Intl.NumberFormat`，金额始终携带币种，**不同币种不得直接相加**。
 * - 时间统一按用户偏好时区格式化（后端返回的时间视为系统时区/UTC）。
 */

/** 常用币种兜底字典（后端 sys_currency 不可用时使用） */
export const FALLBACK_CURRENCIES = [
  { code: 'CNY', name: '人民币', symbol: '¥', decimals: 2, enabled: true },
  { code: 'USD', name: '美元', symbol: '$', decimals: 2, enabled: true },
  { code: 'EUR', name: '欧元', symbol: '€', decimals: 2, enabled: true },
  { code: 'GBP', name: '英镑', symbol: '£', decimals: 2, enabled: true },
  { code: 'JPY', name: '日元', symbol: '¥', decimals: 0, enabled: true },
  { code: 'HKD', name: '港币', symbol: 'HK$', decimals: 2, enabled: true },
  { code: 'SGD', name: '新加坡元', symbol: 'S$', decimals: 2, enabled: true },
  { code: 'AUD', name: '澳元', symbol: 'A$', decimals: 2, enabled: true }
]

/**
 * 按币种格式化金额。
 * @param {number|string} amount 金额
 * @param {string} currencyCode ISO 4217 币种代码
 * @param {string} locale 语言标识（zh-CN / en-US）
 * @param {object} [options] 覆盖项：decimals / symbol / currencyDisplay
 * @returns {string}
 */
export function formatCurrency(amount, currencyCode, locale = 'zh-CN', options = {}) {
  if (amount === null || amount === undefined || amount === '') return '-'
  const value = Number(amount)
  if (Number.isNaN(value)) return '-'
  const code = (currencyCode || 'CNY').toUpperCase()
  const decimals = options.decimals
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      currencyDisplay: options.currencyDisplay || 'symbol',
      minimumFractionDigits: decimals !== undefined ? decimals : 2,
      maximumFractionDigits: decimals !== undefined ? decimals : 2
    }).format(value)
  } catch (e) {
    // 非法币种代码兜底
    return `${code} ${value.toFixed(decimals !== undefined ? decimals : 2)}`
  }
}

/**
 * 金额 + 币种代码（不依赖 Intl 币种识别的场景，例如表格内紧凑展示）。
 * @param {number|string} amount
 * @param {string} currencyCode
 * @param {string} locale
 */
export function formatAmountWithCode(amount, currencyCode, locale = 'zh-CN') {
  if (amount === null || amount === undefined || amount === '') return '-'
  const value = Number(amount)
  if (Number.isNaN(value)) return '-'
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value)
  return `${formatted} ${(currencyCode || 'CNY').toUpperCase()}`
}

/**
 * 格式化数字（本地化千分位）。
 */
export function formatNumber(value, locale = 'zh-CN', options = {}) {
  if (value === null || value === undefined || value === '') return '-'
  const num = Number(value)
  if (Number.isNaN(num)) return '-'
  return new Intl.NumberFormat(locale, options).format(num)
}

function parseDate(input) {
  if (!input) return null
  if (input instanceof Date) return input
  // 'yyyy-MM-dd HH:mm:ss' / ISO / 'yyyy-MM-dd'
  const normalized = String(input).replace(' ', 'T')
  const date = new Date(normalized)
  return Number.isNaN(date.getTime()) ? null : date
}

/**
 * 按用户时区格式化日期时间。
 * @param {string|Date} input
 * @param {object} [options]
 * @param {string} [options.locale='zh-CN']
 * @param {string} [options.timezone] IANA 时区，如 'Asia/Shanghai'
 * @param {'datetime'|'date'|'time'} [options.type='datetime']
 * @param {boolean} [options.withSeconds=true]
 */
export function formatDateTime(input, options = {}) {
  const date = parseDate(input)
  if (!date) return '-'
  const locale = options.locale || 'zh-CN'
  const type = options.type || 'datetime'
  const withSeconds = options.withSeconds !== false
  const base = {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }
  if (type === 'date') {
    // 日期无需时区
    return new Intl.DateTimeFormat(locale, base).format(date)
  }
  if (type === 'time') {
    const timeOnly = withSeconds
      ? { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }
      : { hour: '2-digit', minute: '2-digit', hour12: false }
    const timeOptions = { ...timeOnly, timeZone: options.timezone || undefined }
    try {
      return new Intl.DateTimeFormat(locale, timeOptions).format(date)
    } catch (e) {
      delete timeOptions.timeZone
      return new Intl.DateTimeFormat(locale, timeOptions).format(date)
    }
  }
  const timePart = withSeconds
    ? { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }
    : { hour: '2-digit', minute: '2-digit', hour12: false }
  const formatOptions = { ...base, ...timePart, timeZone: options.timezone || undefined }
  try {
    return new Intl.DateTimeFormat(locale, formatOptions).format(date)
  } catch (e) {
    delete formatOptions.timeZone
    return new Intl.DateTimeFormat(locale, formatOptions).format(date)
  }
}

/**
 * 兼容旧代码：toLocaleString 风格的时间格式化。
 */
export function formatDate(input, locale = 'zh-CN', timezone) {
  return formatDateTime(input, { locale, timezone, type: 'date' })
}

/** 常用时区清单（可按需扩展，仅用于 UI 下拉） */
export const COMMON_TIMEZONES = [
  'UTC',
  'Asia/Shanghai',
  'Asia/Hong_Kong',
  'Asia/Singapore',
  'Asia/Tokyo',
  'Asia/Seoul',
  'Asia/Dubai',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Moscow',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Sao_Paulo',
  'Australia/Sydney'
]

/** 当前浏览器时区 */
export function getBrowserTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
  } catch (e) {
    return 'UTC'
  }
}
