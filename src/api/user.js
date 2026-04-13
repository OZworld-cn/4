/**
 * 用户管理相关API接口
 */
import { http } from '@/utils/request'

export const userApi = {
  // ========== 用户管理 ==========
  getList: (params = {}) => {
    return http.get('/user/list', params)
  },

  getDetail: (id) => {
    return http.get(`/user/${id}`)
  },

  create: (data) => {
    return http.post('/user', data)
  },

  update: (id, data) => {
    return http.put(`/user/${id}`, data)
  },

  delete: (id) => {
    return http.delete(`/user/${id}`)
  },

  batchDelete: (ids) => {
    return http.post('/user/batch-delete', { ids })
  },

  resetPassword: (id, newPassword = null) => {
    return http.put(`/user/${id}/password`, { newPassword })
  },

  updateStatus: (id, status) => {
    return http.put(`/user/${id}/status`, { status })
  },

  // ========== 当前用户 ==========
  getCurrentUser: () => {
    return http.get('/auth/info')  // 使用auth接口
  },

  updateCurrentUser: (data) => {
    return http.put('/user/current', data)
  },

  uploadAvatar: (formData) => {
    return http.upload('/user/avatar', formData)
  },

  // ========== 操作日志 - 适配新接口 ==========
  getOperationLogs: (params = {}) => {
    return http.get('/logs/operation-logs', params)
  },

  // ========== 导出 ==========
  export: (params = {}) => {
    return http.download('/user/export', params, '用户清单.xlsx')
  }
}

export default userApi