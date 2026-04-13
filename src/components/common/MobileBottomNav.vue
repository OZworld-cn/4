<template>
  <!-- 移动端底部导航组件 -->
  <div v-if="isMobile" class="mobile-bottom-nav">
    <router-link 
      v-for="item in navItems" 
      :key="item.path"
      :to="item.path"
      class="nav-item"
      :class="{ active: isActive(item.path) }"
    >
      <el-icon :size="24">
        <component :is="item.icon" />
      </el-icon>
      <span class="nav-label">{{ item.label }}</span>
    </router-link>
  </div>
</template>

<script setup>
/**
 * MobileBottomNav.vue - 移动端底部导航
 * 在手机端显示底部快捷导航
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()

const isMobile = computed(() => appStore.isMobile)

const navItems = [
  { path: '/', icon: 'HomeFilled', label: '首页' },
  { path: '/seed/list', icon: 'Apple', label: '种子' },
  { path: '/field/map', icon: 'MapLocation', label: '田地' },
  { path: '/warning/list', icon: 'Bell', label: '预警' },
  { path: '/user/profile', icon: 'UserFilled', label: '我的' }
]

const isActive = (path) => {
  return route.path === path || route.path.startsWith(path + '/')
}
</script>

<style lang="scss" scoped>
.mobile-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: white;
  border-top: 1px solid $border-lighter;
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 1000;
  padding-bottom: env(safe-area-inset-bottom); // iPhone X+ 底部安全区

  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    padding: 0 10px;
    color: $text-secondary;
    text-decoration: none;
    transition: color 0.3s;

    &.active {
      color: $primary;
    }

    .nav-label {
      font-size: 12px;
      margin-top: 4px;
    }
  }
}

// 有底部导航时，主内容区增加底部padding
:global(.has-bottom-nav) {
  padding-bottom: 60px;
}
</style>
