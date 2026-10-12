/**
 * 工具函数集合
 */
import { formatCurrency } from './format'

/**
 * 格式化日期
 * @param {Date|string|number} date - 日期
 * @param {string} format - 格式化模板
 * @returns {string}
 */
export function formatDate(date, format = 'YYYY-MM-DD') {
  if (!date) return ''

  const d = new Date(date)
  if (isNaN(d.getTime())) return ''

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 格式化金额（按币种 + 语言本地化）
 * @param {number} amount - 金额
 * @param {string} currency - ISO 4217 币种代码，如 CNY / USD
 * @param {string} locale - 语言标识
 * @returns {string}
 */
export function formatAmount(amount, currency = 'CNY', locale = 'zh-CN') {
  if (amount === null || amount === undefined) return '-'
  return formatCurrency(amount, currency, locale)
}

/**
 * 验证邮箱格式
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return reg.test(email)
}

/**
 * 验证手机号格式
 * @param {string} phone
 * @returns {boolean}
 */
export function isValidPhone(phone) {
  const reg = /^1[3-9]\d{9}$/
  return reg.test(phone)
}

/**
 * 防抖函数
 * @param {Function} fn - 要执行的函数
 * @param {number} delay - 延迟时间(毫秒)
 * @returns {Function}
 */
export function debounce(fn, delay = 300) {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

/**
 * 节流函数
 * @param {Function} fn - 要执行的函数
 * @param {number} delay - 延迟时间(毫秒)
 * @returns {Function}
 */
export function throttle(fn, delay = 300) {
  let last = 0
  return function (...args) {
    const now = Date.now()
    if (now - last >= delay) {
      last = now
      fn.apply(this, args)
    }
  }
}

/**
 * 生成随机ID
 * @returns {string}
 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * 深拷贝
 * @param {any} obj - 要拷贝的对象
 * @returns {any}
 */
export function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj)
  if (obj instanceof Array) return obj.map(item => deepClone(item))

  const clonedObj = {}
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key])
    }
  }
  return clonedObj
}

/**
 * 简单的对象验证
 * @param {object} obj - 要验证的对象
 * @param {string[]} requiredFields - 必填字段
 * @returns {{ valid: boolean, missing: string[] }}
 */
export function validateRequired(obj, requiredFields) {
  const missing = requiredFields.filter(field => {
    const value = obj[field]
    return value === null || value === undefined || value === ''
  })
  return {
    valid: missing.length === 0,
    missing
  }
}

/**
 * 合同状态文本转换
 * @param {string} status
 * @returns {string}
 */
export function getContractStatusText(status) {
  const statusMap = {
    'draft': '草稿',
    'pending': '待审批',
    'approved': '已通过',
    'rejected': '已拒绝',
    'expired': '已过期',
    'terminated': '已终止'
  }
  return statusMap[status] || status
}

/**
 * 合同状态颜色映射
 * @param {string} status
 * @returns {string}
 */
export function getContractStatusColor(status) {
  const colorMap = {
    'draft': 'default',
    'pending': 'warning',
    'approved': 'success',
    'rejected': 'danger',
    'expired': 'info',
    'terminated': 'danger'
  }
  return colorMap[status] || 'default'
}
