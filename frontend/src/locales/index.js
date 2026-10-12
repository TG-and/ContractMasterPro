/**
 * 语言包注册中心
 *
 * 目录结构：
 *   src/locales/
 *     index.js          <- 本文件：注册支持的语言 + Element Plus 语言包映射
 *     utils.js          <- deepMerge / mergeLocaleModules
 *     zh-CN/index.js    <- 某语言的聚合入口（自动装载同目录模块文件）
 *     zh-CN/common.js   <- 按模块拆分的语言包（common/contract/system/...）
 *     en-US/index.js
 *     en-US/common.js
 *     ...
 *
 * 新增一种语言（例如 ja-JP）：
 *   1) 复制 src/locales/en-US 目录为 src/locales/ja-JP，翻译各模块文件；
 *   2) 在下方 import 并加入 messages（或使用 import.meta.glob 自动发现）；
 *   3) 在 LOCALES 中加入 { value: 'ja-JP', label: '日本語', shortLabel: 'JA' }；
 *   4) 在 elementLocales 中登记 Element Plus 语言包（element-plus/dist/locale/ja.mjs）。
 */
import zhCN from './zh-CN'
import enUS from './en-US'

import elementZhCn from 'element-plus/dist/locale/zh-cn.mjs'
import elementEn from 'element-plus/dist/locale/en.mjs'

/** 默认语言 */
export const DEFAULT_LOCALE = 'zh-CN'

/** 缺失翻译时的兜底语言 */
export const FALLBACK_LOCALE = 'zh-CN'

/** 各语言完整语言包 */
export const messages = {
  'zh-CN': zhCN,
  'en-US': enUS
}

/** 语言切换器使用的语言清单 */
export const LOCALES = [
  { value: 'zh-CN', label: '简体中文', shortLabel: '中文' },
  { value: 'en-US', label: 'English', shortLabel: 'EN' }
]

/** 语言 -> Element Plus 语言包（分页、日期选择器、表格空数据等） */
export const elementLocales = {
  'zh-CN': elementZhCn,
  'en-US': elementEn
}

/**
 * 规范化任意语言标识到受支持的语言。
 * 兼容 'en'、'en_US'、'zh'、'zh-Hans' 等写法。
 * @param {string} value
 * @returns {string}
 */
export function normalizeLocale(value) {
  if (!value) return DEFAULT_LOCALE
  const raw = String(value).replace('_', '-')
  if (messages[raw]) return raw
  const lower = raw.toLowerCase()
  if (lower.startsWith('zh')) return 'zh-CN'
  if (lower.startsWith('en')) return 'en-US'
  return DEFAULT_LOCALE
}

/**
 * 返回 Element Plus 语言包，未登记时兜底默认语言。
 * @param {string} locale
 */
export function getElementLocale(locale) {
  return elementLocales[locale] || elementLocales[FALLBACK_LOCALE]
}
