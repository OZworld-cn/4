<template>
  <!-- 递归菜单项组件：支持多级嵌套菜单 -->
  <div v-if="!item.meta || !item.meta.hidden" class="menu-item-wrapper">
    <!-- 无子菜单的菜单项 -->
    <template v-if="!hasChildren">
      <el-menu-item :index="resolvePath(item.path)">
        <el-icon v-if="item.meta && item.meta.icon">
          <component :is="item.meta.icon" />
        </el-icon>
        <template #title>
          <span>{{ item.meta ? item.meta.title : item.name }}</span>
        </template>
      </el-menu-item>
    </template>

    <!-- 有子菜单的菜单项 -->
    <el-sub-menu v-else :index="resolvePath(item.path)">
      <template #title>
        <el-icon v-if="item.meta && item.meta.icon">
          <component :is="item.meta.icon" />
        </el-icon>
        <span>{{ item.meta ? item.meta.title : item.name }}</span>
      </template>

      <!-- 递归渲染子菜单 -->
      <SidebarItem
        v-for="child in item.children"
        :key="child.path"
        :item="child"
        :base-path="resolvePath(child.path)"
      />
    </el-sub-menu>
  </div>
</template>

<script setup>
/**
 * SidebarItem.vue - 递归菜单项组件
 * 功能：递归渲染多级菜单结构
 */
import { computed } from 'vue'
import path from 'path-browserify'

const props = defineProps({
  // 路由配置对象
  item: {
    type: Object,
    required: true
  },
  // 基础路径
  basePath: {
    type: String,
    default: ''
  }
})

// 判断是否有可见的子菜单
const hasChildren = computed(() => {
  const children = props.item.children
  if (!children) return false

  // 过滤掉隐藏的子菜单
  const visibleChildren = children.filter(child => {
    return !child.meta || !child.meta.hidden
  })

  return visibleChildren.length > 0
})

// 解析完整路径
const resolvePath = (routePath) => {
  if (routePath.startsWith('/')) {
    return routePath
  }
  return path.resolve(props.basePath, routePath)
}
</script>

<style lang="scss" scoped>
.menu-item-wrapper {
  :deep(.el-menu-item) {
    .el-icon {
      margin-right: 8px;
      font-size: 18px;
    }
  }

  :deep(.el-sub-menu__title) {
    .el-icon {
      margin-right: 8px;
      font-size: 18px;
    }
  }
}
</style>
