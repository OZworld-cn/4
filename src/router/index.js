/**
 * Vue Router路由配置
 * 功能：定义应用路由、权限控制、路由守卫
 */
import { createRouter, createWebHistory } from 'vue-router'
import NProgress from 'nprogress'
import { useUserStore } from '@/stores/user'
import { useAppStore } from '@/stores/app'

// ==================== 路由配置 ====================

/**
 * 静态路由（无需权限）
 */
export const constantRoutes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { title: '登录', hidden: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { title: '注册', hidden: true }
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '页面不存在', hidden: true }
  },
  {
    path: '/trace',
    name: 'PublicTrace',
    component: () => import('@/views/trace/PublicQuery.vue'),
    meta: { title: '产品追溯查询', hidden: true }
  }
]

/**
 * 动态路由（需要权限）
 */
export const asyncRoutes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/dashboard',
    meta: { title: '首页', icon: 'HomeFilled' },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/Index.vue'),
        meta: { title: '数据概览', icon: 'DataLine', affix: true }
      }
    ]
  },
  {
    path: '/seed',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/seed/list',
    meta: { title: '种子管理', icon: 'Apple', roles: ['ADMIN', 'OPERATOR'] },
    children: [
      {
        path: 'list',
        name: 'SeedList',
        component: () => import('@/views/seed/List.vue'),
        meta: { title: '种子清单', icon: 'List' }
      },
      {
        path: 'inventory',
        name: 'SeedInventory',
        component: () => import('@/views/seed/Inventory.vue'),
        meta: { title: '库存管理', icon: 'Box' }
      },
      {
        path: 'trace',
        name: 'SeedTrace',
        component: () => import('@/views/seed/Trace.vue'),
        meta: { title: '二维码追溯', icon: 'FullScreen' }
      }
    ]
  },
  {
    path: '/field',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/field/list',
    meta: { title: '田地管理', icon: 'MapLocation', roles: ['ADMIN', 'OPERATOR'] },
    children: [
      {
        path: 'list',
        name: 'FieldList',
        component: () => import('@/views/field/List.vue'),
        meta: { title: '地块管理', icon: 'Location' }
      },
      {
        path: 'map',
        name: 'FieldMap',
        component: () => import('@/views/field/Map.vue'),
        meta: { title: '地图圈地', icon: 'MapLocation' }
      },
      {
        path: 'planting',
        name: 'PlantingRecord',
        component: () => import('@/views/field/Planting.vue'),
        meta: { title: '种植记录', icon: 'Calendar' }
      }
    ]
  },
  {
    path: '/nursery',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/nursery/list',
    meta: { title: '育苗管理', icon: 'Sprout', roles: ['ADMIN', 'OPERATOR'] },
    children: [
      {
        path: 'list',
        name: 'NurseryList',
        component: () => import('@/views/nursery/List.vue'),
        meta: { title: '育苗批次', icon: 'List' }
      },
      {
        path: 'monitor',
        name: 'NurseryMonitor',
        component: () => import('@/views/nursery/Monitor.vue'),
        meta: { title: '环境监控', icon: 'Monitor' }
      },
      {
        path: 'growth',
        name: 'GrowthRecord',
        component: () => import('@/views/nursery/Growth.vue'),
        meta: { title: '生长记录', icon: 'TrendCharts' }
      }
    ]
  },
  {
    path: '/material',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/material/list',
    meta: { title: '农资管理', icon: 'FirstAidKit', roles: ['ADMIN', 'OPERATOR'] },
    children: [
      {
        path: 'list',
        name: 'MaterialList',
        component: () => import('@/views/material/List.vue'),
        meta: { title: '农资清单', icon: 'List' }
      },
      {
        path: 'inventory',
        name: 'MaterialInventory',
        component: () => import('@/views/material/Inventory.vue'),
        meta: { title: '库存预警', icon: 'Warning' }
      },
      {
        path: 'usage',
        name: 'MaterialUsage',
        component: () => import('@/views/material/Usage.vue'),
        meta: { title: '使用记录', icon: 'DocumentChecked' }
      },
      {
        path: 'effect',
        name: 'EffectComparison',
        component: () => import('@/views/material/Effect.vue'),
        meta: { title: '效果对比', icon: 'ScaleToOriginal' }
      }
    ]
  },
  {
    path: '/farming',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/farming/list',
    meta: { title: '农事记录', icon: 'Tools', roles: ['ADMIN', 'OPERATOR'] },
    children: [
      {
        path: 'list',
        name: 'FarmingList',
        component: () => import('@/views/farming/List.vue'),
        meta: { title: '农事清单', icon: 'List' }
      },
      {
        path: 'calendar',
        name: 'FarmingCalendar',
        component: () => import('@/views/farming/Calendar.vue'),
        meta: { title: '农事日历', icon: 'Calendar' }
      },
      {
        path: 'statistics',
        name: 'FarmingStatistics',
        component: () => import('@/views/farming/Statistics.vue'),
        meta: { title: '统计分析', icon: 'PieChart' }
      }
    ]
  },
  {
    path: '/warning',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/warning/list',
    meta: { title: '预警系统', icon: 'Bell', roles: ['ADMIN', 'OPERATOR'] },
    children: [
      {
        path: 'list',
        name: 'WarningList',
        component: () => import('@/views/warning/List.vue'),
        meta: { title: '预警列表', icon: 'List' }
      },
      {
        path: 'settings',
        name: 'WarningSettings',
        component: () => import('@/views/warning/Settings.vue'),
        meta: { title: '预警设置', icon: 'Setting' }
      },
      {
        path: 'history',
        name: 'WarningHistory',
        component: () => import('@/views/warning/History.vue'),
        meta: { title: '历史分析', icon: 'Histogram' }
      }
    ]
  },
  {
    path: '/user',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/user/profile',
    meta: { title: '个人中心', icon: 'UserFilled' },
    children: [
      {
        path: 'profile',
        name: 'UserProfile',
        component: () => import('@/views/user/Profile.vue'),
        meta: { title: '个人信息', icon: 'User' }
      },
      {
        path: 'password',
        name: 'ChangePassword',
        component: () => import('@/views/user/Password.vue'),
        meta: { title: '修改密码', icon: 'Lock' }
      }
    ]
  },
  {
    path: '/system',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/system/users',
    meta: { title: '系统管理', icon: 'Setting', roles: ['ADMIN'] },
    children: [
      {
        path: 'users',
        name: 'SystemUsers',
        component: () => import('@/views/user/Manage.vue'),
        meta: { title: '用户管理', icon: 'User' }
      },
      {
        path: 'logs',
        name: 'SystemLogs',
        component: () => import('@/views/user/Logs.vue'),
        meta: { title: '操作日志', icon: 'Document' }
      }
    ]
  }
]

