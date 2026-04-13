# 移动端响应式演示

## 响应式效果预览

### PC端效果 (≥ 992px)
- 侧边栏展开显示 (220px)
- 顶部导航 + 标签页
- 多列网格布局
- 完整表格显示

### 平板端效果 (768px - 991px)
- 侧边栏自动折叠 (64px)
- 图标菜单
- 内容区域自适应

### 手机端效果 (< 768px)
- 抽屉式侧边栏（点击汉堡按钮展开）
- 底部快捷导航栏
- 卡片式列表替代表格
- 全屏对话框
- 触摸优化（44px最小点击区域）

## 测试方法

### 1. 浏览器开发者工具
```
1. 按 F12 打开开发者工具
2. 点击设备模拟按钮（或按 Ctrl+Shift+M）
3. 选择设备类型：
   - iPhone SE (375x667)
   - iPhone 12 (390x844)
   - iPad (768x1024)
   - Desktop (1920x1080)
```

### 2. 真机测试
```bash
# 启动开发服务器，支持局域网访问
npm run dev -- --host

# 手机连接同一WiFi，访问：
# http://你的电脑IP:3000
```

### 3. 常用测试场景
- [x] 侧边栏展开/收起
- [x] 表格横向滚动
- [x] 地图手势操作
- [x] 表单输入
- [x] 对话框显示
- [x] 底部导航切换

## 移动端优化特性

### 触摸优化
- 按钮最小 44x44px 点击区域
- 移除点击高亮效果
- 触摸反馈动画

### 性能优化
- 图片懒加载
- 虚拟滚动（长列表）
- 减少复杂动画

### 输入优化
- 数字键盘（number类型）
- 日期选择器适配
- 搜索框自动聚焦

### 安全区域适配
- iPhone X+ 刘海屏适配
- 底部安全区域处理
- 横屏模式优化

## 响应式断点

```scss
// 变量定义
$breakpoints: (
  'xs': 480px,    // 超小屏手机
  'sm': 768px,    // 平板
  'md': 992px,    // 小型桌面
  'lg': 1200px,   // 桌面
  'xl': 1920px    // 大屏桌面
);
```

## 使用示例

### 网格布局
```vue
<el-row :gutter="20">
  <!-- 手机1列 / 平板2列 / 桌面4列 -->
  <el-col :xs="24" :sm="12" :md="6">
    <StatCard />
  </el-col>
</el-row>
```

### 隐藏显示
```vue
<!-- 手机隐藏，平板及以上显示 -->
<div class="hidden-xs-only">PC端内容</div>

<!-- 手机显示，平板及以上隐藏 -->
<div class="hidden-sm-and-up">移动端内容</div>
```

### 移动端表格
```vue
<MobileTable
  :data="tableData"
  :displayFields="{ stock: '库存', supplier: '供应商' }"
  @edit="handleEdit"
  @delete="handleDelete"
>
  <!-- PC端表格列 -->
  <template #columns>
    <el-table-column prop="name" label="名称" />
    <el-table-column prop="stock" label="库存" />
  </template>

  <!-- 移动端自定义标题 -->
  <template #mobile-title="{ row }">
    <span>{{ row.variety }}</span>
  </template>
</MobileTable>
```
