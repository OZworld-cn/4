# 响应式设计说明

本项目采用移动端优先的响应式设计策略，完美适配PC端和移动端。

## 断点设计

| 断点 | 尺寸 | 设备类型 |
|------|------|---------|
| xs | < 768px | 手机 |
| sm | ≥ 768px | 平板 |
| md | ≥ 992px | 小型桌面 |
| lg | ≥ 1200px | 桌面 |
| xl | ≥ 1920px | 大屏桌面 |

## 响应式特性

### 1. 布局自适应

#### PC端 (≥ 992px)
- 侧边栏展开显示 (220px)
- 顶部导航固定
- 多列布局
- 表格完整显示

#### 平板端 (768px - 991px)
- 侧边栏自动折叠 (64px)
- 内容区域自适应
- 表格横向滚动

#### 手机端 (< 768px)
- 侧边栏变为抽屉式菜单
- 点击汉堡按钮展开/收起
- 单列布局
- 卡片式展示
- 底部固定导航（可选）

### 2. 组件响应式

#### 表格
- PC: 完整表格，所有列显示
- 平板: 横向滚动，固定操作列
- 手机: 卡片式列表或横向滚动

#### 表单
- PC: 多列布局 (el-row/el-col)
- 手机: 单列堆叠

#### 图表
- 自动调整大小
- 手机端简化显示

#### 地图
- 全屏显示
- 支持手势操作
- 手机端优化控件

### 3. 交互适配

#### PC端
- 鼠标悬停效果
- 右键菜单
- 快捷键支持

#### 移动端
- 触摸滑动
- 下拉刷新
- 上拉加载
- 手势返回

## 实现代码示例

### 布局响应式

```vue
<template>
  <!-- 侧边栏 -->
  <aside 
    class="sidebar" 
    :class="{ 
      'is-collapsed': sidebarCollapsed, 
      'is-mobile': isMobile,
      'is-opened': sidebarOpened 
    }"
  >
    <!-- 侧边栏内容 -->
  </aside>

  <!-- 主内容区 -->
  <main :style="{ marginLeft: sidebarWidth }">
    <!-- 内容 -->
  </main>
</template>
```

### 表格响应式

```vue
<el-table
  :data="tableData"
  stripe
  border
  style="width: 100%"
>
  <!-- PC端显示所有列 -->
  <el-table-column prop="name" label="名称" min-width="120" />

  <!-- 小屏幕隐藏次要列 -->
  <el-table-column 
    prop="description" 
    label="描述" 
    min-width="200"
    class-name="hidden-xs-only"
  />

  <!-- 操作列固定右侧 -->
  <el-table-column label="操作" width="150" fixed="right">
    <!-- ... -->
  </el-table-column>
</el-table>
```

### 网格布局响应式

```vue
<el-row :gutter="20">
  <!-- 手机端：1列，平板：2列，桌面：4列 -->
  <el-col :xs="24" :sm="12" :md="6">
    <StatCard />
  </el-col>
  <el-col :xs="24" :sm="12" :md="6">
    <StatCard />
  </el-col>
  <el-col :xs="24" :sm="12" :md="6">
    <StatCard />
  </el-col>
  <el-col :xs="24" :sm="12" :md="6">
    <StatCard />
  </el-col>
</el-row>
```

### 样式响应式

```scss
// 变量定义
$breakpoints: (
  'xs': 480px,
  'sm': 768px,
  'md': 992px,
  'lg': 1200px,
  'xl': 1920px
);

// 响应式混入
@mixin respond-to($breakpoint) {
  @media screen and (max-width: map-get($breakpoints, $breakpoint)) {
    @content;
  }
}

// 使用示例
.card {
  padding: 20px;

  @include respond-to('sm') {
    padding: 12px;
  }
}
```

## 移动端优化

### 1. 触摸优化
- 按钮最小点击区域 44x44px
- 增加触摸反馈
- 禁用悬停效果

### 2. 性能优化
- 图片懒加载
- 虚拟滚动（长列表）
- 减少动画效果

### 3. 输入优化
- 数字键盘（number类型）
- 日期选择器适配
- 搜索框自动聚焦

### 4. 导航优化
- 抽屉式侧边栏
- 底部标签栏（可选）
- 返回顶部按钮

## 测试方法

### 1. 浏览器开发者工具
- Chrome DevTools Device Mode
- 选择不同设备尺寸测试
- 模拟触摸事件

### 2. 真机测试
```bash
# 启动开发服务器，支持局域网访问
npm run dev -- --host

# 手机访问
# http://你的IP:3000
```

### 3. 常用测试尺寸
- iPhone SE: 375x667
- iPhone 12: 390x844
- iPad: 768x1024
- iPad Pro: 1024x1366

## 最佳实践

1. **移动优先**: 先设计移动端，再适配大屏
2. **弹性布局**: 使用 flexbox 和 grid
3. **相对单位**: 使用 rem、em、%、vw/vh
4. **图片适配**: 使用 max-width: 100%
5. **字体适配**: 使用 rem 或 viewport 单位
6. **测试覆盖**: 多种设备和浏览器测试
