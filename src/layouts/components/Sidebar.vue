<template>
  <!-- 侧边栏组件：导航菜单、Logo -->
  <aside 
    class="sidebar" 
    :class="{ 
      'is-collapsed': sidebarCollapsed, 
      'is-mobile': isMobile,
      'is-opened': sidebarOpened 
    }"
    :style="{ width: sidebarWidth }"
  >
    <!-- Logo区域 -->
    <div class="sidebar-logo">
      <img src="/favicon.svg" alt="logo" class="logo-img">
      <span v-show="!sidebarCollapsed" class="logo-text">智能种植</span>
    </div>

    <!-- 导航菜单 -->
    <el-scrollbar class="sidebar-menu-wrapper">
      <el-menu
        :default-active="activeMenu"
        :collapse="sidebarCollapsed"
        :collapse-transition="false"
        :background-color="menuBg"
        :text-color="menuText"
        :active-text-color="menuActiveText"
        router
        class="sidebar-menu"
      >
        <!-- 递归渲染菜单项 -->
        <SidebarItem 
          v-for="route in menuRoutes" 
          :key="route.path" 
          :item="route" 
          :base-path="route.path"
        />
      </el-menu>
    </el-scrollbar>
  </aside>
</template>

<script setup>
/**
 * Sidebar.vue - 侧边栏导航组件
 * 功能：
 * 1. 动态渲染路由菜单
 * 2. 支持折叠/展开
 * 3. 响应式设计（移动端抽屉式）
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import { asyncRoutes } from '@/router'
import SidebarItem from './SidebarItem.vue'

const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()

// 菜单样式配置
const menuBg = '#304156'
const menuText = '#bfcbd9'
const menuActiveText = '#67C23A'

// 从store获取状态
const sidebarCollapsed = computed(() => appStore.sidebarCollapsed)
const isMobile = computed(() => appStore.isMobile)
const sidebarOpened = computed(() => appStore.sidebarOpened)
const sidebarWidth = computed(() => appStore.sidebarWidth)

// 当前激活的菜单
const activeMenu = computed(() => {
  const { meta, path } = route
  if (meta.activeMenu) {
    return meta.activeMenu
  }
  return path
})

// 过滤出需要显示的菜单路由
const menuRoutes = computed(() => {
  return asyncRoutes.filter(item => {
    // 过滤隐藏的路由
    if (item.meta && item.meta.hidden) return false

    // 权限过滤
    if (item.meta && item.meta.roles) {
      return item.meta.roles.includes(userStore.userRole)
    }

    return true
  })
})
</script>

<style lang="scss" scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 1001;
  background-color: #304156;
  transition: width 0.3s;
  display: flex;
  flex-direction: column;

  // Logo区域
  .sidebar-logo {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 15px;
    background: #2b3649;
    border-bottom: 1px solid #1f2d3d;

    .logo-img {
      width: 32px;
      height: 32px;
      margin-right: 12px;
    }

    .logo-text {
      color: #fff;
      font-size: 16px;
      font-weight: 600;
      white-space: nowrap;
    }
  }

  // 菜单区域
  .sidebar-menu-wrapper {
    flex: 1;
    overflow: hidden;

    .sidebar-menu {
      border-right: none;
    }
  }

  // 折叠状态
  &.is-collapsed {
    .sidebar-logo {
      .logo-img {
        margin-right: 0;
      }
    }
  }

  // 移动端样式
  &.is-mobile {
    transform: translateX(-100%);
    transition: transform 0.3s;

    &.is-opened {
      transform: translateX(0);
    }
  }
}

// 覆盖Element Plus菜单样式
:deep(.el-menu) {
  background-color: transparent;

  .el-menu-item, .el-sub-menu__title {
    height: 50px;
    line-height: 50px;

    &:hover {
      background-color: #263445 !important;
    }

    &.is-active {
      background-color: #263445 !important;
    }
  }

  .el-sub-menu {
    .el-menu {
      background-color: #1f2d3d !important;
    }
  }
}
</style>
