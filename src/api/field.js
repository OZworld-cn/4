/**
 * 田地管理相关API接口
 * 功能：地块CRUD、高德地图圈地、种植记录管理
 */
import { http } from '@/utils/request'

/**
 * 田地管理API对象
 */
export const fieldApi = {
  /**
   * 获取田地列表
   * @param {Object} params - 查询参数
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页条数
   * @param {string} params.keyword - 搜索关键词
   * @param {string} params.status - 地块状态
   * @returns {Promise} 返回分页数据
   */
  getList: (params = {}) => {
    return http.get('/field/list', params)
  },

  /**
   * 获取田地详情
   * @param {number} id - 田地ID
   * @returns {Promise} 返回田地详细信息（包含边界坐标）
   */
  getDetail: (id) => {
    return http.get(`/field/${id}`)
  },

  /**
   * 新增田地
   * @param {Object} data - 田地数据
   * @param {string} data.name - 地块名称
   * @param {number} data.area - 面积（亩）
   * @param {string} data.location - 位置描述
   * @param {number} data.longitude - 中心经度
   * @param {number} data.latitude - 中心纬度
   * @param {Array} data.boundary - 边界坐标点数组 [{lng, lat}, ...]
   * @param {string} data.soilType - 土壤类型
   * @param {string} data.notes - 备注
   * @returns {Promise} 返回新增的田地对象
   */
  create: (data) => {
    return http.post('/field', data)
  },

  /**
   * 更新田地信息
   * @param {number} id - 田地ID
   * @param {Object} data - 更新的数据
   * @returns {Promise} 返回更新后的田地对象
   */
  update: (id, data) => {
    return http.put(`/field/${id}`, data)
  },

  /**
   * 删除田地
   * @param {number} id - 田地ID
   * @returns {Promise} 返回删除结果
   */
  delete: (id) => {
    return http.delete(`/field/${id}`)
  },

  /**
   * 获取田地种植记录
   * @param {number} fieldId - 田地ID
   * @param {Object} params - 分页参数
   * @returns {Promise} 返回种植记录列表
   */
  getPlantingRecords: (fieldId, params = {}) => {
    return http.get(`/field/${fieldId}/plantings`, params)
  },

  /**
   * 添加种植记录
   * @param {number} fieldId - 田地ID
   * @param {Object} data - 种植数据
   * @param {number} data.seedId - 种子ID
   * @param {string} data.plantDate - 种植日期
   * @param {number} data.quantity - 种植数量
   * @param {string} data.expectedHarvestDate - 预计收获日期
   * @param {string} data.notes - 备注
   * @returns {Promise} 返回种植记录
   */
  addPlanting: (fieldId, data) => {
    return http.post(`/field/${fieldId}/planting`, data)
  },

  /**
   * 更新种植记录
   * @param {number} plantingId - 种植记录ID
   * @param {Object} data - 更新的数据
   * @returns {Promise} 返回更新后的记录
   */
  updatePlanting: (plantingId, data) => {
    return http.put(`/field/planting/${plantingId}`, data)
  },

  /**
   * 删除种植记录
   * @param {number} plantingId - 种植记录ID
   * @returns {Promise} 返回删除结果
   */
  deletePlanting: (plantingId) => {
    return http.delete(`/field/planting/${plantingId}`)
  },

  /**
   * 完成收获
   * @param {number} plantingId - 种植记录ID
   * @param {Object} data - 收获数据
   * @param {string} data.harvestDate - 收获日期
   * @param {number} data.yield - 产量
   * @param {string} data.quality - 质量评级
   * @returns {Promise} 返回更新后的记录
   */
  completeHarvest: (plantingId, data) => {
    return http.put(`/field/planting/${plantingId}/harvest`, data)
  },

  /**
   * 获取田地统计信息
   * @returns {Promise} 返回面积统计、种植分布等
   */
  getStatistics: () => {
    return http.get('/field/statistics')
  },

  /**
   * 获取所有田地用于地图展示
   * @returns {Promise} 返回简化版田地列表（含坐标）
   */
  getMapData: () => {
    return http.get('/field/map-data')
  }
}

export default fieldApi
