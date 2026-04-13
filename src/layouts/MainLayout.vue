<template>
  <!-- 主布局组件：包含侧边栏、顶部导航、内容区域、移动端底部导航 -->
  <el-container class="main-layout">
    <!-- 侧边栏 -->
    <Sidebar />

    <el-container 
      class="main-container" 
      :class="{ 'has-bottom-nav': isMobile }"
      :style="{ marginLeft: sidebarWidth }"
    >
      <!-- 顶部导航 -->
      <AppHeader />

      <!-- 标签页导航 -->
      <TagsView v-if="showTagsView && !isMobile" />

      <!-- 主内容区域 -->
      <el-main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="fade-transform" mode="out-in">
            <keep-alive :include="cachedViews">
              <component :is="Component" />
            </keep-alive>
          </transition>
        </router-view>
      </el-main>

      <!-- 底部版权（仅PC端显示） -->
      <el-footer v-if="!isMobile" class="app-footer" height="40px">
        <span>© 2024 智能种植管理系统 - 让农业更智慧</span>
      </el-footer>
    </el-container>

    <!-- 移动端遮罩层 -->
    <div 
      v-if="isMobile && sidebarOpened" 
      class="drawer-bg" 
      @click="closeSidebar"
    />

    <!-- 移动端底部导航 -->
    <MobileBottomNav />
  </el-container>
</template>

<script setup>
/**
 * MainLayout.vue - 后台管理主布局组件
 * 支持PC端和移动端自适应
 */
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'
import Sidebar from './components/Sidebar.vue'
import AppHeader from './components/AppHeader.vue'
import TagsView from './components/TagsView.vue'
import MobileBottomNav from '@/components/common/MobileBottomNav.vue'

const appStore = useAppStore()

// 从store获取状态
const sidebarWidth = computed(() => appStore.sidebarWidth)
const isMobile = computed(() => appStore.isMobile)
const sidebarOpened = computed(() => appStore.sidebarOpened)
const showTagsView = computed(() => appStore.showTagsView)

// 需要缓存的页面
const cachedViews = computed(() => {
  return []
})

// 关闭侧边栏
const closeSidebar = () => {
  appStore.closeSidebar()
}
</script>

<style lang="scss" scoped>
.main-layout {
  min-height: 100vh;

  .main-container {
    transition: margin-left 0.3s;
    min-height: 100vh;
    background-color: $bg-base;

    &.has-bottom-nav {
      padding-bottom: 60px; // 为底部导航留出空间
    }
  }

  .main-content {
    padding: 20px;
    overflow-x: hidden;

    @media screen and (max-width: 768px) {
      padding: 12px;
    }
  }

  .app-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    color: $text-secondary;
    font-size: 12px;
    background: $bg-white;
    border-top: 1px solid $border-lighter;
  }

  // 移动端遮罩层
  .drawer-bg {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }
}

// 页面切换动画
.fade-transform-leave-active,
.fade-transform-enter-active {
  transition: all 0.3s;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
