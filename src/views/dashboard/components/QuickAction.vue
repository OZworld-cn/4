<template>
  <!-- 快捷操作卡片 -->
  <div class="quick-action" @click="handleClick">
    <div class="action-icon">
      <el-icon :size="24">
        <component :is="icon" />
      </el-icon>
    </div>
    <div class="action-info">
      <div class="action-title">{{ title }}</div>
      <div class="action-desc">{{ desc }}</div>
    </div>
    <el-icon class="action-arrow"><ArrowRight /></el-icon>
  </div>
</template>

<script setup>
/**
 * QuickAction.vue - 快捷操作组件
 * 展示快捷功能入口
 */
const props = defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  desc: { type: String, required: true }
})

const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click')
}
</script>

<style lang="scss" scoped>
.quick-action {
  display: flex;
  align-items: center;
  padding: 16px;
  background: $bg-white;
  border: 1px solid $border-lighter;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    border-color: $primary;
    box-shadow: 0 4px 12px rgba($primary, 0.15);

    .action-icon {
      background: $primary;
      color: white;
    }

    .action-arrow {
      color: $primary;
      transform: translateX(4px);
    }
  }

  .action-icon {
    width: 48px;
    height: 48px;
    border-radius: 10px;
    background: rgba($primary, 0.1);
    color: $primary;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 12px;
    transition: all 0.3s;
    flex-shrink: 0;
  }

  .action-info {
    flex: 1;
    min-width: 0;

    .action-title {
      font-size: 14px;
      font-weight: 500;
      color: $text-primary;
      margin-bottom: 4px;
    }

    .action-desc {
      font-size: 12px;
      color: $text-secondary;
    }
  }

  .action-arrow {
    color: $text-placeholder;
    transition: all 0.3s;
  }
}
</style>
