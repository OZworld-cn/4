<template>
  <!-- 统计卡片组件 -->
  <div class="stat-card" :style="{ '--card-color': color }">
    <div class="card-icon" :style="{ backgroundColor: color + '20', color: color }">
      <el-icon :size="24">
        <component :is="icon" />
      </el-icon>
    </div>
    <div class="card-content">
      <div class="card-value">{{ formatValue }}</div>
      <div class="card-title">{{ title }}</div>
      <div v-if="trend !== undefined" class="card-trend" :class="trend >= 0 ? 'up' : 'down'">
        <el-icon>
          <ArrowUp v-if="trend >= 0" />
          <ArrowDown v-else />
        </el-icon>
        <span>{{ Math.abs(trend) }}%</span>
        <span class="trend-text">{{ trendText }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * StatCard.vue - 统计卡片组件
 * 展示关键指标数据，支持趋势显示
 */
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  value: { type: Number, default: 0 },
  icon: { type: String, default: 'DataLine' },
  color: { type: String, default: '#67C23A' },
  trend: { type: Number, default: undefined },
  trendText: { type: String, default: '较上期' }
})

// 格式化数值
const formatValue = computed(() => {
  if (props.value >= 10000) {
    return (props.value / 10000).toFixed(1) + '万'
  }
  return props.value.toString()
})
</script>

<style lang="scss" scoped>
.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: flex-start;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s, box-shadow 0.3s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  }

  .card-icon {
    width: 56px;
    height: 56px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16px;
    flex-shrink: 0;
  }

  .card-content {
    flex: 1;
    min-width: 0;

    .card-value {
      font-size: 28px;
      font-weight: 600;
      color: $text-primary;
      line-height: 1.2;
      margin-bottom: 4px;
    }

    .card-title {
      font-size: 14px;
      color: $text-secondary;
      margin-bottom: 8px;
    }

    .card-trend {
      display: flex;
      align-items: center;
      font-size: 12px;
      font-weight: 500;

      &.up {
        color: $success;
      }

      &.down {
        color: $danger;
      }

      .el-icon {
        margin-right: 4px;
      }

      .trend-text {
        margin-left: 4px;
        color: $text-secondary;
        font-weight: normal;
      }
    }
  }
}
</style>
