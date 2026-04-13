<template>
  <div class="field-map-page">
    <div class="card">
      <div class="card-header">
        <h3>高德地图圈地</h3>
        <div class="header-actions">
          <el-button type="primary" @click="startDraw" v-if="!isDrawing">
            <el-icon><EditPen /></el-icon>开始圈地
          </el-button>
          <template v-else>
            <el-button type="success" @click="finishDraw">
              <el-icon><Check /></el-icon>完成绘制
            </el-button>
            <el-button @click="cancelDraw">
              <el-icon><Close /></el-icon>取消
            </el-button>
          </template>
          <el-button @click="clearAll">
            <el-icon><Delete /></el-icon>清除所有
          </el-button>
        </div>
      </div>

      <div class="map-toolbar">
        <el-alert
          v-if="isDrawing"
          title="请在地图上点击绘制地块边界，双击或点击完成按钮结束绘制"
          type="info"
          :closable="false"
          show-icon
        />
      </div>

      <div ref="mapContainer" class="map-container">
        <div v-if="loading" class="map-loading">
          <el-icon class="loading-icon"><Loading /></el-icon>
          <span>地图加载中...</span>
        </div>
      </div>
    </div>

    <!-- 地块信息对话框 -->
    <el-dialog
      title="保存地块信息"
      v-model="fieldDialogVisible"
      width="500px"
    >
      <el-form :model="fieldForm" :rules="fieldRules" ref="fieldFormRef" label-width="100px">
        <el-form-item label="地块名称" prop="name">
          <el-input v-model="fieldForm.name" placeholder="请输入地块名称" />
        </el-form-item>
        <el-form-item label="面积(亩)">
          <el-input-number v-model="fieldForm.area" :precision="2" :min="0.01" style="width: 100%" />
        </el-form-item>
        <el-form-item label="位置描述" prop="location">
          <el-input v-model="fieldForm.location" placeholder="请输入位置描述" />
        </el-form-item>
        <el-form-item label="土壤类型">
          <el-select v-model="fieldForm.soilType" placeholder="请选择土壤类型" style="width: 100%">
            <el-option label="壤土" value="LOAM" />
            <el-option label="黏土" value="CLAY" />
            <el-option label="砂土" value="SAND" />
            <el-option label="壤砂土" value="LOAMY_SAND" />
            <el-option label="其他" value="OTHER" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="fieldForm.notes" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="fieldDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="saveField">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
/**
 * FieldMap.vue - 高德地图圈地页面
 * 功能：
 * 1. 高德地图展示
 * 2. 多边形绘制（圈地）
 * 3. 计算面积
 * 4. 保存地块信息
 */
