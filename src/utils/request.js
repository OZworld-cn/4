/**
 * HTTP请求封装模块
 * 基于Axios封装，提供统一的请求拦截、响应处理、错误处理
 * 功能：
 * 1. 自动添加Token到请求头
 * 2. 统一错误处理和提示
 * 3. 请求/响应拦截器
 * 4. 自动刷新Token机制
 */
import axios from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/user'
import router from '@/router'

// 创建axios实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000, // 请求超时时间30秒
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求队列，用于取消重复请求
const pendingRequests = new Map()

/**
 * 生成请求唯一标识
 * @param {Object} config - 请求配置
 * @returns {string} 请求标识
 */
const generateRequestKey = (config) => {
  return `${config.method}&${config.url}&${JSON.stringify(config.params)}&${JSON.stringify(config.data)}`
}

/**
 * 添加请求到队列
 * @param {Object} config - 请求配置
 */
const addPendingRequest = (config) => {
  const requestKey = generateRequestKey(config)
  config.cancelToken = config.cancelToken || new axios.CancelToken((cancel) => {
    if (!pendingRequests.has(requestKey)) {
      pendingRequests.set(requestKey, cancel)
    }
  })
}

/**
 * 移除队列中的请求
 * @param {Object} config - 请求配置
 */
const removePendingRequest = (config) => {
  const requestKey = generateRequestKey(config)
  if (pendingRequests.has(requestKey)) {
    const cancel = pendingRequests.get(requestKey)
    cancel('取消重复请求')
    pendingRequests.delete(requestKey)
  }
}

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 移除重复请求
    removePendingRequest(config)
    // 添加当前请求到队列（非GET请求不取消重复）
    if (config.method !== 'get') {
      addPendingRequest(config)
    }

    // 从Pinia store获取token
    const userStore = useUserStore()
    const token = userStore.token

    // 如果有token则添加到请求头
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // 添加时间戳防止缓存
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now()
      }
    }

    return config
  },
  (error) => {
    console.error('请求拦截器错误:', error)
    return Promise.reject(error)
  }
)

// 是否正在刷新Token的标志
let isRefreshing = false
// 等待刷新Token的请求队列
let refreshSubscribers = []

/**
 * 通知所有等待的请求使用新Token重试
 * @param {string} token - 新Token
 */
const onTokenRefreshed = (token) => {
  refreshSubscribers.forEach((callback) => callback(token))
  refreshSubscribers = []
}

/**
 * 将请求添加到刷新队列
 * @param {Function} callback - 回调函数
 */
const addRefreshSubscriber = (callback) => {
  refreshSubscribers.push(callback)
}

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 移除队列中的请求
    removePendingRequest(response.config)

    // 获取响应数据
    const res = response.data

    // 根据后端返回的状态码处理
    const code = res.code || 200

    // 成功响应
    if (code === 200 || code === 0) {
      return res.data !== undefined ? res.data : res
    }

    // 业务错误处理
    ElMessage.error(res.message || '请求失败')
    return Promise.reject(new Error(res.message || '请求失败'))
  },
  async (error) => {
    // 移除队列中的请求
    if (error.config) {
      removePendingRequest(error.config)
    }

    // 取消请求的错误不提示
    if (axios.isCancel(error)) {
      return Promise.reject(error)
    }

    const { response } = error
    const userStore = useUserStore()

    if (response) {
      const status = response.status
      const message = response.data?.message || '请求失败'

      switch (status) {
        case 400:
          ElMessage.error(message || '请求参数错误')
          break

        case 401:
          // Token过期，尝试刷新
          if (!isRefreshing) {
            isRefreshing = true
            try {
              // 调用刷新Token接口
              const refreshToken = userStore.refreshToken
              if (refreshToken) {
                const res = await axios.post('/api/auth/refresh', { refreshToken })
                const newToken = res.data.data.token
                userStore.setToken(newToken)
                onTokenRefreshed(newToken)
                isRefreshing = false

                // 重试原请求
                error.config.headers.Authorization = `Bearer ${newToken}`
                return request(error.config)
              }
            } catch (refreshError) {
              isRefreshing = false
              // 刷新失败，跳转到登录页
              ElMessageBox.confirm(
                '登录已过期，请重新登录',
                '系统提示',
                {
                  confirmButtonText: '重新登录',
                  cancelButtonText: '取消',
                  type: 'warning'
                }
              ).then(() => {
                userStore.logout()
                router.push('/login')
              })
            }
          } else {
            // 等待Token刷新
            return new Promise((resolve) => {
              addRefreshSubscriber((token) => {
                error.config.headers.Authorization = `Bearer ${token}`
                resolve(request(error.config))
              })
            })
          }
          break

        case 403:
          ElMessage.error('没有权限执行此操作')
          break

        case 404:
          ElMessage.error('请求的资源不存在')
          break

        case 500:
          ElMessage.error('服务器内部错误，请稍后重试')
          break

        default:
          ElMessage.error(message || `请求失败: ${status}`)
      }
    } else {
      // 网络错误或请求超时
      if (error.message.includes('timeout')) {
        ElMessage.error('请求超时，请检查网络连接')
      } else if (error.message.includes('Network Error')) {
        ElMessage.error('网络连接失败，请检查网络')
      } else {
        ElMessage.error('请求失败，请稍后重试')
      }
    }

    return Promise.reject(error)
  }
)

/**
 * 封装常用HTTP方法
 */
export const http = {
  /**
   * GET请求
   * @param {string} url - 请求地址
   * @param {Object} params - 查询参数
   * @param {Object} config - 额外配置
   */
  get: (url, params = {}, config = {}) => {
    return request.get(url, { params, ...config })
  },

  /**
   * POST请求
   * @param {string} url - 请求地址
   * @param {Object} data - 请求体数据
   * @param {Object} config - 额外配置
   */
  post: (url, data = {}, config = {}) => {
    return request.post(url, data, config)
  },

  /**
   * PUT请求
   * @param {string} url - 请求地址
   * @param {Object} data - 请求体数据
   * @param {Object} config - 额外配置
   */
  put: (url, data = {}, config = {}) => {
    return request.put(url, data, config)
  },

  /**
   * DELETE请求
   * @param {string} url - 请求地址
   * @param {Object} params - 查询参数
   * @param {Object} config - 额外配置
   */
  delete: (url, params = {}, config = {}) => {
    return request.delete(url, { params, ...config })
  },

  /**
   * 上传文件
   * @param {string} url - 上传地址
   * @param {FormData} formData - 表单数据
   * @param {Function} onProgress - 进度回调
   */
  upload: (url, formData, onProgress) => {
    return request.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          onProgress(percent)
        }
      }
    })
  },

  /**
   * 下载文件
   * @param {string} url - 下载地址
   * @param {Object} params - 查询参数
   * @param {string} filename - 保存文件名
   */
  download: (url, params = {}, filename) => {
    return request.get(url, {
      params,
      responseType: 'blob'
    }).then((blob) => {
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = filename || 'download'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(link.href)
    })
  }
}

export default request
