# API 接口对照表

本文档列出了前端项目中所有 API 接口与后端接口的对应关系。

## 基础信息

- **基础URL**: `/api`
- **认证方式**: JWT Token (Bearer)
- **响应格式**: JSON

## 接口列表

### 1. 认证模块 (auth.js)

| 前端方法 | 请求方式 | 后端接口 | 功能说明 |
|---------|---------|---------|---------|
| `authApi.login()` | POST | `/auth/login` | 用户登录 |
| `authApi.register()` | POST | `/auth/register` | 用户注册 |
| `authApi.logout()` | POST | `/auth/logout` | 用户登出 |
| `authApi.refreshToken()` | POST | `/auth/refresh` | 刷新Token |
| `authApi.getUserInfo()` | GET | `/auth/info` | 获取用户信息 |
| `authApi.changePassword()` | PUT | `/auth/password` | 修改密码 |
| `authApi.uploadAvatar()` | POST | `/auth/avatar` | 上传头像 |

**登录请求参数**:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**登录响应数据**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "userInfo": {
      "id": 1,
      "username": "admin",
      "realName": "管理员",
      "role": "ADMIN",
      "avatar": "..."
    }
  }
}
```

---

### 2. 种子管理模块 (seed.js)

| 前端方法 | 请求方式 | 后端接口 | 功能说明 |
|---------|---------|---------|---------|
| `seedApi.getList()` | GET | `/seed/list` | 获取种子列表 |
| `seedApi.getDetail(id)` | GET | `/seed/{id}` | 获取种子详情 |
| `seedApi.create(data)` | POST | `/seed` | 新增种子 |
| `seedApi.update(id, data)` | PUT | `/seed/{id}` | 更新种子 |
| `seedApi.delete(id)` | DELETE | `/seed/{id}` | 删除种子 |
| `seedApi.batchDelete(ids)` | POST | `/seed/batch-delete` | 批量删除 |
| `seedApi.updateStock(id, data)` | PUT | `/seed/{id}/stock` | 更新库存 |
| `seedApi.getStockWarning()` | GET | `/seed/stock-warning` | 库存预警列表 |
| `seedApi.generateQRCode(id)` | GET | `/seed/{id}/qrcode` | 生成二维码 |
| `seedApi.batchGenerateQRCode(ids)` | POST | `/seed/batch-qrcode` | 批量生成二维码 |
| `seedApi.traceByCode(code)` | GET | `/seed/trace` | 扫码追溯 |
| `seedApi.getUsageRecords(id)` | GET | `/seed/{id}/records` | 使用记录 |
| `seedApi.export()` | GET | `/seed/export` | 导出Excel |
| `seedApi.import(formData)` | POST | `/seed/import` | 导入Excel |
| `seedApi.getStatistics()` | GET | `/seed/statistics` | 统计数据 |

**种子列表查询参数**:
```json
{
  "page": 1,
  "size": 10,
  "keyword": "玉米",
  "category": "GRAIN"
}
```

**种子创建请求体**:
```json
{
  "variety": "甜玉米",
  "category": "GRAIN",
  "specification": "500g/袋",
  "stock": 100,
  "unit": "袋",
  "warningThreshold": 10,
  "supplier": "某某种子公司",
  "purchaseDate": "2024-01-15",
  "price": 25.00,
  "quality": "A",
  "notes": "优质种子"
}
```

---

### 3. 田地管理模块 (field.js)

| 前端方法 | 请求方式 | 后端接口 | 功能说明 |
|---------|---------|---------|---------|
| `fieldApi.getList()` | GET | `/field/list` | 获取田地列表 |
| `fieldApi.getDetail(id)` | GET | `/field/{id}` | 获取田地详情 |
| `fieldApi.create(data)` | POST | `/field` | 新增田地 |
| `fieldApi.update(id, data)` | PUT | `/field/{id}` | 更新田地 |
| `fieldApi.delete(id)` | DELETE | `/field/{id}` | 删除田地 |
| `fieldApi.getPlantingRecords(fieldId)` | GET | `/field/{fieldId}/plantings` | 种植记录 |
| `fieldApi.addPlanting(fieldId, data)` | POST | `/field/{fieldId}/planting` | 添加种植 |
| `fieldApi.updatePlanting(plantingId, data)` | PUT | `/field/planting/{plantingId}` | 更新种植 |
| `fieldApi.deletePlanting(plantingId)` | DELETE | `/field/planting/{plantingId}` | 删除种植 |
| `fieldApi.completeHarvest(plantingId, data)` | PUT | `/field/planting/{plantingId}/harvest` | 完成收获 |
| `fieldApi.getStatistics()` | GET | `/field/statistics` | 统计数据 |
| `fieldApi.getMapData()` | GET | `/field/map-data` | 地图数据 |

**创建田地请求体**:
```json
{
  "name": "一号地块",
  "area": 5.5,
  "location": "村东头",
  "longitude": 116.397428,
  "latitude": 39.90923,
  "boundary": [
    {"lng": 116.397, "lat": 39.909},
    {"lng": 116.398, "lat": 39.909},
    {"lng": 116.398, "lat": 39.910},
    {"lng": 116.397, "lat": 39.910}
  ],
  "soilType": "LOAM",
  "notes": "土壤肥沃"
}
```

---

### 4. 育苗管理模块 (nursery.js)

| 前端方法 | 请求方式 | 后端接口 | 功能说明 |
|---------|---------|---------|---------|
| `nurseryApi.getList()` | GET | `/nursery/list` | 获取育苗列表 |
| `nurseryApi.getDetail(id)` | GET | `/nursery/{id}` | 获取育苗详情 |
| `nurseryApi.create(data)` | POST | `/nursery` | 创建育苗批次 |
| `nurseryApi.update(id, data)` | PUT | `/nursery/{id}` | 更新育苗 |
| `nurseryApi.delete(id)` | DELETE | `/nursery/{id}` | 删除育苗 |
| `nurseryApi.complete(id, data)` | PUT | `/nursery/{id}/complete` | 完成育苗 |
| `nurseryApi.getEnvironmentData(nurseryId)` | GET | `/nursery/{nurseryId}/environment` | 环境数据 |
| `nurseryApi.getRealtimeData(nurseryId)` | GET | `/nursery/{nurseryId}/realtime` | 实时数据 |
| `nurseryApi.addEnvironmentRecord(nurseryId, data)` | POST | `/nursery/{nurseryId}/environment` | 添加环境记录 |
| `nurseryApi.uploadImage(nurseryId, formData)` | POST | `/nursery/{nurseryId}/image` | 上传图片 |
| `nurseryApi.getImages(nurseryId)` | GET | `/nursery/{nurseryId}/images` | 图片列表 |
| `nurseryApi.deleteImage(imageId)` | DELETE | `/nursery/image/{imageId}` | 删除图片 |
| `nurseryApi.getGrowthRecords(nurseryId)` | GET | `/nursery/{nurseryId}/growth-records` | 生长记录 |
| `nurseryApi.addGrowthRecord(nurseryId, data)` | POST | `/nursery/{nurseryId}/growth-record` | 添加生长记录 |
| `nurseryApi.getMqttConfig()` | GET | `/nursery/mqtt-config` | MQTT配置 |
| `nurseryApi.getStatistics()` | GET | `/nursery/statistics` | 统计数据 |

---

### 5. 农资管理模块 (material.js)

| 前端方法 | 请求方式 | 后端接口 | 功能说明 |
|---------|---------|---------|---------|
| `materialApi.getList()` | GET | `/material/list` | 获取农资列表 |
| `materialApi.getDetail(id)` | GET | `/material/{id}` | 获取农资详情 |
| `materialApi.create(data)` | POST | `/material` | 新增农资 |
| `materialApi.update(id, data)` | PUT | `/material/{id}` | 更新农资 |
| `materialApi.delete(id)` | DELETE | `/material/{id}` | 删除农资 |
| `materialApi.batchDelete(ids)` | POST | `/material/batch-delete` | 批量删除 |
| `materialApi.updateStock(id, data)` | PUT | `/material/{id}/stock` | 更新库存 |
| `materialApi.getStockWarning()` | GET | `/material/stock-warning` | 库存预警 |
| `materialApi.getExpiryWarning(days)` | GET | `/material/expiry-warning` | 过期预警 |
| `materialApi.generateQRCode(id)` | GET | `/material/{id}/qrcode` | 生成二维码 |
| `materialApi.batchGenerateQRCode(ids)` | POST | `/material/batch-qrcode` | 批量生成二维码 |
| `materialApi.traceByCode(code)` | GET | `/material/trace` | 扫码追溯 |
| `materialApi.getUsageRecords(id)` | GET | `/material/{id}/records` | 使用记录 |
| `materialApi.addUsageRecord(id, data)` | POST | `/material/{id}/usage` | 添加使用记录 |
| `materialApi.getEffectComparison(materialId, fieldId)` | GET | `/material/effect-comparison` | 效果对比 |
| `materialApi.export()` | GET | `/material/export` | 导出Excel |
| `materialApi.import(formData)` | POST | `/material/import` | 导入Excel |
| `materialApi.getStatistics()` | GET | `/material/statistics` | 统计数据 |

---

### 6. 农事记录模块 (farming.js)

| 前端方法 | 请求方式 | 后端接口 | 功能说明 |
|---------|---------|---------|---------|
| `farmingApi.getList()` | GET | `/farming/list` | 获取农事列表 |
| `farmingApi.getDetail(id)` | GET | `/farming/{id}` | 获取农事详情 |
| `farmingApi.create(data)` | POST | `/farming` | 新增农事记录 |
| `farmingApi.update(id, data)` | PUT | `/farming/{id}` | 更新农事记录 |
| `farmingApi.delete(id)` | DELETE | `/farming/{id}` | 删除农事记录 |
| `farmingApi.batchDelete(ids)` | POST | `/farming/batch-delete` | 批量删除 |
| `farmingApi.uploadImage(farmingId, formData, onProgress)` | POST | `/farming/{farmingId}/image` | 上传图片 |
| `farmingApi.getImages(farmingId)` | GET | `/farming/{farmingId}/images` | 图片列表 |
| `farmingApi.deleteImage(imageId)` | DELETE | `/farming/image/{imageId}` | 删除图片 |
| `farmingApi.addEvaluation(id, data)` | POST | `/farming/{id}/evaluation` | 添加效果评估 |
| `farmingApi.getEvaluation(id)` | GET | `/farming/{id}/evaluation` | 获取效果评估 |
| `farmingApi.getStatistics(params)` | GET | `/farming/statistics` | 统计数据 |
| `farmingApi.getCalendar(params)` | GET | `/farming/calendar` | 日历数据 |
| `farmingApi.export()` | GET | `/farming/export` | 导出Excel |

---

### 7. 预警系统模块 (warning.js)

| 前端方法 | 请求方式 | 后端接口 | 功能说明 |
|---------|---------|---------|---------|
| `warningApi.getList()` | GET | `/warning/list` | 获取预警列表 |
| `warningApi.getDetail(id)` | GET | `/warning/{id}` | 获取预警详情 |
| `warningApi.create(data)` | POST | `/warning` | 创建预警 |
| `warningApi.update(id, data)` | PUT | `/warning/{id}` | 更新预警 |
| `warningApi.delete(id)` | DELETE | `/warning/{id}` | 删除预警 |
| `warningApi.process(id, data)` | PUT | `/warning/{id}/process` | 处理预警 |
| `warningApi.ignore(id, reason)` | PUT | `/warning/{id}/ignore` | 忽略预警 |
| `warningApi.getUnreadCount()` | GET | `/warning/unread-count` | 未读数量 |
| `warningApi.markAsRead(id)` | PUT | `/warning/{id}/read` | 标记已读 |
| `warningApi.batchMarkAsRead(ids)` | POST | `/warning/batch-read` | 批量标记已读 |
| `warningApi.getSettings()` | GET | `/warning/settings` | 获取设置 |
| `warningApi.updateSettings(data)` | PUT | `/warning/settings` | 更新设置 |
| `warningApi.getHistoryAnalysis(params)` | GET | `/warning/history-analysis` | 历史分析 |
| `warningApi.getTrend(params)` | GET | `/warning/trend` | 趋势数据 |
| `warningApi.getActiveWarnings()` | GET | `/warning/active` | 活跃预警 |
| `warningApi.testNotification(type)` | POST | `/warning/test-notification` | 测试通知 |

---

### 8. 用户管理模块 (user.js)

| 前端方法 | 请求方式 | 后端接口 | 功能说明 |
|---------|---------|---------|---------|
| `userApi.getList()` | GET | `/user/list` | 获取用户列表 |
| `userApi.getDetail(id)` | GET | `/user/{id}` | 获取用户详情 |
| `userApi.create(data)` | POST | `/user` | 新增用户 |
| `userApi.update(id, data)` | PUT | `/user/{id}` | 更新用户 |
| `userApi.delete(id)` | DELETE | `/user/{id}` | 删除用户 |
| `userApi.batchDelete(ids)` | POST | `/user/batch-delete` | 批量删除 |
| `userApi.resetPassword(id, newPassword)` | PUT | `/user/{id}/password` | 重置密码 |
| `userApi.updateStatus(id, status)` | PUT | `/user/{id}/status` | 更新状态 |
| `userApi.getCurrentUser()` | GET | `/user/current` | 获取当前用户 |
| `userApi.updateCurrentUser(data)` | PUT | `/user/current` | 更新当前用户 |
| `userApi.uploadAvatar(formData)` | POST | `/user/avatar` | 上传头像 |
| `userApi.getOperationLogs()` | GET | `/user/operation-logs` | 操作日志 |
| `userApi.export()` | GET | `/user/export` | 导出Excel |

---

### 9. 追溯系统模块 (trace.js)

| 前端方法 | 请求方式 | 后端接口 | 功能说明 |
|---------|---------|---------|---------|
| `traceApi.traceByCode(traceCode)` | GET | `/trace/info` | 追溯查询 |
| `traceApi.scanQuery(qrContent)` | GET | `/trace/scan` | 扫码查询 |
| `traceApi.getTimeline(traceCode)` | GET | `/trace/timeline` | 追溯时间线 |
| `traceApi.getStatistics()` | GET | `/trace/statistics` | 统计数据 |
| `traceApi.verifyCode(traceCode)` | GET | `/trace/verify` | 验证真伪 |
| `traceApi.generateTraceCode(data)` | POST | `/trace/generate` | 生成追溯码 |
| `traceApi.getPrintLabel(traceCode)` | GET | `/trace/print-label` | 打印标签 |

---

## 通用响应格式

### 成功响应

```json
{
  "code": 200,
  "message": "success",
  "data": { ... }
}
```

### 分页响应

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "records": [ ... ],
    "total": 100,
    "page": 1,
    "size": 10,
    "pages": 10
  }
}
```

### 错误响应

```json
{
  "code": 400,
  "message": "参数错误",
  "data": null
}
```

## 状态码说明

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未授权（Token无效或过期） |
| 403 | 禁止访问（权限不足） |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 注意事项

1. 所有请求（除登录注册外）都需要在 Header 中携带 Token:
   ```
   Authorization: Bearer {token}
   ```

2. 文件上传接口使用 `multipart/form-data` 格式

3. 导出接口返回文件流，前端需要处理文件下载

4. 高德地图相关接口需要在页面中配置安全密钥
