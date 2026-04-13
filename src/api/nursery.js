/**
 * 育苗管理相关API接口
 * 功能：育苗批次管理、温湿度监控、MQTT数据同步
 */
import { http } from '@/utils/request'

/**
 * 育苗管理API对象
 */
export const nurseryApi = {
  /**
   * 获取育苗批次列表
   * @param {Object} params - 查询参数
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页条数
   * @param {string} params.keyword - 搜索关键词
   * @param {string} params.status - 状态（GROWING/COMPLETED/FAILED）
   * @returns {Promise} 返回分页数据
   */
  getList: (params = {}) => {
    return http.get('/nursery/list', params)
  },

  /**
   * 获取育苗批次详情
   * @param {number} id - 批次ID
   * @returns {Promise} 返回批次详细信息
   */
  getDetail: (id) => {
    return http.get(`/nursery/${id}`)
  },

  /**
   * 创建育苗批次
   * @param {Object} data - 育苗数据
   * @param {number} data.seedId - 种子ID
   * @param {string} data.batchNo - 批次号（可选，系统自动生成）
   * @param {string} data.startDate - 开始日期
   * @param {number} data.quantity - 育苗数量
   * @param {string} data.location - 育苗地点
   * @param {string} data.method - 育苗方式（SEEDLING_TRAY/DIRECT_SEEDING）
   * @param {string} data.notes - 备注
   * @returns {Promise} 返回创建的批次信息
   */
  create: (data) => {
    return http.post('/nursery', data)
  },

  /**
   * 更新育苗批次
   * @param {number} id - 批次ID
   * @param {Object} data - 更新的数据
   * @returns {Promise} 返回更新后的批次
   */
  update: (id, data) => {
    return http.put(`/nursery/${id}`, data)
  },

  /**
   * 删除育苗批次
   * @param {number} id - 批次ID
   * @returns {Promise} 返回删除结果
   */
  delete: (id) => {
    return http.delete(`/nursery/${id}`)
  },

  /**
   * 完成育苗
   * @param {number} id - 批次ID
   * @param {Object} data - 完成数据
   * @param {string} data.endDate - 结束日期
   * @param {number} data.survivalRate - 成活率
   * @param {number} data.survivedQuantity - 成活数量
   * @param {string} data.notes - 备注
   * @returns {Promise} 返回更新后的批次
   */
  complete: (id, data) => {
    return http.put(`/nursery/${id}/complete`, data)
  },

  /**
   * 获取环境监控数据
   * @param {number} nurseryId - 育苗批次ID
   * @param {Object} params - 查询参数
   * @param {string} params.startTime - 开始时间
   * @param {string} params.endTime - 结束时间
   * @returns {Promise} 返回温湿度等环境数据列表
   */
  getEnvironmentData: (nurseryId, params = {}) => {
    return http.get(`/nursery/${nurseryId}/environment`, params)
  },

  /**
   * 获取实时监控数据（最新一条）
   * @param {number} nurseryId - 育苗批次ID
   * @returns {Promise} 返回最新环境数据
   */
  getRealtimeData: (nurseryId) => {
    return http.get(`/nursery/${nurseryId}/realtime`)
  },

  /**
   * 添加环境记录（手动录入）
   * @param {number} nurseryId - 育苗批次ID
   * @param {Object} data - 环境数据
   * @param {number} data.temperature - 温度
   * @param {number} data.humidity - 湿度
   * @param {number} data.lightIntensity - 光照强度（可选）
   * @param {number} data.soilMoisture - 土壤湿度（可选）
   * @param {string} data.recordTime - 记录时间
   * @returns {Promise} 返回添加的记录
   */
  addEnvironmentRecord: (nurseryId, data) => {
    return http.post(`/nursery/${nurseryId}/environment`, data)
  },

  /**
   * 上传育苗图片
   * @param {number} nurseryId - 育苗批次ID
   * @param {FormData} formData - 包含图片和描述的表单
   * @returns {Promise} 返回图片URL
   */
  uploadImage: (nurseryId, formData) => {
    return http.upload(`/nursery/${nurseryId}/image`, formData)
  },

  /**
   * 获取育苗图片列表
   * @param {number} nurseryId - 育苗批次ID
   * @returns {Promise} 返回图片列表
   */
  getImages: (nurseryId) => {
    return http.get(`/nursery/${nurseryId}/images`)
  },

  /**
   * 删除育苗图片
   * @param {number} imageId - 图片ID
   * @returns {Promise} 返回删除结果
   */
  deleteImage: (imageId) => {
    return http.delete(`/nursery/image/${imageId}`)
  },

  /**
   * 获取生长记录
   * @param {number} nurseryId - 育苗批次ID
   * @returns {Promise} 返回生长记录列表
   */
  getGrowthRecords: (nurseryId) => {
    return http.get(`/nursery/${nurseryId}/growth-records`)
  },

  /**
   * 添加生长记录
   * @param {number} nurseryId - 育苗批次ID
   * @param {Object} data - 记录数据
   * @param {string} data.recordDate - 记录日期
   * @param {string} data.stage - 生长阶段
   * @param {number} data.height - 株高（cm）
   * @param {number} data.leafCount - 叶片数
   * @param {string} data.description - 描述
   * @returns {Promise} 返回添加的记录
   */
  addGrowthRecord: (nurseryId, data) => {
    return http.post(`/nursery/${nurseryId}/growth-record`, data)
  },

  /**
   * 获取MQTT连接配置（用于前端建立WebSocket连接）
   * @returns {Promise} 返回MQTT服务器配置
   */
  getMqttConfig: () => {
    return http.get('/nursery/mqtt-config')
  },

  /**
   * 获取统计信息
   * @returns {Promise} 返回育苗统计
   */
  getStatistics: () => {
    return http.get('/nursery/statistics')
  }
}

export default nurseryApi
