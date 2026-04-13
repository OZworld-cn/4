/**
 * 预警系统相关API接口
 * 适配后端 AlertRecordController 实际路径
 */
import { http } from '@/utils/request'

/**
 * 预警系统API对象
 * 注意：后端使用 /api/alert 路径，前端保持 /api/warning 调用习惯
 */
export const warningApi = {
  /**
   * 获取预警列表
   */
  getList: (params = {}) => {
    return http.get('/alert/list', params)
  },

  /**
   * 获取预警详情
   */
  getDetail: (id) => {
    return http.get(`/alert/${id}`)
  },

  /**
   * 创建预警
   */
  create: (data) => {
    return http.post('/alert', data)
  },

  /**
   * 更新预警
   */
  update: (id, data) => {
    return http.put(`/alert/${id}`, data)
  },

  /**
   * 删除预警
   */
  delete: (id) => {
    return http.delete(`/alert/${id}`)
  },

  /**
   * 处理预警 - 适配后端 handle 接口
   */
  process: (id, data) => {
    return http.put(`/alert/${id}/handle`, {
      handleResult: data.handleResult,
      handleBy: data.handleBy || 1 // 当前用户ID，应从store获取
    })
  },

  /**
   * 忽略预警 - 通过handle接口实现
   */
  ignore: (id, reason) => {
    return http.put(`/alert/${id}/handle`, {
      handleResult: 'IGNORED: ' + reason,
      handleBy: 1
    })
  },

  /**
   * 获取未读预警数量 - 适配后端 count/unread
   */
  getUnreadCount: () => {
    return http.get('/alert/count/unread')
  },

  /**
   * 标记预警为已读
   */
  markAsRead: (id) => {
    return http.put(`/alert/${id}/read`)
  },

  /**
   * 批量标记已读 - 循环调用单条接口
   */
  batchMarkAsRead: (ids) => {
    // 后端没有批量接口，循环调用
    const promises = ids.map(id => http.put(`/alert/${id}/read`))
    return Promise.all(promises).then(() => ({ success: true }))
  },

  /**
   * 获取当前活跃预警 - 适配后端 pending
   */
  getActiveWarnings: () => {
    return http.get('/alert/pending')
  },

  /**
   * 发送通知 - 适配后端 notify 接口
   */
  sendNotification: (id, notifyType) => {
    return http.post(`/alert/${id}/notify`, null, {
      params: { notifyType }
    })
  },

  // ========== 以下接口后端暂无，返回模拟数据 ==========

  /**
   * 获取预警设置 - 模拟数据
   */
  getSettings: () => {
    return Promise.resolve({
      data: {
        smsEnabled: true,
        emailEnabled: false,
        appEnabled: true,
        phone: '',
        email: ''
      }
    })
  },

  /**
   * 更新预警设置 - 模拟数据
   */
  updateSettings: (data) => {
    console.log('更新预警设置（模拟）:', data)
    return Promise.resolve({ data, success: true })
  },

  /**
   * 获取预警历史分析 - 模拟数据
   */
  getHistoryAnalysis: (params = {}) => {
    return Promise.resolve({
      data: {
        totalCount: 0,
        byType: [],
        byLevel: []
      }
    })
  },

  /**
   * 获取预警趋势 - 模拟数据
   */
  getTrend: (params = {}) => {
    return Promise.resolve({
      data: []
    })
  },

  /**
   * 测试通知 - 模拟数据
   */
  testNotification: (type) => {
    return Promise.resolve({
      data: `测试${type}通知发送成功`
    })
  }
}

export default warningApi