/**
 * 农资管理相关API接口
 * 功能：农药肥料库存管理、二维码追溯、使用效果对比
 */
import { http } from '@/utils/request'

/**
 * 农资管理API对象
 */
export const materialApi = {
  /**
   * 获取农资列表
   * @param {Object} params - 查询参数
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页条数
   * @param {string} params.keyword - 搜索关键词
   * @param {string} params.type - 类型（PESTICIDE/FERTILIZER/OTHER）
   * @param {string} params.category - 类别
   * @param {string} params.status - 状态
   * @returns {Promise} 返回分页数据
   */
  getList: (params = {}) => {
    return http.get('/material/list', params)
  },

  /**
   * 获取农资详情
   * @param {number} id - 农资ID
   * @returns {Promise} 返回农资详细信息
   */
  getDetail: (id) => {
    return http.get(`/material/${id}`)
  },

  /**
   * 新增农资
   * @param {Object} data - 农资数据
   * @param {string} data.name - 名称
   * @param {string} data.type - 类型（PESTICIDE农药/FERTILIZER肥料/OTHER其他）
   * @param {string} data.category - 类别（杀虫剂/除草剂/氮肥/磷肥等）
   * @param {string} data.brand - 品牌
   * @param {string} data.specification - 规格
   * @param {number} data.stock - 库存数量
   * @param {string} data.unit - 单位
   * @param {string} data.supplier - 供应商
   * @param {string} data.productionDate - 生产日期
   * @param {string} data.expiryDate - 有效期至
   * @param {number} data.price - 单价
   * @param {string} data.notes - 备注
   * @returns {Promise} 返回新增的农资对象
   */
  create: (data) => {
    return http.post('/material', data)
  },

  /**
   * 更新农资信息
   * @param {number} id - 农资ID
   * @param {Object} data - 更新的数据
   * @returns {Promise} 返回更新后的农资对象
   */
  update: (id, data) => {
    return http.put(`/material/${id}`, data)
  },

  /**
   * 删除农资
   * @param {number} id - 农资ID
   * @returns {Promise} 返回删除结果
   */
  delete: (id) => {
    return http.delete(`/material/${id}`)
  },

  /**
   * 批量删除农资
   * @param {number[]} ids - 农资ID数组
   * @returns {Promise} 返回批量删除结果
   */
  batchDelete: (ids) => {
    return http.post('/material/batch-delete', { ids })
  },

  /**
   * 更新库存
   * @param {number} id - 农资ID
   * @param {Object} data - 库存数据
   * @param {number} data.quantity - 变动数量
   * @param {string} data.type - 变动类型（PURCHASE采购/USE使用/DISCARD报废/ADJUST调整）
   * @param {string} data.reason - 变动原因
   * @returns {Promise} 返回更新结果
   */
  updateStock: (id, data) => {
    return http.put(`/material/${id}/stock`, data)
  },

  /**
   * 获取库存预警列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 返回库存不足或即将过期的农资列表
   */
  getStockWarning: (params = {}) => {
    return http.get('/material/stock-warning', params)
  },

  /**
   * 获取过期预警列表
   * @param {number} days - 提前预警天数，默认30天
   * @returns {Promise} 返回即将过期的农资列表
   */
  getExpiryWarning: (days = 30) => {
    return http.get('/material/expiry-warning', { days })
  },

  /**
   * 生成农资二维码
   * @param {number} id - 农资ID
   * @returns {Promise} 返回二维码图片URL或Base64
   */
  generateQRCode: (id) => {
    return http.get(`/material/${id}/qrcode`)
  },

  /**
   * 批量生成二维码
   * @param {number[]} ids - 农资ID数组
   * @returns {Promise} 返回二维码批量下载链接
   */
  batchGenerateQRCode: (ids) => {
    return http.post('/material/batch-qrcode', { ids })
  },

  /**
   * 扫码追溯农资信息
   * @param {string} code - 二维码内容
   * @returns {Promise} 返回农资追溯信息
   */
  traceByCode: (code) => {
    return http.get('/material/trace', { code })
  },

  /**
   * 获取使用记录
   * @param {number} id - 农资ID
   * @param {Object} params - 分页参数
   * @returns {Promise} 返回使用记录列表
   */
  getUsageRecords: (id, params = {}) => {
    return http.get(`/material/${id}/records`, params)
  },

  /**
   * 添加使用记录
   * @param {number} id - 农资ID
   * @param {Object} data - 使用数据
   * @param {number} data.fieldId - 使用地块ID
   * @param {number} data.quantity - 使用数量
   * @param {string} data.useDate - 使用日期
   * @param {string} data.method - 使用方法
   * @param {string} data.effect - 使用效果
   * @param {string} data.notes - 备注
   * @returns {Promise} 返回使用记录
   */
  addUsageRecord: (id, data) => {
    return http.post(`/material/${id}/usage`, data)
  },

  /**
   * 获取使用效果对比数据
   * @param {number} materialId - 农资ID
   * @param {number} fieldId - 地块ID（可选）
   * @returns {Promise} 返回效果对比数据
   */
  getEffectComparison: (materialId, fieldId = null) => {
    return http.get('/material/effect-comparison', { materialId, fieldId })
  },

  /**
   * 导出农资数据
   * @param {Object} params - 导出条件
   * @returns {Promise} 返回Excel文件下载
   */
  export: (params = {}) => {
    return http.download('/material/export', params, '农资清单.xlsx')
  },

  /**
   * 导入农资数据
   * @param {FormData} formData - 包含Excel文件的表单
   * @returns {Promise} 返回导入结果统计
   */
  import: (formData) => {
    return http.upload('/material/import', formData)
  },

  /**
   * 获取农资统计信息
   * @returns {Promise} 返回库存统计、类别分布等数据
   */
  getStatistics: () => {
    return http.get('/material/statistics')
  }
}

export default materialApi
