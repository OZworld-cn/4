/**
 * API接口统一导出文件
 * 集中管理所有API模块，方便统一引用
 */

// 认证相关API
export { authApi } from './auth'

// 种子管理API
export { seedApi } from './seed'

// 田地管理API
export { fieldApi } from './field'

// 育苗管理API
export { nurseryApi } from './nursery'

// 农资管理API
export { materialApi } from './material'

// 农事记录API
export { farmingApi } from './farming'

// 预警系统API
export { warningApi } from './warning'

// 用户管理API
export { userApi } from './user'

// 追溯系统API
export { traceApi } from './trace'

// 默认导出所有API
import { authApi } from './auth'
import { seedApi } from './seed'
import { fieldApi } from './field'
import { nurseryApi } from './nursery'
import { materialApi } from './material'
import { farmingApi } from './farming'
import { warningApi } from './warning'
import { userApi } from './user'
import { traceApi } from './trace'

export default {
  auth: authApi,
  seed: seedApi,
  field: fieldApi,
  nursery: nurseryApi,
  material: materialApi,
  farming: farmingApi,
  warning: warningApi,
  user: userApi,
  trace: traceApi
}
