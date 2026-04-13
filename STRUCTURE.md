# 项目结构说明

## 目录结构

```
smart-farming-frontend/
├── public/                     # 静态资源
│   └── favicon.svg            # 网站图标
├── src/
│   ├── api/                   # API接口定义
│   │   ├── index.js          # API统一导出
│   │   ├── auth.js           # 认证相关API
│   │   ├── seed.js           # 种子管理API
│   │   ├── field.js          # 田地管理API
│   │   ├── nursery.js        # 育苗管理API
│   │   ├── material.js       # 农资管理API
│   │   ├── farming.js        # 农事记录API
│   │   ├── warning.js        # 预警系统API
│   │   ├── user.js           # 用户管理API
│   │   └── trace.js          # 追溯系统API
│   ├── assets/               # 静态资源（图片、字体等）
│   ├── components/           # 公共组件
│   │   ├── common/          # 通用组件
│   │   ├── charts/          # 图表组件
│   │   └── maps/            # 地图组件
│   ├── composables/          # 组合式函数
│   │   ├── index.js         # 统一导出
│   │   ├── useLoading.js    # 加载状态管理
│   │   ├── usePagination.js # 分页逻辑封装
│   │   └── useTable.js      # 表格逻辑封装
│   ├── layouts/              # 布局组件
│   │   ├── MainLayout.vue   # 主布局
│   │   └── components/      # 布局子组件
│   │       ├── Sidebar.vue      # 侧边栏
│   │       ├── SidebarItem.vue  # 菜单项
│   │       ├── AppHeader.vue    # 顶部导航
│   │       ├── Breadcrumb.vue   # 面包屑
│   │       ├── TagsView.vue     # 标签页
│   │       └── SearchDialog.vue # 搜索对话框
│   ├── router/               # 路由配置
│   │   └── index.js         # 路由定义和守卫
│   ├── stores/               # Pinia状态管理
│   │   ├── index.js         # Store统一导出
│   │   ├── user.js          # 用户状态
│   │   └── app.js           # 应用状态
│   ├── styles/               # 全局样式
│   │   ├── index.scss       # 样式入口
│   │   └── variables.scss   # SCSS变量
│   ├── utils/                # 工具函数
│   │   ├── index.js         # 通用工具函数
│   │   └── request.js       # Axios封装
│   ├── views/                # 页面视图
│   │   ├── auth/            # 认证页面
│   │   │   ├── Login.vue
│   │   │   └── Register.vue
│   │   ├── dashboard/       # 数据看板
│   │   │   ├── Index.vue
│   │   │   └── components/  # 看板组件
│   │   ├── seed/            # 种子管理
│   │   │   ├── List.vue
│   │   │   ├── Inventory.vue
│   │   │   ├── Trace.vue
│   │   │   └── components/
│   │   ├── field/           # 田地管理
│   │   │   ├── List.vue
│   │   │   ├── Map.vue
│   │   │   └── Planting.vue
│   │   ├── nursery/         # 育苗管理
│   │   │   ├── List.vue
│   │   │   ├── Monitor.vue
│   │   │   └── Growth.vue
│   │   ├── material/        # 农资管理
│   │   │   ├── List.vue
│   │   │   ├── Inventory.vue
│   │   │   ├── Usage.vue
│   │   │   └── Effect.vue
│   │   ├── farming/         # 农事记录
│   │   │   ├── List.vue
│   │   │   ├── Calendar.vue
│   │   │   └── Statistics.vue
│   │   ├── warning/         # 预警系统
│   │   │   ├── List.vue
│   │   │   ├── Settings.vue
│   │   │   └── History.vue
│   │   ├── user/            # 用户中心
│   │   │   ├── Profile.vue
│   │   │   ├── Password.vue
│   │   │   ├── Manage.vue
│   │   │   └── Logs.vue
│   │   ├── trace/           # 追溯查询
│   │   │   └── PublicQuery.vue
│   │   └── error/           # 错误页面
│   │       └── 404.vue
│   ├── App.vue              # 根组件
│   └── main.js              # 应用入口
├── .env.development         # 开发环境配置
├── .env.production          # 生产环境配置
├── .eslintrc.json          # ESLint配置
├── .gitignore              # Git忽略文件
├── index.html              # HTML入口
├── package.json            # 项目依赖
├── README.md               # 项目说明
├── STRUCTURE.md            # 本文件
└── vite.config.js          # Vite配置
```

## 技术栈说明

- **Vue 3.4+**: 使用 Composition API + `<script setup>` 语法
- **Vite 5.x**: 快速构建工具
- **Element Plus 2.6+**: UI组件库
- **Pinia 2.x**: 状态管理
- **Vue Router 4.x**: 路由管理
- **Axios**: HTTP客户端
- **ECharts 5.x**: 数据可视化
- **高德地图 API**: 地图服务
- **SCSS**: CSS预处理器

## 开发规范

### 文件命名

- 组件文件: PascalCase (如: `SeedList.vue`)
- JS/TS文件: camelCase (如: `useLoading.js`)
- 样式文件: 与组件同名 (如: `SeedList.vue` 对应 `SeedList.scss`)

### 代码规范

- 使用 Composition API
- 使用 `<script setup>` 语法
- 组件名使用多单词命名（避免与HTML标签冲突）
- Props 必须定义类型和默认值
- 复杂逻辑抽取为 composables

### 注释规范

- 文件头部添加功能说明
- 复杂函数添加 JSDoc 注释
- 重要逻辑添加行内注释
