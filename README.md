# 智能种植管理系统前端

> 基于 Vue 3 + Vite + Element Plus 开发的现代化农业管理平台

## 项目介绍

智能种植管理系统是一个面向个体农户的全流程数字化种植管理平台，提供从育苗到收获的完整管理功能。

### 技术栈

- **前端框架**: Vue 3.4+ (Composition API)
- **构建工具**: Vite 5.x
- **UI组件库**: Element Plus 2.6+
- **状态管理**: Pinia 2.x + Pinia Persistedstate
- **路由**: Vue Router 4.x
- **HTTP客户端**: Axios
- **图表**: ECharts 5.x
- **地图**: 高德地图 API 2.0
- **代码规范**: ESLint

### 功能模块

1. **用户管理** - JWT认证、角色权限控制
2. **种子管理** - 品种管理、库存预警、二维码追溯
3. **田地管理** - 高德地图圈地、种植记录
4. **育苗管理** - 批次管理、温湿度监控、MQTT数据同步
5. **农资管理** - 农药肥料库存、过期预警、效果对比
6. **农事记录** - 施肥除草除虫等记录、图片上传
7. **预警系统** - 虫害灾害预警、短信邮件通知
8. **二维码追溯** - 农产品全流程追溯查询

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0 或 yarn >= 1.22.0

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 配置环境变量

复制 `.env.development` 为 `.env.local` 并修改配置：

```env
# 后端API地址
VITE_API_BASE_URL=http://localhost:8080/api

# 高德地图Key（必须配置）
VITE_AMAP_KEY=您的高德地图Key
VITE_AMAP_SECURITY_CODE=您的安全密钥
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产环境

```bash
npm run build
```

构建后的文件在 `dist` 目录

## 项目结构

```
src/
├── api/              # API接口定义
│   ├── auth.js       # 认证相关
│   ├── seed.js       # 种子管理
│   ├── field.js      # 田地管理
│   ├── nursery.js    # 育苗管理
│   ├── material.js   # 农资管理
│   ├── farming.js    # 农事记录
│   ├── warning.js    # 预警系统
│   ├── user.js       # 用户管理
│   └── trace.js      # 追溯系统
├── components/       # 公共组件
├── layouts/          # 布局组件
│   ├── MainLayout.vue
│   └── components/
├── router/           # 路由配置
├── stores/           # Pinia状态管理
├── styles/           # 全局样式
├── utils/            # 工具函数
│   └── request.js    # Axios封装
├── views/            # 页面视图
│   ├── auth/         # 认证页面
│   ├── dashboard/    # 数据看板
│   ├── seed/         # 种子管理
│   ├── field/        # 田地管理
│   ├── nursery/      # 育苗管理
│   ├── material/     # 农资管理
│   ├── farming/      # 农事记录
│   ├── warning/      # 预警系统
│   ├── user/         # 用户中心
│   └── trace/        # 追溯查询
├── App.vue
└── main.js
```

## 后端接口

本项目需要配合后端服务使用，后端项目地址：
https://github.com/OZworld-cn/3

### 默认账号

- 管理员：admin / admin123
- 操作员：operator / 123456

## 高德地图配置

1. 访问 [高德开放平台](https://lbs.amap.com/)
2. 注册账号并创建应用
3. 申请 Web端(JS API) Key
4. 配置安全密钥
5. 在 `.env.local` 中填入 Key 和 Security Code

## 开发规范

### 代码风格

- 使用 Composition API + `<script setup>` 语法
- 组件名使用 PascalCase
- 变量名使用 camelCase
- 常量使用 UPPER_SNAKE_CASE

### 注释规范

- 文件头部添加功能说明注释
- 复杂逻辑添加行内注释
- 组件 Props 添加类型和说明

### Git提交规范

```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式（不影响代码运行的变动）
refactor: 重构
test: 增加测试
chore: 构建过程或辅助工具的变动
```

## 浏览器支持

- Chrome >= 90
- Firefox >= 88
- Safari >= 14
- Edge >= 90

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎提交 Issue 或 Pull Request。
