/**
 * 种子管理相关API接口
 * 功能：种子CRUD、库存管理、二维码追溯
 */
import { http } from '@/utils/request'

/**
 * 种子管理API对象
 */
export const seedApi = {
  /**
   * 获取种子列表（分页）
   * @param {Object} params - 查询参数
   * @param {number} params.page - 页码，默认1
   * @param {number} params.size - 每页条数，默认10
   * @param {string} params.keyword - 搜索关键词（品种名称/编号）
   * @param {string} params.category - 种子类别
   * @param {string} params.status - 状态
   * @returns {Promise} 返回分页数据
   */
  getList: (params = {}) => {
    return http.get('/seed/list', params)
  },

  /**
   * 获取种子详情
   * @param {number} id - 种子ID
   * @returns {Promise} 返回种子详细信息
   */
  getDetail: (id) => {
    return http.get(`/seed/${id}`)
  },

  /**
   * 新增种子
   * @param {Object} data - 种子数据
   * @param {string} data.variety - 品种名称
   * @param {string} data.category - 类别（粮食/蔬菜/水果等）
   * @param {string} data.specification - 规格
   * @param {number} data.stock - 库存数量
   * @param {string} data.unit - 单位
   * @param {string} data.supplier - 供应商
   * @param {string} data.purchaseDate - 购买日期
   * @param {number} data.price - 单价
   * @param {string} data.quality - 质量等级
   * @param {string} data.notes - 备注
   * @returns {Promise} 返回新增的种子对象
   */
  create: (data) => {
    return http.post('/seed', data)
  },

  /**
   * 更新种子信息
   * @param {number} id - 种子ID
   * @param {Object} data - 更新的数据
   * @returns {Promise} 返回更新后的种子对象
   */
  update: (id, data) => {
    return http.put(`/seed/${id}`, data)
  },

  /**
   * 删除种子
   * @param {number} id - 种子ID
   * @returns {Promise} 返回删除结果
   */
  delete: (id) => {
    return http.delete(`/seed/${id}`)
  },

  /**
   * 批量删除种子
   * @param {number[]} ids - 种子ID数组
   * @returns {Promise} 返回批量删除结果
   */
  batchDelete: (ids) => {
    return http.post('/seed/batch-delete', { ids })
  },

  /**
   * 更新库存
   * @param {number} id - 种子ID
   * @param {Object} data - 库存数据
   * @param {number} data.quantity - 变动数量（正数为入库，负数为出库）
   * @param {string} data.type - 变动类型（PURCHASE/USE/ADJUST）
   * @param {string} data.reason - 变动原因
   * @returns {Promise} 返回更新结果
   */
  updateStock: (id, data) => {
    return http.put(`/seed/${id}/stock`, data)
  },

  /**
   * 获取库存预警列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 返回库存不足的种子列表
   */
  getStockWarning: (params = {}) => {
    return http.get('/seed/stock-warning', params)
  },

  /**
   * 生成种子二维码
   * @param {number} id - 种子ID
   * @returns {Promise} 返回二维码图片URL或Base64
   */
  generateQRCode: (id) => {
    return http.get(`/seed/${id}/qrcode`)
  },

  /**
   * 批量生成二维码
   * @param {number[]} ids - 种子ID数组
   * @returns {Promise} 返回二维码批量下载链接
   */
  batchGenerateQRCode: (ids) => {
    return http.post('/seed/batch-qrcode', { ids })
  },

  /**
   * 扫码追溯种子信息
   * @param {string} code - 二维码内容
   * @returns {Promise} 返回种子追溯信息
   */
  traceByCode: (code) => {
    return http.get('/seed/trace', { code })
  },

  /**
   * 获取种子使用记录
   * @param {number} id - 种子ID
   * @param {Object} params - 分页参数
   * @returns {Promise} 返回使用记录列表
   */
  getUsageRecords: (id, params = {}) => {
    return http.get(`/seed/${id}/records`, params)
  },

  /**
   * 导出种子数据
   * @param {Object} params - 导出条件
   * @returns {Promise} 返回Excel文件下载
   */
  export: (params = {}) => {
    return http.download('/seed/export', params, '种子清单.xlsx')
  },

  /**
   * 导入种子数据
   * @param {FormData} formData - 包含Excel文件的表单
   * @returns {Promise} 返回导入结果统计
   */
  import: (formData) => {
    return http.upload('/seed/import', formData)
  },

  /**
   * 获取种子统计信息
   * @returns {Promise} 返回库存统计、类别分布等数据
   */
  getStatistics: () => {
    return http.get('/seed/statistics')
  }
}

export default seedApi
