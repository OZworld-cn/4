<template>
  <!-- 作物分布饼图 -->
  <div ref="chartRef" class="chart"></div>
</template>

<script setup>
/**
 * CropDistributionChart.vue - 作物分布饼图
 * 展示不同作物的种植面积分布
 */
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { fieldApi } from '@/api/field'

const chartRef = ref(null)
let chartInstance = null

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return

  chartInstance = echarts.init(chartRef.value)

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}亩 ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      textStyle: { color: '#606266' }
    },
    series: [
      {
        name: '作物分布',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 18,
            fontWeight: 'bold'
          }
        },
        labelLine: { show: false },
        data: []
      }
    ]
  }

  chartInstance.setOption(option)
}

// 获取数据
const fetchData = async () => {
  try {
    const res = await fieldApi.getStatistics()
    const chartData = res.cropDistribution?.map(item => ({
      name: item.cropName,
      value: item.area
    })) || []

    chartInstance?.setOption({
      series: [{ data: chartData }]
    })
  } catch (error) {
    console.error('获取作物分布数据失败:', error)
  }
}

// 监听窗口大小变化
const handleResize = () => {
  chartInstance?.resize()
}

onMounted(() => {
  initChart()
  fetchData()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chartInstance?.dispose()
})
</script>

<style lang="scss" scoped>
.chart {
  width: 100%;
  height: 100%;
}
</style>