// ==================== 创建路由实例 ====================

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes, // 初始只注册静态路由
  scrollBehavior: () => ({ top: 0 })
})

// ==================== 路由守卫 ====================

/**
 * 白名单路由（无需登录）
 */
const whiteList = ['/login', '/register', '/404', '/trace']

// 标记是否已经添加过动态路由
let hasAddedRoutes = false

/**
 * 根据角色过滤动态路由
 * @param {Array} routes - 原始动态路由
 * @param {string} role - 用户角色
 * @returns {Array} 过滤后的路由
 */
function filterAsyncRoutes(routes, role) {
  const res = []
  
  routes.forEach(route => {
    const tmp = { ...route }
    
    // 检查路由是否需要特定角色
    if (tmp.meta?.roles) {
      // 需要权限，检查用户是否有该角色
      if (tmp.meta.roles.includes(role)) {
        // 递归过滤子路由
        if (tmp.children) {
          tmp.children = filterAsyncRoutes(tmp.children, role)
        }
        res.push(tmp)
      }
    } else {
      // 不需要特定角色，所有用户可见
      if (tmp.children) {
        tmp.children = filterAsyncRoutes(tmp.children, role)
      }
      res.push(tmp)
    }
  })
  
  return res
}

/**
 * 重置动态路由（用于登出时）
 */
export function resetRouter() {
  // 移除所有动态添加的路由
  asyncRoutes.forEach(route => {
    if (route.name && router.hasRoute(route.name)) {
      router.removeRoute(route.name)
    }
    // 移除子路由
    if (route.children) {
      route.children.forEach(child => {
        if (child.name && router.hasRoute(child.name)) {
          router.removeRoute(child.name)
        }
      })
    }
  })
  hasAddedRoutes = false
}

/**
 * 全局前置守卫
 */
router.beforeEach(async (to, from, next) => {
  // 开始进度条
  NProgress.start()

  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 智能种植管理系统` : '智能种植管理系统'

  const userStore = useUserStore()
  const appStore = useAppStore()

  // 检测设备类型
  appStore.detectDevice()

  // 判断是否有Token
  const hasToken = userStore.isLoggedIn

  if (hasToken) {
    if (to.path === '/login') {
      // 已登录，跳转到首页
      next({ path: '/' })
      NProgress.done()
    } else {
      // 检查是否有用户信息
      const hasUserInfo = userStore.userInfo
      
      if (hasUserInfo) {
        // 检查是否需要添加动态路由（只添加一次）
        if (!hasAddedRoutes) {
          // 根据用户角色过滤路由
          const accessedRoutes = filterAsyncRoutes(asyncRoutes, userStore.userRole)
          
          // 使用 addRoute 动态添加路由
          accessedRoutes.forEach(route => {
            router.addRoute(route)
          })
          
          // 添加 404 通配符路由（必须最后添加）
          router.addRoute({
            path: '/:pathMatch(.*)*',
            redirect: '/404',
            hidden: true
          })
          
          hasAddedRoutes = true
          
          // 关键：添加路由后需要重新导航到目标路径
          // 使用 replace: true 避免历史记录问题
          next({ ...to, replace: true })
          return
        }
        
        // 检查当前路由的权限
        if (to.meta.roles && !to.meta.roles.includes(userStore.userRole)) {
          next('/404')
        } else {
          next()
        }
      } else {
        try {
          // 获取用户信息
          await userStore.fetchUserInfo()
          // 重新触发导航守卫，这次会进入上面的 hasUserInfo 分支
          next({ ...to, replace: true })
        } catch (error) {
          // 获取信息失败，可能是Token过期
          await userStore.logout(false)
          next(`/login?redirect=${to.path}`)
          NProgress.done()
        }
      }
    }
  } else {
    // 没有Token
    if (whiteList.includes(to.path)) {
      // 在白名单中，直接放行
      next()
    } else {
      // 其他页面重定向到登录页
      next(`/login?redirect=${to.path}`)
      NProgress.done()
    }
  }
})

/**
 * 全局后置钩子
 */
router.afterEach(() => {
  // 结束进度条
  NProgress.done()
})

/**
 * 错误处理
 */
router.onError((error) => {
  console.error('路由错误:', error)
  NProgress.done()
})

export default router