/**
 * 二维码追溯相关API接口
 * 功能：农产品全流程追溯查询
 */
import { http } from '@/utils/request'

/**
 * 追溯系统API对象
 */
export const traceApi = {
  /**
   * 根据追溯码查询完整信息
   * @param {string} traceCode - 追溯码
   * @returns {Promise} 返回完整的追溯信息
   */
  traceByCode: (traceCode) => {
    return http.get('/trace/info', { traceCode })
  },

  /**
   * 扫码查询（支持二维码内容解析）
   * @param {string} qrContent - 二维码扫描内容
   * @returns {Promise} 返回解析后的追溯信息
   */
  scanQuery: (qrContent) => {
    return http.get('/trace/scan', { content: qrContent })
  },

  /**
   * 获取追溯时间线
   * @param {string} traceCode - 追溯码
   * @returns {Promise} 返回按时间排序的追溯节点
   */
  getTimeline: (traceCode) => {
    return http.get('/trace/timeline', { traceCode })
  },

  /**
   * 获取追溯统计
   * @param {Object} params - 查询参数
   * @param {string} params.startDate - 开始日期
   * @param {string} params.endDate - 结束日期
   * @returns {Promise} 返回追溯查询统计数据
   */
  getStatistics: (params = {}) => {
    return http.get('/trace/statistics', params)
  },

  /**
   * 验证追溯码真伪
   * @param {string} traceCode - 追溯码
   * @returns {Promise} 返回验证结果
   */
  verifyCode: (traceCode) => {
    return http.get('/trace/verify', { traceCode })
  },

  /**
   * 生成产品追溯码
   * @param {Object} data - 产品信息
   * @param {number} data.plantingId - 种植记录ID
   * @param {string} data.productName - 产品名称
   * @param {string} data.batchNo - 批次号
   * @param {number} data.quantity - 数量
   * @returns {Promise} 返回生成的追溯码
   */
  generateTraceCode: (data) => {
    return http.post('/trace/generate', data)
  },

  /**
   * 打印追溯标签
   * @param {string} traceCode - 追溯码
   * @returns {Promise} 返回打印用的标签数据
   */
  getPrintLabel: (traceCode) => {
    return http.get('/trace/print-label', { traceCode })
  }
}

export default traceApi
