<template>
  <!-- 顶部导航组件：面包屑、工具栏、用户信息 -->
  <el-header class="app-header" :height="headerHeight">
    <div class="header-left">
      <!-- 折叠按钮 -->
      <div class="collapse-btn" @click="toggleSidebar">
        <el-icon :size="20">
          <Fold v-if="!sidebarCollapsed" />
          <Expand v-else />
        </el-icon>
      </div>

      <!-- 面包屑导航 -->
      <Breadcrumb />
    </div>

    <div class="header-right">
      <!-- 搜索按钮 -->
      <el-tooltip content="搜索" placement="bottom">
        <div class="header-btn" @click="showSearch = true">
          <el-icon :size="18"><Search /></el-icon>
        </div>
      </el-tooltip>

      <!-- 全屏按钮 -->
      <el-tooltip content="全屏" placement="bottom">
        <div class="header-btn" @click="toggleFullscreen">
          <el-icon :size="18">
            <FullScreen v-if="!isFullscreen" />
            <Aim v-else />
          </el-icon>
        </div>
      </el-tooltip>

      <!-- 预警通知 -->
      <el-tooltip content="预警消息" placement="bottom">
        <div class="header-btn" @click="showWarnings">
          <el-badge :value="unreadCount" :hidden="unreadCount === 0" class="warning-badge">
            <el-icon :size="18"><Bell /></el-icon>
          </el-badge>
        </div>
      </el-tooltip>

      <!-- 用户信息下拉 -->
      <el-dropdown class="user-dropdown" trigger="click" @command="handleCommand">
        <div class="user-info">
          <el-avatar :size="32" :src="avatar" class="user-avatar">
            <el-icon><UserFilled /></el-icon>
          </el-avatar>
          <span class="username">{{ username }}</span>
          <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">
              <el-icon><User /></el-icon>个人中心
            </el-dropdown-item>
            <el-dropdown-item command="settings">
              <el-icon><Setting /></el-icon>系统设置
            </el-dropdown-item>
            <el-dropdown-item divided command="logout">
              <el-icon><SwitchButton /></el-icon>退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <!-- 搜索对话框 -->
    <SearchDialog v-model="showSearch" />
  </el-header>
</template>

<script setup>
/**
 * AppHeader.vue - 顶部导航组件
 * 功能：
 * 1. 面包屑导航
 * 2. 侧边栏折叠控制
 * 3. 全屏切换
 * 4. 预警通知
 * 5. 用户菜单
 */
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import { warningApi } from '@/api/warning'
import Breadcrumb from './Breadcrumb.vue'
import SearchDialog from './SearchDialog.vue'

const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()

const headerHeight = '60px'
const showSearch = ref(false)
const isFullscreen = ref(false)
const unreadCount = ref(0)

// 从store获取状态
const sidebarCollapsed = computed(() => appStore.sidebarCollapsed)
const username = computed(() => userStore.username || '用户')
const avatar = computed(() => userStore.avatar)

// 切换侧边栏
const toggleSidebar = () => {
  appStore.toggleSidebar()
}

// 切换全屏
const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
    isFullscreen.value = true
  } else {
    document.exitFullscreen()
    isFullscreen.value = false
  }
}

// 监听全屏变化
const handleFullscreenChange = () => {
  isFullscreen.value = !!document.fullscreenElement
}

// 显示预警
const showWarnings = () => {
  router.push('/warning/list')
}

// 获取未读预警数量
const fetchUnreadCount = async () => {
  try {
    const res = await warningApi.getUnreadCount()
    unreadCount.value = res.count || 0
  } catch (error) {
    console.error('获取未读预警失败:', error)
  }
}

// 用户菜单命令处理
const handleCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push('/user/profile')
      break
    case 'settings':
      // 打开设置抽屉或跳转设置页
      break
    case 'logout':
      ElMessageBox.confirm(
        '确定要退出登录吗？',
        '系统提示',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        userStore.logout()
      })
      break
  }
}

// 定时刷新未读预警数
let timer = null

onMounted(() => {
  document.addEventListener('fullscreenchange', handleFullscreenChange)
  fetchUnreadCount()
  // 每30秒刷新一次
  timer = setInterval(fetchUnreadCount, 30000)
})

onUnmounted(() => {
  document.removeEventListener('fullscreenchange', handleFullscreenChange)
  if (timer) clearInterval(timer)
})
</script>

<style lang="scss" scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: $bg-white;
  box-shadow: $box-shadow-light;
  padding: 0 20px;
  position: sticky;
  top: 0;
  z-index: 100;

  .header-left {
    display: flex;
    align-items: center;

    .collapse-btn {
      padding: 8px;
      margin-right: 15px;
      cursor: pointer;
      border-radius: 4px;
      transition: background 0.3s;

      &:hover {
        background: $bg-base;
      }
    }
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 8px;

    .header-btn {
      padding: 8px;
      cursor: pointer;
      border-radius: 4px;
      transition: background 0.3s;
      color: $text-regular;

      &:hover {
        background: $bg-base;
        color: $primary;
      }

      .warning-badge {
        :deep(.el-badge__content) {
          background-color: $danger;
        }
      }
    }

    .user-dropdown {
      margin-left: 8px;

      .user-info {
        display: flex;
        align-items: center;
        cursor: pointer;
        padding: 4px 8px;
        border-radius: 4px;
        transition: background 0.3s;

        &:hover {
          background: $bg-base;
        }

        .user-avatar {
          margin-right: 8px;
        }

        .username {
          font-size: 14px;
          color: $text-regular;
          max-width: 100px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .dropdown-icon {
          margin-left: 4px;
          font-size: 12px;
          color: $text-secondary;
        }
      }
    }
  }
}
</style>
