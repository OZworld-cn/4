<template>
  <!-- 应用根组件：提供路由视图和全局提示容器 -->
  <router-view v-slot="{ Component }">
    <transition name="fade-transform" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<script setup>
/**
 * App.vue - 应用根组件
 * 功能：
 * 1. 提供全局路由视图
 * 2. 配置页面切换动画
 * 3. 监听系统在线/离线状态
 */
import { onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'

// 网络状态监听 - 提示用户网络连接状态变化
const handleOnline = () => {
  ElMessage.success('网络已连接')
}

const handleOffline = () => {
  ElMessage.warning('网络已断开，部分功能可能无法使用')
}

onMounted(() => {
  window.addEventListener('online', handleOnline)
  window.addEventListener('offline', handleOffline)
})

onUnmounted(() => {
  window.removeEventListener('online', handleOnline)
  window.removeEventListener('offline', handleOffline)
})
</script>

<style lang="scss">
// 页面切换动画
.fade-transform-leave-active,
.fade-transform-enter-active {
  transition: all 0.3s;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

// 全局滚动条样式
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-thumb {
  background: #c0c4cc;
  border-radius: 3px;
}

::-webkit-scrollbar-track {
  background: #f5f7fa;
}

// 移动端适配
@media screen and (max-width: 768px) {
  .el-dialog {
    width: 90% !important;
    margin: 10vh auto !important;
  }

  .el-form-item {
    margin-bottom: 12px;
  }
}
</style>
