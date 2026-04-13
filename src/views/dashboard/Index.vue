<template>
  <!-- 数据看板页面 - 系统首页 -->
  <div class="dashboard-page">
    <!-- 统计卡片区域 -->
    <el-row :gutter="20" class="stat-row">
      <el-col :xs="24" :sm="12" :md="6">
        <StatCard
          title="种子库存"
          :value="statistics.seedCount"
          icon="Apple"
          color="#67C23A"
          :trend="12"
          trend-text="较上月"
        />
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <StatCard
          title="地块数量"
          :value="statistics.fieldCount"
          icon="MapLocation"
          color="#409EFF"
          :trend="5"
          trend-text="较上月"
        />
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <StatCard
          title="育苗批次"
          :value="statistics.nurseryCount"
          icon="Sprout"
          color="#E6A23C"
          :trend="-3"
          trend-text="较上月"
        />
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <StatCard
          title="农资库存"
          :value="statistics.materialCount"
          icon="FirstAidKit"
          color="#F56C6C"
          :trend="8"
          trend-text="较上月"
        />
      </el-col>
    </el-row>

    <!-- 图表区域 -->
    <el-row :gutter="20" class="chart-row">
      <el-col :xs="24" :lg="16">
        <div class="card">
          <div class="card-header">
            <h3>农事活动趋势</h3>
            <el-radio-group v-model="trendPeriod" size="small">
              <el-radio-button label="week">本周</el-radio-button>
              <el-radio-button label="month">本月</el-radio-button>
              <el-radio-button label="year">全年</el-radio-button>
            </el-radio-group>
          </div>
          <div class="chart-container">
            <FarmingTrendChart :period="trendPeriod" />
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :lg="8">
        <div class="card">
          <div class="card-header">
            <h3>作物分布</h3>
          </div>
          <div class="chart-container">
            <CropDistributionChart />
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 地图和预警区域 -->
    <el-row :gutter="20" class="map-row">
      <el-col :xs="24" :lg="16">
        <div class="card">
          <div class="card-header">
            <h3>田地分布</h3>
            <el-button type="primary" size="small" @click="goToFieldMap">
              查看详情
            </el-button>
          </div>
          <div class="map-container">
            <FieldMapPreview />
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :lg="8">
        <div class="card">
          <div class="card-header">
            <h3>预警提醒</h3>
            <el-tag v-if="warningList.length > 0" type="danger" effect="dark">
              {{ warningList.length }} 条未处理
            </el-tag>
          </div>
          <div class="warning-list">
            <WarningList :list="warningList" @view="handleViewWarning" />
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 快捷操作和最近活动 -->
    <el-row :gutter="20" class="action-row">
      <el-col :xs="24" :md="12">
        <div class="card">
          <div class="card-header">
            <h3>快捷操作</h3>
          </div>
          <div class="quick-actions">
            <QuickAction
              v-for="action in quickActions"
              :key="action.path"
              :icon="action.icon"
              :title="action.title"
              :desc="action.desc"
              @click="goToPage(action.path)"
            />
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :md="12">
        <div class="card">
          <div class="card-header">
            <h3>最近活动</h3>
            <el-link type="primary" @click="goToLogs">查看全部</el-link>
          </div>
          <div class="recent-activity">
            <ActivityTimeline :activities="recentActivities" />
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
/**
 * Dashboard Index - 数据看板首页
 * 功能：
 * 1. 展示关键统计数据
 * 2. 农事活动趋势图表
 * 3. 作物分布饼图
 * 4. 田地地图预览
 * 5. 预警提醒列表
 * 6. 快捷操作入口
 */
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import StatCard from './components/StatCard.vue'
import FarmingTrendChart from './components/FarmingTrendChart.vue'
import CropDistributionChart from './components/CropDistributionChart.vue'
import FieldMapPreview from './components/FieldMapPreview.vue'
import WarningList from './components/WarningList.vue'
import QuickAction from './components/QuickAction.vue'
import ActivityTimeline from './components/ActivityTimeline.vue'
import { seedApi } from '@/api/seed'
import { fieldApi } from '@/api/field'
import { nurseryApi } from '@/api/nursery'
import { materialApi } from '@/api/material'
import { warningApi } from '@/api/warning'
import { userApi } from '@/api/user'

const router = useRouter()

// 统计数据
const statistics = ref({
  seedCount: 0,
  fieldCount: 0,
  nurseryCount: 0,
  materialCount: 0
})

// 趋势周期
const trendPeriod = ref('month')

// 预警列表
const warningList = ref([])

// 快捷操作
const quickActions = [
  { icon: 'Plus', title: '新增种子', desc: '录入新种子信息', path: '/seed/list' },
  { icon: 'MapLocation', title: '圈地管理', desc: '在地图上标记地块', path: '/field/map' },
  { icon: 'Edit', title: '记录农事', desc: '记录施肥除草等操作', path: '/farming/list' },
  { icon: 'FirstAidKit', title: '农资入库', desc: '登记农资采购信息', path: '/material/list' }
]

// 最近活动
const recentActivities = ref([])

// 获取统计数据
const fetchStatistics = async () => {
  try {
    // 并行获取各类统计数据
    const [seedRes, fieldRes, nurseryRes, materialRes] = await Promise.all([
      seedApi.getStatistics().catch(() => ({ total: 0 })),
      fieldApi.getStatistics().catch(() => ({ total: 0 })),
      nurseryApi.getStatistics().catch(() => ({ total: 0 })),
      materialApi.getStatistics().catch(() => ({ total: 0 }))
    ])

    statistics.value = {
      seedCount: seedRes.total || 0,
      fieldCount: fieldRes.total || 0,
      nurseryCount: nurseryRes.total || 0,
      materialCount: materialRes.total || 0
    }
  } catch (error) {
    console.error('获取统计数据失败:', error)
  }
}

// 获取预警列表
const fetchWarnings = async () => {
  try {
    const res = await warningApi.getActiveWarnings()
    warningList.value = res || []
  } catch (error) {
    console.error('获取预警列表失败:', error)
  }
}

// 获取最近活动
const fetchActivities = async () => {
  try {
    const res = await userApi.getOperationLogs({ page: 1, size: 5 })
    recentActivities.value = res.records || []
  } catch (error) {
    console.error('获取最近活动失败:', error)
  }
}

// 跳转到田地地图
const goToFieldMap = () => {
  router.push('/field/map')
}

// 查看预警详情
const handleViewWarning = (warning) => {
  router.push(`/warning/list?id=${warning.id}`)
}

// 快捷跳转
const goToPage = (path) => {
  router.push(path)
}

// 查看日志
const goToLogs = () => {
  router.push('/system/logs')
}

// 页面加载时获取数据
onMounted(() => {
  fetchStatistics()
  fetchWarnings()
  fetchActivities()
})
</script>

<style lang="scss" scoped>
.dashboard-page {
  .stat-row {
    margin-bottom: 20px;
  }

  .chart-row, .map-row, .action-row {
    margin-bottom: 20px;

    .el-col {
      margin-bottom: 20px;
    }
  }

  .chart-container {
    height: 350px;
  }

  .map-container {
    height: 400px;
  }

  .warning-list {
    height: 400px;
    overflow-y: auto;
  }

  .quick-actions {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }

  .recent-activity {
    height: 300px;
    overflow-y: auto;
  }
}
</style>
