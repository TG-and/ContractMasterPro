/**
 * 工具函数测试
 */
import { describe, it, expect } from 'vitest'
import {
  formatDate,
  formatAmount,
  isValidEmail,
  isValidPhone,
  debounce,
  throttle,
  generateId,
  deepClone,
  validateRequired,
  getContractStatusText,
  getContractStatusColor
} from '@/utils/index'

describe('工具函数测试', () => {
  describe('formatDate', () => {
    it('应该正确格式化日期为 YYYY-MM-DD', () => {
      const result = formatDate('2024-01-15', 'YYYY-MM-DD')
      expect(result).toBe('2024-01-15')
    })

    it('应该正确格式化日期时间', () => {
      const result = formatDate('2024-01-15 10:30:00', 'YYYY-MM-DD HH:mm:ss')
      expect(result).toBe('2024-01-15 10:30:00')
    })

    it('空日期应返回空字符串', () => {
      expect(formatDate(null)).toBe('')
      expect(formatDate(undefined)).toBe('')
      expect(formatDate('')).toBe('')
    })

    it('无效日期应返回空字符串', () => {
      expect(formatDate('invalid-date')).toBe('')
    })

    it('应该处理时间戳', () => {
      const timestamp = new Date('2024-06-20').getTime()
      const result = formatDate(timestamp, 'YYYY-MM-DD')
      expect(result).toBe('2024-06-20')
    })
  })

  describe('formatAmount', () => {
    it('应该正确格式化金额', () => {
      expect(formatAmount(1000)).toBe('¥1,000.00')
      expect(formatAmount(1234567.89)).toBe('¥1,234,567.89')
    })

    it('应该使用自定义货币符号', () => {
      expect(formatAmount(1000, '$')).toBe('$1,000.00')
    })

    it('null 或 undefined 应返回 -', () => {
      expect(formatAmount(null)).toBe('-')
      expect(formatAmount(undefined)).toBe('-')
    })
  })

  describe('isValidEmail', () => {
    it('应该验证正确的邮箱', () => {
      expect(isValidEmail('test@example.com')).toBe(true)
      expect(isValidEmail('user.name@domain.co.uk')).toBe(true)
    })

    it('应该拒绝无效的邮箱', () => {
      expect(isValidEmail('invalid')).toBe(false)
      expect(isValidEmail('@example.com')).toBe(false)
      expect(isValidEmail('test@')).toBe(false)
      expect(isValidEmail('')).toBe(false)
    })
  })

  describe('isValidPhone', () => {
    it('应该验证正确的手机号', () => {
      expect(isValidPhone('13800138000')).toBe(true)
      expect(isValidPhone('15912345678')).toBe(true)
    })

    it('应该拒绝无效的手机号', () => {
      expect(isValidPhone('12345678901')).toBe(false)
      expect(isValidPhone('1380013800')).toBe(false)
      expect(isValidPhone('abc')).toBe(false)
      expect(isValidPhone('')).toBe(false)
    })
  })

  describe('debounce', () => {
    it('应该延迟执行函数', async () => {
      let count = 0
      const fn = debounce(() => { count++ }, 100)

      fn()
      expect(count).toBe(0)

      await new Promise(resolve => setTimeout(resolve, 150))
      expect(count).toBe(1)
    })

    it('应该只执行最后一次', async () => {
      let count = 0
      const fn = debounce(() => { count++ }, 100)

      fn()
      fn()
      fn()

      await new Promise(resolve => setTimeout(resolve, 150))
      expect(count).toBe(1)
    })
  })

  describe('throttle', () => {
    it('应该在时间间隔内只执行一次', async () => {
      let count = 0
      const fn = throttle(() => { count++ }, 100)

      fn()
      fn()
      fn()
      expect(count).toBe(1)

      await new Promise(resolve => setTimeout(resolve, 150))
      fn()
      expect(count).toBe(2)
    })
  })

  describe('generateId', () => {
    it('应该生成唯一ID', () => {
      const id1 = generateId()
      const id2 = generateId()

      expect(id1).not.toBe(id2)
      expect(id1).toContain('-')
    })
  })

  describe('deepClone', () => {
    it('应该深拷贝对象', () => {
      const original = { a: 1, b: { c: 2 } }
      const cloned = deepClone(original)

      cloned.b.c = 3

      expect(original.b.c).toBe(2)
      expect(cloned.b.c).toBe(3)
    })

    it('应该深拷贝数组', () => {
      const original = [1, [2, 3]]
      const cloned = deepClone(original)

      cloned[1][0] = 99

      expect(original[1][0]).toBe(2)
    })

    it('应该处理基本类型', () => {
      expect(deepClone(1)).toBe(1)
      expect(deepClone('test')).toBe('test')
      expect(deepClone(null)).toBe(null)
    })
  })

  describe('validateRequired', () => {
    it('应该验证必填字段', () => {
      const obj = { name: 'test', email: 'test@example.com' }
      const result = validateRequired(obj, ['name', 'email'])

      expect(result.valid).toBe(true)
      expect(result.missing).toEqual([])
    })

    it('应该检测缺失的必填字段', () => {
      const obj = { name: 'test' }
      const result = validateRequired(obj, ['name', 'email'])

      expect(result.valid).toBe(false)
      expect(result.missing).toContain('email')
    })

    it('应该处理空字符串', () => {
      const obj = { name: '' }
      const result = validateRequired(obj, ['name'])

      expect(result.valid).toBe(false)
    })
  })

  describe('getContractStatusText', () => {
    it('应该返回正确的状态文本', () => {
      expect(getContractStatusText('draft')).toBe('草稿')
      expect(getContractStatusText('pending')).toBe('待审批')
      expect(getContractStatusText('approved')).toBe('已通过')
      expect(getContractStatusText('rejected')).toBe('已拒绝')
    })

    it('未知状态应返回原值', () => {
      expect(getContractStatusText('unknown')).toBe('unknown')
    })
  })

  describe('getContractStatusColor', () => {
    it('应该返回正确的状态颜色', () => {
      expect(getContractStatusColor('draft')).toBe('default')
      expect(getContractStatusColor('pending')).toBe('warning')
      expect(getContractStatusColor('approved')).toBe('success')
      expect(getContractStatusColor('rejected')).toBe('danger')
    })

    it('未知状态应返回默认颜色', () => {
      expect(getContractStatusColor('unknown')).toBe('default')
    })
  })
})
