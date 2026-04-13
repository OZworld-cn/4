/**
 * 农事记录相关API接口
 * 功能：施肥、除草、除虫等农事活动记录、图片上传、效果评估
 */
import { http } from '@/utils/request'

/**
 * 农事记录API对象
 */
export const farmingApi = {
  /**
   * 获取农事记录列表
   * @param {Object} params - 查询参数
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页条数
   * @param {string} params.keyword - 搜索关键词
   * @param {string} params.type - 农事类型（FERTILIZE施肥/WEED除草/PEST除虫/IRRIGATE灌溉/PRUNE修剪/OTHER其他）
   * @param {number} params.fieldId - 地块ID
   * @param {string} params.startDate - 开始日期
   * @param {string} params.endDate - 结束日期
   * @returns {Promise} 返回分页数据
   */
  getList: (params = {}) => {
    return http.get('/farming/list', params)
  },

  /**
   * 获取农事记录详情
   * @param {number} id - 记录ID
   * @returns {Promise} 返回记录详细信息
   */
  getDetail: (id) => {
    return http.get(`/farming/${id}`)
  },

  /**
   * 新增农事记录
   * @param {Object} data - 农事数据
   * @param {number} data.fieldId - 地块ID
   * @param {string} data.type - 农事类型
   * @param {string} data.workDate - 作业日期
   * @param {string} data.content - 作业内容描述
   * @param {Array<number>} data.materialIds - 使用的农资ID列表
   * @param {number} data.laborHours - 用工时长（小时）
   * @param {number} data.laborCost - 人工成本
   * @param {string} data.weather - 天气情况
   * @param {string} data.notes - 备注
   * @returns {Promise} 返回新增的记录
   */
  create: (data) => {
    return http.post('/farming', data)
  },

  /**
   * 更新农事记录
   * @param {number} id - 记录ID
   * @param {Object} data - 更新的数据
   * @returns {Promise} 返回更新后的记录
   */
  update: (id, data) => {
    return http.put(`/farming/${id}`, data)
  },

  /**
   * 删除农事记录
   * @param {number} id - 记录ID
   * @returns {Promise} 返回删除结果
   */
  delete: (id) => {
    return http.delete(`/farming/${id}`)
  },

  /**
   * 批量删除农事记录
   * @param {number[]} ids - 记录ID数组
   * @returns {Promise} 返回批量删除结果
   */
  batchDelete: (ids) => {
    return http.post('/farming/batch-delete', { ids })
  },

  /**
   * 上传农事图片
   * @param {number} farmingId - 农事记录ID
   * @param {FormData} formData - 包含图片和描述的表单
   * @param {Function} onProgress - 进度回调
   * @returns {Promise} 返回图片URL
   */
  uploadImage: (farmingId, formData, onProgress) => {
    return http.upload(`/farming/${farmingId}/image`, formData, onProgress)
  },

  /**
   * 获取农事图片列表
   * @param {number} farmingId - 农事记录ID
   * @returns {Promise} 返回图片列表
   */
  getImages: (farmingId) => {
    return http.get(`/farming/${farmingId}/images`)
  },

  /**
   * 删除农事图片
   * @param {number} imageId - 图片ID
   * @returns {Promise} 返回删除结果
   */
  deleteImage: (imageId) => {
    return http.delete(`/farming/image/${imageId}`)
  },

  /**
   * 添加效果评估
   * @param {number} id - 农事记录ID
   * @param {Object} data - 评估数据
   * @param {number} data.effectScore - 效果评分（1-5）
   * @param {string} data.effectDesc - 效果描述
   * @param {string} data.evaluateDate - 评估日期
   * @returns {Promise} 返回评估结果
   */
  addEvaluation: (id, data) => {
    return http.post(`/farming/${id}/evaluation`, data)
  },

  /**
   * 获取效果评估
   * @param {number} id - 农事记录ID
   * @returns {Promise} 返回评估信息
   */
  getEvaluation: (id) => {
    return http.get(`/farming/${id}/evaluation`)
  },

  /**
   * 获取农事统计
   * @param {Object} params - 统计参数
   * @param {string} params.year - 年份
   * @param {number} params.fieldId - 地块ID
   * @returns {Promise} 返回统计数据
   */
  getStatistics: (params = {}) => {
    return http.get('/farming/statistics', params)
  },

  /**
   * 获取农事日历数据
   * @param {Object} params - 查询参数
   * @param {string} params.yearMonth - 年月（格式：2024-01）
   * @param {number} params.fieldId - 地块ID（可选）
   * @returns {Promise} 返回日历数据
   */
  getCalendar: (params = {}) => {
    return http.get('/farming/calendar', params)
  },

  /**
   * 导出农事记录
   * @param {Object} params - 导出条件
   * @returns {Promise} 返回Excel文件下载
   */
  export: (params = {}) => {
    return http.download('/farming/export', params, '农事记录.xlsx')
  }
}

export default farmingApi
