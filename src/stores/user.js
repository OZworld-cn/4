/**
 * 用户状态管理Store
 * 功能：管理用户登录状态、Token、用户信息
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'
import router from '@/router'
import { ElMessage } from 'element-plus'

export const useUserStore = defineStore('user', () => {
  // ==================== State ====================
  /** Token令牌 */
  const token = ref(localStorage.getItem('token') || '')
  /** 刷新令牌 */
  const refreshToken = ref(localStorage.getItem('refreshToken') || '')
  /** 用户信息对象 */
  const userInfo = ref(null)
  /** 权限列表 */
  const permissions = ref([])
  /** 角色列表 */
  const roles = ref([])

  // ==================== Getters ====================
  /** 是否已登录 */
  const isLoggedIn = computed(() => !!token.value)
  /** 用户名 */
  const username = computed(() => userInfo.value?.username || '')
  /** 用户头像 */
  const avatar = computed(() => userInfo.value?.avatar || '')
  /** 用户角色 */
  const userRole = computed(() => userInfo.value?.role || '')
  /** 是否为管理员 */
  const isAdmin = computed(() => userRole.value === 'ADMIN')

  // ==================== Actions ====================
  /**
   * 用户登录
   * @param {Object} credentials - 登录凭证
   * @param {string} credentials.username - 用户名
   * @param {string} credentials.password - 密码
   * @returns {Promise<boolean>} 登录是否成功
   */
  const login = async (credentials) => {
    try {
      const res = await authApi.login(credentials)
      // 保存Token
      token.value = res.token
      refreshToken.value = res.refreshToken
      localStorage.setItem('token', res.token)
      localStorage.setItem('refreshToken', res.refreshToken)

      // 保存用户信息
      userInfo.value = res.userInfo
      roles.value = [res.userInfo.role]
      permissions.value = res.permissions || []

      ElMessage.success('登录成功')
      return true
    } catch (error) {
      console.error('登录失败:', error)
      return false
    }
  }

  /**
   * 获取用户信息
   * @returns {Promise<Object>} 用户信息
   */
  const fetchUserInfo = async () => {
    try {
      const res = await authApi.getUserInfo()
      userInfo.value = res
      roles.value = [res.role]
      permissions.value = res.permissions || []
      return res
    } catch (error) {
      console.error('获取用户信息失败:', error)
      return null
    }
  }

  /**
   * 设置Token（用于Token刷新）
   * @param {string} newToken - 新Token
   */
  const setToken = (newToken) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  /**
   * 更新用户信息
   * @param {Object} data - 更新的用户数据
   */
  const updateUserInfo = (data) => {
    userInfo.value = { ...userInfo.value, ...data }
  }

  /**
   * 用户登出
   * @param {boolean} redirect - 是否跳转到登录页
   */
  const logout = async (redirect = true) => {
    try {
      // 调用后端登出接口（可选）
      if (token.value) {
        await authApi.logout().catch(() => {})
      }
    } finally {
      // 清除所有状态
      token.value = ''
      refreshToken.value = ''
      userInfo.value = null
      permissions.value = []
      roles.value = []

      // 清除本地存储
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')

      // 跳转到登录页
      if (redirect) {
        router.push('/login')
      }

      ElMessage.success('已安全退出')
    }
  }

  /**
   * 检查是否有权限
   * @param {string|Array} permission - 权限标识
   * @returns {boolean} 是否有权限
   */
  const hasPermission = (permission) => {
    if (!permission) return true
    if (isAdmin.value) return true

    if (Array.isArray(permission)) {
      return permission.some(p => permissions.value.includes(p))
    }
    return permissions.value.includes(permission)
  }

  /**
   * 检查是否有角色
   * @param {string|Array} role - 角色标识
   * @returns {boolean} 是否有角色
   */
  const hasRole = (role) => {
    if (!role) return true

    if (Array.isArray(role)) {
      return role.some(r => roles.value.includes(r))
    }
    return roles.value.includes(role)
  }

  return {
    // State
    token,
    refreshToken,
    userInfo,
    permissions,
    roles,
    // Getters
    isLoggedIn,
    username,
    avatar,
    userRole,
    isAdmin,
    // Actions
    login,
    fetchUserInfo,
    setToken,
    updateUserInfo,
    logout,
    hasPermission,
    hasRole
  }
}, {
  // 配置持久化，刷新页面后自动恢复
  persist: {
    key: 'user-store',
    paths: ['token', 'refreshToken', 'userInfo', 'permissions', 'roles']
  }
})
