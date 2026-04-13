<template>
  <!-- 活动时间线组件 -->
  <el-timeline class="activity-timeline">
    <el-timeline-item
      v-for="(activity, index) in activities"
      :key="index"
      :type="getActivityType(activity.type)"
      :timestamp="formatTime(activity.time)"
      :icon="getActivityIcon(activity.type)"
    >
      <div class="activity-content">
        <div class="activity-title">{{ activity.title }}</div>
        <div class="activity-desc">{{ activity.description }}</div>
        <div class="activity-user" v-if="activity.operator">
          <el-icon><User /></el-icon>
          <span>{{ activity.operator }}</span>
        </div>
      </div>
    </el-timeline-item>
  </el-timeline>
</template>

<script setup>
/**
 * ActivityTimeline.vue - 活动时间线组件
 * 展示最近的操作记录
 */
import dayjs from 'dayjs'

const props = defineProps({
  activities: { type: Array, default: () => [] }
})

// 格式化时间
const formatTime = (time) => {
  if (!time) return ''
  const date = dayjs(time)
  const now = dayjs()

  if (date.isSame(now, 'day')) {
    return date.format('今天 HH:mm')
  } else if (date.isSame(now.subtract(1, 'day'), 'day')) {
    return date.format('昨天 HH:mm')
  } else {
    return date.format('MM-DD HH:mm')
  }
}

// 获取活动类型对应的颜色
const getActivityType = (type) => {
  const map = {
    'CREATE': 'primary',
    'UPDATE': 'warning',
    'DELETE': 'danger',
    'LOGIN': 'success',
    'LOGOUT': 'info'
  }
  return map[type] || 'info'
}

// 获取活动图标
const getActivityIcon = (type) => {
  const map = {
    'CREATE': 'Plus',
    'UPDATE': 'Edit',
    'DELETE': 'Delete',
    'LOGIN': 'UserFilled',
    'LOGOUT': 'SwitchButton'
  }
  return map[type] || 'InfoFilled'
}
</script>

<style lang="scss" scoped>
.activity-timeline {
  padding-left: 10px;

  .activity-content {
    .activity-title {
      font-size: 14px;
      font-weight: 500;
      color: $text-primary;
      margin-bottom: 4px;
    }

    .activity-desc {
      font-size: 12px;
      color: $text-secondary;
      margin-bottom: 6px;
    }

    .activity-user {
      display: flex;
      align-items: center;
      font-size: 12px;
      color: $text-placeholder;

      .el-icon {
        margin-right: 4px;
      }
    }
  }
}
</style>
