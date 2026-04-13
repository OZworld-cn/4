# 快速开始指南

## 环境准备

### 1. 安装 Node.js

确保您的系统已安装 Node.js 18.0.0 或更高版本。

```bash
# 检查 Node.js 版本
node -v

# 检查 npm 版本
npm -v
```

### 2. 克隆项目

```bash
git clone <repository-url>
cd smart-farming-frontend
```

### 3. 安装依赖

```bash
npm install
```

或

```bash
yarn install
```

## 配置环境变量

### 1. 复制环境配置文件

```bash
cp .env.development .env.local
```

### 2. 修改配置

编辑 `.env.local` 文件：

```env
# API 基础地址（根据您的后端地址修改）
VITE_API_BASE_URL=http://localhost:8080/api

# 高德地图 Key（必须配置，用于地图功能）
# 申请地址：https://lbs.amap.com/
VITE_AMAP_KEY=您的高德地图Key
VITE_AMAP_SECURITY_CODE=您的安全密钥
```

## 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 构建生产环境

```bash
npm run build
```

构建后的文件位于 `dist` 目录。

## 后端服务配置

本项目需要配合后端服务使用：

1. 后端项目地址：https://github.com/OZworld-cn/3
2. 确保后端服务已启动并运行在配置的 API 地址上
3. 默认账号：
   - 管理员：admin / admin123
   - 操作员：operator / 123456

## 常见问题

### 1. 高德地图无法显示

- 检查 `VITE_AMAP_KEY` 和 `VITE_AMAP_SECURITY_CODE` 是否正确配置
- 确保高德 Key 已开通 Web端(JS API) 服务
- 检查安全密钥是否正确

### 2. API 请求失败

- 检查后端服务是否正常运行
- 检查 `VITE_API_BASE_URL` 配置是否正确
- 检查是否存在跨域问题（开发环境已配置代理）

### 3. 依赖安装失败

```bash
# 清除缓存后重试
npm cache clean --force
rm -rf node_modules
rm package-lock.json
npm install
```

## 功能模块说明

| 模块 | 功能 | 状态 |
|------|------|------|
| 用户管理 | 登录、注册、权限控制 | ✅ 完整 |
| 种子管理 | 品种管理、库存预警、二维码追溯 | ✅ 完整 |
| 田地管理 | 高德地图圈地、种植记录 | ✅ 完整 |
| 育苗管理 | 批次管理、环境监控 | 🚧 框架 |
| 农资管理 | 农药肥料库存、过期预警 | ✅ 完整 |
| 农事记录 | 施肥除草除虫记录 | 🚧 框架 |
| 预警系统 | 虫害灾害预警、通知 | 🚧 框架 |
| 二维码追溯 | 产品全生命周期追溯 | ✅ 完整 |

## 开发建议

1. **代码风格**: 使用 VS Code + ESLint 插件保持代码规范
2. **组件开发**: 参考已有组件的写法，保持风格一致
3. **API 调用**: 统一使用 `src/api` 下的接口方法
4. **状态管理**: 使用 Pinia 管理全局状态
5. **样式编写**: 使用 SCSS，变量定义在 `variables.scss`

## 联系方式

如有问题，请提交 Issue 或联系项目维护者。
