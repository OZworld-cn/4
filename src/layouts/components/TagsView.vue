<template>
  <!-- 标签页导航组件 -->
  <div class="tags-view-container">
    <div class="tags-view-wrapper" ref="tagsWrapper">
      <router-link
        v-for="tag in visitedViews"
        :key="tag.path"
        :to="{ path: tag.path, query: tag.query, fullPath: tag.fullPath }"
        class="tags-view-item"
        :class="{ active: isActive(tag) }"
        @contextmenu.prevent="openMenu(tag, $event)"
      >
        <span class="tag-title">{{ tag.title }}</span>
        <el-icon
          v-if="!isAffix(tag)"
          class="close-icon"
          @click.prevent.stop="closeSelectedTag(tag)"
        >
          <Close />
        </el-icon>
      </router-link>
    </div>

    <!-- 右键菜单 -->
    <ul
      v-show="visible"
      :style="{ left: left + 'px', top: top + 'px' }"
      class="contextmenu"
    >
      <li @click="refreshSelectedTag(selectedTag)">刷新页面</li>
      <li v-if="!isAffix(selectedTag)" @click="closeSelectedTag(selectedTag)">关闭当前</li>
      <li @click="closeOthersTags">关闭其他</li>
      <li @click="closeAllTags(selectedTag)">关闭全部</li>
    </ul>
  </div>
</template>

<script setup>
/**
 * TagsView.vue - 标签页导航组件
 * 功能：
 * 1. 记录访问过的页面
 * 2. 快速切换标签
 * 3. 右键菜单操作（刷新、关闭等）
 */
import { ref, watch, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const visitedViews = ref([])
const visible = ref(false)
const top = ref(0)
const left = ref(0)
const selectedTag = ref({})
const tagsWrapper = ref(null)

// 判断标签是否激活
const isActive = (tag) => {
  return tag.path === route.path
}

// 判断是否为固定标签
const isAffix = (tag) => {
  return tag.meta && tag.meta.affix
}

// 添加标签
const addView = (view) => {
  if (visitedViews.value.some(v => v.path === view.path)) {
    return
  }
  visitedViews.value.push({
    name: view.name,
    path: view.path,
    title: view.meta.title || 'no-name',
    query: view.query,
    fullPath: view.fullPath,
    meta: { ...view.meta }
  })
}

// 关闭标签
const closeSelectedTag = (view) => {
  const index = visitedViews.value.findIndex(v => v.path === view.path)
  visitedViews.value.splice(index, 1)

  if (isActive(view)) {
    toLastView()
  }
}

// 关闭其他标签
const closeOthersTags = () => {
  visitedViews.value = visitedViews.value.filter(v => {
    return v.path === selectedTag.value.path || v.meta.affix
  })
}

// 关闭所有标签
const closeAllTags = (view) => {
  visitedViews.value = visitedViews.value.filter(v => v.meta.affix)
  if (visitedViews.value.length === 0) {
    router.push('/')
  } else if (isActive(view)) {
    toLastView()
  }
}

// 刷新标签
const refreshSelectedTag = (view) => {
  router.replace({
    path: '/redirect' + view.fullPath
  })
}

// 跳转到最后一个标签
const toLastView = () => {
  const latestView = visitedViews.value.slice(-1)[0]
  if (latestView) {
    router.push(latestView.fullPath)
  } else {
    router.push('/')
  }
}

// 打开右键菜单
const openMenu = (tag, e) => {
  const menuMinWidth = 105
  const offsetLeft = tagsWrapper.value.getBoundingClientRect().left
  const offsetWidth = tagsWrapper.value.offsetWidth
  const maxLeft = offsetWidth - menuMinWidth
  const menuLeft = e.clientX - offsetLeft + 15

  left.value = menuLeft > maxLeft ? maxLeft : menuLeft
  top.value = e.clientY
  visible.value = true
  selectedTag.value = tag
}

// 关闭右键菜单
const closeMenu = () => {
  visible.value = false
}

// 监听路由变化
watch(
  () => route.path,
  () => {
    addView(route)
  },
  { immediate: true }
)

// 监听菜单显示状态
watch(visible, (value) => {
  if (value) {
    document.body.addEventListener('click', closeMenu)
  } else {
    document.body.removeEventListener('click', closeMenu)
  }
})

onMounted(() => {
  addView(route)
})
</script>

<style lang="scss" scoped>
.tags-view-container {
  height: 40px;
  width: 100%;
  background: $bg-white;
  border-bottom: 1px solid $border-lighter;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05);

  .tags-view-wrapper {
    height: 100%;
    display: flex;
    align-items: center;
    padding: 0 10px;
    overflow-x: auto;

    .tags-view-item {
      display: inline-flex;
      align-items: center;
      height: 28px;
      line-height: 28px;
      padding: 0 12px;
      margin-right: 5px;
      border: 1px solid $border-lighter;
      border-radius: 3px;
      background: $bg-white;
      color: $text-regular;
      font-size: 12px;
      text-decoration: none;
      transition: all 0.3s;
      white-space: nowrap;

      &:hover {
        color: $primary;
      }

      &.active {
        background-color: rgba($primary, 0.1);
        border-color: $primary;
        color: $primary;

        &::before {
          content: '';
          background: $primary;
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-right: 6px;
        }
      }

      .close-icon {
        margin-left: 6px;
        width: 14px;
        height: 14px;
        border-radius: 50%;

        &:hover {
          background: $danger;
          color: white;
        }
      }
    }
  }

  .contextmenu {
    position: absolute;
    z-index: 3000;
    list-style-type: none;
    padding: 5px 0;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 400;
    color: $text-regular;
    background: $bg-white;
    box-shadow: $box-shadow-dark;

    li {
      margin: 0;
      padding: 7px 16px;
      cursor: pointer;

      &:hover {
        background: $bg-base;
        color: $primary;
      }
    }
  }
}
</style>
