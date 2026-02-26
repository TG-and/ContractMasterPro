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

// 登录接口
export const login = (data) => request.post('/auth/login', data)
// 登出接口
export const logout = () => request.post('/auth/logout')
// 获取当前用户信息
export const getCurrentUser = () => request.get('/auth/current')

export default request
