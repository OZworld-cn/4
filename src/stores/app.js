/**
 * 应用状态管理Store
 * 功能：管理侧边栏状态、设备类型、主题设置等UI状态
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useWindowSize } from '@vueuse/core'

export const useAppStore = defineStore('app', () => {
  // ==================== State ====================
  /** 侧边栏是否折叠 */
  const sidebarCollapsed = ref(false)
  /** 侧边栏是否打开（移动端） */
  const sidebarOpened = ref(false)
  /** 设备类型：desktop/mobile */
  const device = ref('desktop')
  /** 主题颜色 */
  const themeColor = ref('#67C23A')
  /** 是否显示标签页 */
  const showTagsView = ref(true)
  /** 是否固定头部 */
  const fixedHeader = ref(true)
  /** 语言设置 */
  const language = ref('zh-CN')
  /** 页面加载状态 */
  const pageLoading = ref(false)

  // ==================== Getters ====================
  const { width } = useWindowSize()

  /** 是否为移动端 */
  const isMobile = computed(() => device.value === 'mobile')
  /** 是否为桌面端 */
  const isDesktop = computed(() => device.value === 'desktop')
  /** 侧边栏实际宽度 */
  const sidebarWidth = computed(() => {
    if (isMobile.value) return '0px'
    return sidebarCollapsed.value ? '64px' : '220px'
  })

  // ==================== Actions ====================
  /**
   * 切换侧边栏折叠状态
   */
  const toggleSidebar = () => {
    if (isMobile.value) {
      sidebarOpened.value = !sidebarOpened.value
    } else {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }
  }

  /**
   * 关闭侧边栏（移动端）
   */
  const closeSidebar = () => {
    sidebarOpened.value = false
  }

  /**
   * 打开侧边栏（移动端）
   */
  const openSidebar = () => {
    sidebarOpened.value = true
  }

  /**
   * 设置设备类型
   * @param {string} deviceType - 设备类型
   */
  const setDevice = (deviceType) => {
    device.value = deviceType
    // 切换到移动端时自动折叠侧边栏
    if (deviceType === 'mobile') {
      sidebarCollapsed.value = true
      sidebarOpened.value = false
    }
  }

  /**
   * 检测设备类型（根据窗口宽度）
   */
  const detectDevice = () => {
    const isMobileDevice = width.value < 992
    setDevice(isMobileDevice ? 'mobile' : 'desktop')
  }

  /**
   * 设置主题颜色
   * @param {string} color - 颜色值
   */
  const setThemeColor = (color) => {
    themeColor.value = color
    // 更新CSS变量
    document.documentElement.style.setProperty('--el-color-primary', color)
  }

  /**
   * 切换标签页显示
   */
  const toggleTagsView = () => {
    showTagsView.value = !showTagsView.value
  }

  /**
   * 切换头部固定
   */
  const toggleFixedHeader = () => {
    fixedHeader.value = !fixedHeader.value
  }

  /**
   * 设置页面加载状态
   * @param {boolean} loading - 加载状态
   */
  const setPageLoading = (loading) => {
    pageLoading.value = loading
  }

  /**
   * 设置语言
   * @param {string} lang - 语言代码
   */
  const setLanguage = (lang) => {
    language.value = lang
  }

  return {
    // State
    sidebarCollapsed,
    sidebarOpened,
    device,
    themeColor,
    showTagsView,
    fixedHeader,
    language,
    pageLoading,
    // Getters
    isMobile,
    isDesktop,
    sidebarWidth,
    // Actions
    toggleSidebar,
    closeSidebar,
    openSidebar,
    setDevice,
    detectDevice,
    setThemeColor,
    toggleTagsView,
    toggleFixedHeader,
    setPageLoading,
    setLanguage
  }
}, {
  persist: {
    key: 'app-store',
    paths: ['sidebarCollapsed', 'themeColor', 'showTagsView', 'fixedHeader', 'language']
  }
})
