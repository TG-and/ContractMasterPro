// 消息通知API封装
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

// 获取消息列表
export const getMessages = (params) => request.get('/messages', { params })

// 获取指定状态的消息列表（分页）
export const getMessagesByStatus = (userId, page, size, isRead) => {
  return request.get('/messages', {
    params: { userId, page, size, isRead }
  })
}

// 获取未读消息列表
export const getUnreadMessages = (userId) => request.get('/messages/unread', { params: { userId } })

// 获取未读消息数量
export const getUnreadCount = (userId) => request.get('/messages/unread-count', { params: { userId } })

// 获取消息详情
export const getMessageById = (id) => request.get(`/messages/${id}`)

// 标记消息为已读
export const markAsRead = (id) => request.put(`/messages/${id}/read`)

// 标记所有消息为已读
export const markAllAsRead = (userId) => request.put('/messages/read-all', null, { params: { userId } })

// 删除消息
export const deleteMessage = (id) => request.delete(`/messages/${id}`)

// 获取消息统计
export const getMessageStats = (userId) => request.get('/messages/stats', { params: { userId } })

export default request
