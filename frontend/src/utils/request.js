/**
 * Axios请求封装
 * 提供统一的请求/响应处理、错误处理、认证token管理等功能
 */
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import i18n from '@/i18n'

// 便捷翻译函数（非组件上下文）
const translate = (key, fallback) => {
  const result = i18n.global.t(key)
  return result === key && fallback ? fallback : result
}

// 创建axios实例
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    const authStore = useAuthStore()

    // 如果有token，添加到请求头
    if (authStore.token) {
      config.headers['Authorization'] = `Bearer ${authStore.token}`
    }

    // 携带当前语言，后端据此返回本地化消息
    config.headers['Accept-Language'] = i18n.global.locale.value || 'zh-CN'

    return config
  },
  error => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data

    // 如果返回的是二进制数据（如文件），直接返回
    if (response.config.responseType === 'blob' || response.config.responseType === 'arraybuffer') {
      return response
    }

    // 根据业务需求处理响应
    if (res.success !== undefined) {
      // 后端返回了统一格式
      if (res.success) {
        return res.data !== undefined ? res.data : res
      } else {
        const msg = res.message || translate('common.requestFailed', '请求失败')
        ElMessage.error(msg)
        return Promise.reject(new Error(msg))
      }
    }

    return res
  },
  error => {
    console.error('响应错误:', error)

    // 处理HTTP错误
    if (error.response) {
      const status = error.response.status
      const authStore = useAuthStore()

      switch (status) {
        case 401:
          // 未授权，清除token并跳转登录
          ElMessage.error(translate('auth.sessionExpired', '登录已过期，请重新登录'))
          authStore.logout()
          window.location.href = '/login'
          break
        case 403:
          ElMessage.error(translate('common.noPermission', '没有权限执行此操作'))
          break
        case 404:
          ElMessage.error(translate('common.notFound', '请求的资源不存在'))
          break
        case 500:
          ElMessage.error(translate('common.serverError', '服务器内部错误'))
          break
        default:
          ElMessage.error(error.response.data?.message || translate('common.requestFailed', '请求失败'))
      }
    } else if (error.code === 'ECONNABORTED') {
      ElMessage.error(translate('common.requestTimeout', '请求超时，请稍后重试'))
    } else {
      ElMessage.error(translate('common.networkError', '网络错误，请检查网络连接'))
    }

    return Promise.reject(error)
  }
)

/**
 * 发送GET请求
 * @param {string} url - 请求URL
 * @param {object} params - 请求参数
 * @param {object} config - 其他配置
 * @returns {Promise}
 */
export function get(url, params, config = {}) {
  return service.get(url, { params, ...config })
}

/**
 * 发送POST请求
 * @param {string} url - 请求URL
 * @param {object} data - 请求数据
 * @param {object} config - 其他配置
 * @returns {Promise}
 */
export function post(url, data, config = {}) {
  return service.post(url, data, config)
}

/**
 * 发送PUT请求
 * @param {string} url - 请求URL
 * @param {object} data - 请求数据
 * @param {object} config - 其他配置
 * @returns {Promise}
 */
export function put(url, data, config = {}) {
  return service.put(url, data, config)
}

/**
 * 发送DELETE请求
 * @param {string} url - 请求URL
 * @param {object} params - 请求参数
 * @param {object} config - 其他配置
 * @returns {Promise}
 */
export function del(url, params, config = {}) {
  return service.delete(url, { params, ...config })
}

/**
 * 发送PATCH请求
 * @param {string} url - 请求URL
 * @param {object} data - 请求数据
 * @param {object} config - 其他配置
 * @returns {Promise}
 */
export function patch(url, data, config = {}) {
  return service.patch(url, data, config)
}

/**
 * 上传文件
 * @param {string} url - 请求URL
 * @param {FormData} formData - 表单数据
 * @param {function} onProgress - 进度回调
 * @returns {Promise}
 */
export function upload(url, formData, onProgress) {
  return service.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    onUploadProgress: progressEvent => {
      if (onProgress && progressEvent.total) {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        onProgress(percent)
      }
    }
  })
}

/**
 * 下载文件
 * @param {string} url - 请求URL
 * @param {object} params - 请求参数
 * @param {string} fileName - 文件名
 * @returns {Promise}
 */
export function download(url, params, fileName) {
  return service.get(url, {
    params,
    responseType: 'blob'
  }).then(response => {
    const blob = new Blob([response])
    const link = document.createElement('a')
    link.href = window.URL.createObjectURL(blob)
    link.download = fileName || 'download'
    link.click()
    window.URL.revokeObjectURL(link.href)
  })
}

export default service
