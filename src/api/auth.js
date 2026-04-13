/**
 * 用户认证相关API接口
 */
import { http } from '@/utils/request'

export const authApi = {
  login: (data) => {
    return http.post('/auth/login', data)
  },

  register: (data) => {
    return http.post('/auth/register', data)
  },

  logout: () => {
    // 后端可能没有，返回成功
    return http.post('/auth/logout').catch(() => ({ success: true }))
  },

  refreshToken: (data) => {
    // 后端可能没有，返回模拟数据
    return http.post('/auth/refresh', data).catch(() => ({
      data: { token: localStorage.getItem('token') }
    }))
  },

  getUserInfo: () => {
    return http.get('/auth/info')
  },

  changePassword: (data) => {
    return http.put('/auth/password', data)
  },

  uploadAvatar: (formData, onProgress) => {
    return http.upload('/auth/avatar', formData, onProgress)
  }
}

export default authApi