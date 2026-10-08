// 报表统计API封装
import request from './auth'

// 获取统计数据概览
export const getStatistics = (params) => request.get('/statistics/overview', { params })

// 获取合同状态分布
export const getContractStatusDistribution = (params) => request.get('/statistics/status-distribution', { params })

// 获取合同类型分布
export const getContractTypeDistribution = (params) => request.get('/statistics/type-distribution', { params })

// 获取合同趋势数据
export const getContractTrend = (params) => request.get('/statistics/trend', { params })

// 获取部门合同统计
export const getDepartmentStatistics = (params) => request.get('/statistics/department', { params })

// 获取审批效率数据
export const getApprovalEfficiency = (params) => request.get('/statistics/approval-efficiency', { params })

// 导出报表
export const exportReport = (params) => request.get('/statistics/export', { params })
