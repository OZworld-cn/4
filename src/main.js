/**
 * 智能种植管理系统 - 应用入口文件
 * 功能：初始化Vue应用、配置全局插件、挂载根组件
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import 'element-plus/dist/index.css'
import 'nprogress/nprogress.css'

import App from './App.vue'
import router from './router'

// 导入全局样式
import './styles/index.scss'

// 创建Vue应用实例
const app = createApp(App)

// 创建Pinia状态管理实例并配置持久化
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

// 注册Element Plus图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 使用插件
app.use(pinia)
app.use(router)
app.use(ElementPlus, { 
  locale: zhCn,
  zIndex: 3000,
  size: 'default',
  button: {
    autoInsertSpace: true
  }
})

// 全局错误处理
app.config.errorHandler = (err, vm, info) => {
  console.error('全局错误捕获:', err)
  console.error('错误组件:', vm)
  console.error('错误信息:', info)
}

// 挂载应用到DOM
app.mount('#app')
