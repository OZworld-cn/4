<template>
  <!-- 农事活动趋势图表 -->
  <div ref="chartRef" class="chart"></div>
</template>

<script setup>
/**
 * FarmingTrendChart.vue - 农事活动趋势图表
 * 使用ECharts展示农事活动数量趋势
 */
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { farmingApi } from '@/api/farming'

const props = defineProps({
  period: { type: String, default: 'month' } // week, month, year
})

const chartRef = ref(null)
let chartInstance = null

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return

  chartInstance = echarts.init(chartRef.value)

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    legend: {
      data: ['施肥', '除草', '除虫', '灌溉', '其他'],
      bottom: 0
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: [],
      axisLine: { lineStyle: { color: '#DCDFE6' } },
      axisLabel: { color: '#606266' }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#EBEEF5' } },
      axisLabel: { color: '#606266' }
    },
    series: [
      {
        name: '施肥',
        type: 'bar',
        stack: 'total',
        data: [],
        itemStyle: { color: '#67C23A' }
      },
      {
        name: '除草',
        type: 'bar',
        stack: 'total',
        data: [],
        itemStyle: { color: '#409EFF' }
      },
      {
        name: '除虫',
        type: 'bar',
        stack: 'total',
        data: [],
        itemStyle: { color: '#E6A23C' }
      },
      {
        name: '灌溉',
        type: 'bar',
        stack: 'total',
        data: [],
        itemStyle: { color: '#909399' }
      },
      {
        name: '其他',
        type: 'bar',
        stack: 'total',
        data: [],
        itemStyle: { color: '#F56C6C' }
      }
    ]
  }

  chartInstance.setOption(option)
}

// 获取数据
const fetchData = async () => {
  try {
    const res = await farmingApi.getStatistics({ period: props.period })
    updateChart(res)
  } catch (error) {
    console.error('获取趋势数据失败:', error)
  }
}

// 更新图表
const updateChart = (data) => {
  if (!chartInstance) return

  chartInstance.setOption({
    xAxis: { data: data.dates || [] },
    series: [
      { data: data.fertilize || [] },
      { data: data.weed || [] },
      { data: data.pest || [] },
      { data: data.irrigate || [] },
      { data: data.other || [] }
    ]
  })
}

// 监听周期变化
watch(() => props.period, () => {
  fetchData()
})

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