import { ref, onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import AMapLoader from '@amap/amap-jsapi-loader'
import { fieldApi } from '@/api/field'

const mapContainer = ref(null)
let map = null
let mouseTool = null
let currentPolygon = null
const loading = ref(true)
const isDrawing = ref(false)
const fieldDialogVisible = ref(false)
const saving = ref(false)

const fieldForm = ref({
  name: '',
  area: 0,
  location: '',
  soilType: '',
  notes: '',
  boundary: [],
  longitude: 0,
  latitude: 0
})

const fieldRules = {
  name: [{ required: true, message: '请输入地块名称', trigger: 'blur' }],
  location: [{ required: true, message: '请输入位置描述', trigger: 'blur' }]
}

const fieldFormRef = ref(null)

// 高德地图配置
const AMAP_KEY = import.meta.env.VITE_AMAP_KEY || 'YOUR_AMAP_KEY'
const AMAP_SECURITY_CODE = import.meta.env.VITE_AMAP_SECURITY_CODE || ''

// 初始化地图
const initMap = async () => {
  try {
    if (AMAP_SECURITY_CODE) {
      window._AMapSecurityConfig = { securityJsCode: AMAP_SECURITY_CODE }
    }

    const AMap = await AMapLoader.load({
      key: AMAP_KEY,
      version: '2.0',
      plugins: ['AMap.MouseTool', 'AMap.Polygon', 'AMap.Scale', 'AMap.ToolBar']
    })

    map = new AMap.Map(mapContainer.value, {
      zoom: 14,
      center: [116.397428, 39.90923]
    })

    map.addControl(new AMap.Scale())
    map.addControl(new AMap.ToolBar())

    // 初始化绘制工具
    mouseTool = new AMap.MouseTool(map)
    mouseTool.on('draw', onDrawComplete)

    // 加载已有地块
    await loadExistingFields(AMap)

    loading.value = false
  } catch (error) {
    console.error('地图初始化失败:', error)
    ElMessage.error('地图加载失败，请检查配置')
    loading.value = false
  }
}

// 加载已有地块
const loadExistingFields = async (AMap) => {
  try {
    const fields = await fieldApi.getMapData()
    fields.forEach(field => {
      if (field.boundary && field.boundary.length > 0) {
        const polygon = new AMap.Polygon({
          path: field.boundary.map(p => [p.lng, p.lat]),
          strokeColor: '#67C23A',
          strokeWeight: 2,
          fillColor: '#67C23A',
          fillOpacity: 0.3,
          extData: field
        })

        polygon.on('click', () => showFieldInfo(field))
        map.add(polygon)
      }
    })
  } catch (error) {
    console.error('加载地块失败:', error)
  }
}

// 开始绘制
const startDraw = () => {
  isDrawing.value = true
  mouseTool.polygon({
    strokeColor: '#409EFF',
    strokeWeight: 2,
    fillColor: '#409EFF',
    fillOpacity: 0.3
  })
}

// 绘制完成回调
const onDrawComplete = (e) => {
  currentPolygon = e.obj

  // 计算面积（平方米）
  const area = Math.round(e.obj.getArea())
  // 转换为亩（1亩 ≈ 666.67平方米）
  const areaMu = (area / 666.67).toFixed(2)

  // 获取中心点
  const bounds = e.obj.getBounds()
  const center = bounds.getCenter()

  // 获取边界点
  const path = e.obj.getPath()
  const boundary = path.map(p => ({ lng: p.lng, lat: p.lat }))

  fieldForm.value = {
    name: '',
    area: parseFloat(areaMu),
    location: '',
    soilType: '',
    notes: '',
    boundary: boundary,
    longitude: center.lng,
    latitude: center.lat
  }

  fieldDialogVisible.value = true
}

// 完成绘制
const finishDraw = () => {
  mouseTool.close()
  isDrawing.value = false
}

// 取消绘制
const cancelDraw = () => {
  mouseTool.close()
  if (currentPolygon) {
    map.remove(currentPolygon)
    currentPolygon = null
  }
  isDrawing.value = false
}

// 清除所有
const clearAll = () => {
  ElMessageBox.confirm('确定要清除所有绘制吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    mouseTool.close()
    map.clearMap()
    isDrawing.value = false
    ElMessage.success('已清除')
  })
}

// 保存地块
const saveField = async () => {
  await fieldFormRef.value.validate()
  saving.value = true

  try {
    await fieldApi.create(fieldForm.value)
    ElMessage.success('保存成功')
    fieldDialogVisible.value = false
    finishDraw()
    // 刷新地图
    map.clearMap()
    await loadExistingFields(window.AMap)
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

// 显示地块信息
const showFieldInfo = (field) => {
  ElMessage.info(`地块：${field.name}，面积：${field.area}亩`)
}

onMounted(() => {
  initMap()
})

onUnmounted(() => {
  if (map) {
    map.destroy()
    map = null
  }
})
</script>

<style lang="scss" scoped>
.field-map-page {
  .map-toolbar {
    margin-bottom: 15px;
  }

  .map-container {
    height: 600px;
    border-radius: 8px;
    overflow: hidden;
    position: relative;

    @media screen and (max-width: 768px) {
      height: 400px;
    }

    .map-loading {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: $bg-base;

      .loading-icon {
        font-size: 32px;
        animation: rotate 1s linear infinite;
        margin-bottom: 10px;
      }
    }
  }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
