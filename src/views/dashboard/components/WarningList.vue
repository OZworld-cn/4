<template>
  <!-- 预警列表组件 -->
  <div class="warning-list">
    <el-empty v-if="!list || list.length === 0" description="暂无预警信息" />

    <div
      v-for="item in list"
      :key="item.id"
      class="warning-item"
      :class="`level-${item.level?.toLowerCase()}`"
      @click="handleClick(item)"
    >
      <div class="warning-icon">
        <el-icon :size="20">
          <Warning v-if="item.level === 'HIGH' || item.level === 'CRITICAL'" />
          <InfoFilled v-else />
        </el-icon>
      </div>
      <div class="warning-content">
        <div class="warning-title">{{ item.title }}</div>
        <div class="warning-desc">{{ item.content }}</div>
        <div class="warning-meta">
          <span class="warning-time">{{ formatTime(item.createTime) }}</span>
          <el-tag :type="getLevelType(item.level)" size="small">
            {{ getLevelText(item.level) }}
          </el-tag>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * WarningList.vue - 预警列表组件
 * 展示系统预警信息列表
 */
import { computed } from 'vue'
import dayjs from 'dayjs'

const props = defineProps({
  list: { type: Array, default: () => [] }
})

const emit = defineEmits(['view'])

// 格式化时间
const formatTime = (time) => {
  if (!time) return ''
  return dayjs(time).format('MM-DD HH:mm')
}

// 获取预警级别对应的Tag类型
const getLevelType = (level) => {
  const map = {
    'LOW': 'info',
    'MEDIUM': 'warning',
    'HIGH': 'danger',
    'CRITICAL': 'danger'
  }
  return map[level] || 'info'
}

// 获取预警级别文本
const getLevelText = (level) => {
  const map = {
    'LOW': '低',
    'MEDIUM': '中',
    'HIGH': '高',
    'CRITICAL': '紧急'
  }
  return map[level] || level
}

// 点击预警项
const handleClick = (item) => {
  emit('view', item)
}
</script>

<style lang="scss" scoped>
.warning-list {
  .warning-item {
    display: flex;
    padding: 15px;
    border-radius: 8px;
    margin-bottom: 10px;
    background: $bg-white;
    border: 1px solid $border-lighter;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      box-shadow: $box-shadow-light;
      transform: translateX(5px);
    }

    &.level-critical, &.level-high {
      border-left: 4px solid $danger;
      background: rgba($danger, 0.05);

      .warning-icon {
        color: $danger;
      }
    }

    &.level-medium {
      border-left: 4px solid $warning;
      background: rgba($warning, 0.05);

      .warning-icon {
        color: $warning;
      }
    }

    &.level-low {
      border-left: 4px solid $info;

      .warning-icon {
        color: $info;
      }
    }

    .warning-icon {
      margin-right: 12px;
      flex-shrink: 0;
    }

    .warning-content {
      flex: 1;
      min-width: 0;

      .warning-title {
        font-size: 14px;
        font-weight: 500;
        color: $text-primary;
        margin-bottom: 6px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .warning-desc {
        font-size: 12px;
        color: $text-secondary;
        margin-bottom: 8px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .warning-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .warning-time {
          font-size: 12px;
          color: $text-placeholder;
        }
      }
    }
  }
}
</style>
