<template>
  <!-- 田地地图预览组件 -->
  <div ref="mapContainer" class="map-preview">
    <div v-if="loading" class="map-loading">
      <el-icon class="loading-icon"><Loading /></el-icon>
      <span>地图加载中...</span>
    </div>
    <div v-if="loadError" class="map-error">
      <el-icon><Warning /></el-icon>
      <span>地图加载失败，请检查网络连接</span>
    </div>
  </div>
</template>

<script setup>
/**
 * FieldMapPreview.vue - 田地地图预览组件
 * 使用高德地图API展示田地分布
 */
import { ref, onMounted, onUnmounted } from 'vue'
import AMapLoader from '@amap/amap-jsapi-loader'
import { fieldApi } from '@/api/field'

const mapContainer = ref(null)
let map = null
let polygonList = []
const loading = ref(true)
const loadError = ref(false)

// 高德地图Key - 需要替换为实际的Key
const AMAP_KEY = 'YOUR_AMAP_KEY'
const AMAP_SECURITY_CONFIG = 'YOUR_SECURITY_CONFIG'

// 初始化地图
const initMap = async () => {
  try {
    window._AMapSecurityConfig = {
      securityJsCode: AMAP_SECURITY_CONFIG
    }

    const AMap = await AMapLoader.load({
      key: AMAP_KEY,
      version: '2.0',
      plugins: ['AMap.Polygon', 'AMap.ToolBar', 'AMap.Scale']
    })

    map = new AMap.Map(mapContainer.value, {
      zoom: 12,
      center: [116.397428, 39.90923], // 默认北京中心
      viewMode: '2D'
    })

    // 添加控件
    map.addControl(new AMap.ToolBar())
    map.addControl(new AMap.Scale())

    // 加载田地数据
    await loadFieldData(AMap)

    loading.value = false
  } catch (error) {
    console.error('地图初始化失败:', error)
    loading.value = false
    loadError.value = true
  }
}

// 加载田地数据
const loadFieldData = async (AMap) => {
  try {
    const fields = await fieldApi.getMapData()

    if (!fields || fields.length === 0) {
      // 如果没有数据，显示提示
      return
    }

    // 清除现有覆盖物
    polygonList.forEach(p => map.remove(p))
    polygonList = []

    // 添加田地多边形
    fields.forEach(field => {
      if (field.boundary && field.boundary.length > 0) {
        const polygon = new AMap.Polygon({
          path: field.boundary.map(p => [p.lng, p.lat]),
          strokeColor: '#67C23A',
          strokeWeight: 2,
          strokeOpacity: 0.8,
          fillColor: '#67C23A',
          fillOpacity: 0.3,
          extData: field
        })

        // 添加点击事件
        polygon.on('click', () => {
          // 显示田地信息
          const info = [
            `<div style="padding:10px;">`,
            `<h4 style="margin:0 0 10px;color:#67C23A;">${field.name}</h4>`,
            `<p style="margin:5px 0;font-size:12px;">面积：${field.area}亩</p>`,
            `<p style="margin:5px 0;font-size:12px;">位置：${field.location}</p>`,
            `</div>`
          ].join('')

          const infoWindow = new AMap.InfoWindow({
            content: info,
            offset: new AMap.Pixel(0, -10)
          })

          infoWindow.open(map, polygon.getBounds().getCenter())
        })

        polygonList.push(polygon)
      }
    })

    map.add(polygonList)

    // 自动调整视野
    if (polygonList.length > 0) {
      map.setFitView(polygonList)
    }
  } catch (error) {
    console.error('加载田地数据失败:', error)
  }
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
.map-preview {
  width: 100%;
  height: 100%;
  position: relative;
  border-radius: 8px;
  overflow: hidden;

  :deep(.amap-container) {
    width: 100%;
    height: 100%;
  }

  .map-loading, .map-error {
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
    color: $text-secondary;

    .el-icon {
      font-size: 32px;
      margin-bottom: 10px;
    }

    .loading-icon {
      animation: rotate 1s linear infinite;
    }
  }

  .map-error {
    color: $danger;
  }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
