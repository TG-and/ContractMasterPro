// 认证API封装
import axios from 'axios'

// 创建axios实例
const request = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 请求拦截器 - 自动添加Token
request.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器
request.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    return Promise.reject(error)
  }
)

// 登录接口
export const login = (data) => request.post('/auth/login', data)
// 登出接口
export const logout = () => request.post('/auth/logout')
// 获取当前用户信息
export const getCurrentUser = () => request.get('/auth/current')
// 获取当前用户完整信息
export const getCurrentUserFull = () => request.get('/auth/current/full')
// 修改密码
export const changePassword = (data) => request.post('/auth/password', data)
// 获取登录日志
export const getLoginLogs = (params) => request.get('/auth/login-logs', { params })
// 获取验证码
export const getCaptcha = () => request.get('/auth/captcha')
// 验证验证码
export const verifyCaptcha = (code) => request.post('/auth/captcha/verify', { code })

export default request
