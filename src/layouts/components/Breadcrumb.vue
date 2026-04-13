<template>
  <!-- 面包屑导航组件 -->
  <el-breadcrumb class="breadcrumb" separator="/">
    <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="item.path">
      <span
        v-if="index === breadcrumbs.length - 1 || !item.redirect"
        class="no-redirect"
      >
        {{ item.meta.title }}
      </span>
      <a v-else @click.prevent="handleLink(item)">
        {{ item.meta.title }}
      </a>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup>
/**
 * Breadcrumb.vue - 面包屑导航组件
 * 功能：根据当前路由自动生成面包屑导航
 */
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const breadcrumbs = ref([])

/**
 * 获取面包屑数据
 */
const getBreadcrumbs = () => {
  const matched = route.matched.filter(item => item.meta && item.meta.title)

  breadcrumbs.value = matched.map(item => {
    return {
      path: item.path,
      meta: item.meta,
      redirect: item.redirect
    }
  })
}

/**
 * 处理面包屑点击
 */
const handleLink = (item) => {
  const { redirect, path } = item
  if (redirect) {
    router.push(redirect)
  } else {
    router.push(path)
  }
}

// 监听路由变化
watch(
  () => route.path,
  () => {
    getBreadcrumbs()
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.breadcrumb {
  .no-redirect {
    color: $text-secondary;
    cursor: default;
  }

  a {
    color: $text-regular;
    cursor: pointer;

    &:hover {
      color: $primary;
    }
  }
}
</style>
