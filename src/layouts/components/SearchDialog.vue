<template>
  <!-- 全局搜索对话框 -->
  <el-dialog
    v-model="visible"
    width="600px"
    :show-close="false"
    class="search-dialog"
    @open="handleOpen"
    @close="handleClose"
  >
    <el-input
      ref="searchInput"
      v-model="searchText"
      placeholder="搜索菜单、功能..."
      size="large"
      clearable
      @input="handleSearch"
    >
      <template #prefix>
        <el-icon><Search /></el-icon>
      </template>
    </el-input>

    <div class="search-results" v-if="searchResults.length > 0">
      <div class="result-title">搜索结果</div>
      <div
        v-for="item in searchResults"
        :key="item.path"
        class="result-item"
        @click="handleSelect(item)"
      >
        <el-icon><component :is="item.icon || 'Document'" /></el-icon>
        <div class="result-info">
          <div class="result-name">{{ item.title }}</div>
          <div class="result-path">{{ item.path }}</div>
        </div>
        <el-icon class="enter-icon"><ArrowRight /></el-icon>
      </div>
    </div>

    <div class="search-empty" v-else-if="searchText">
      <el-icon><Search /></el-icon>
      <span>未找到相关结果</span>
    </div>

    <div class="search-tips" v-else>
      <div class="tip-title">快捷键</div>
      <div class="tip-item">
        <kbd>↑</kbd> <kbd>↓</kbd> 选择
      </div>
      <div class="tip-item">
        <kbd>Enter</kbd> 确认
      </div>
      <div class="tip-item">
        <kbd>Esc</kbd> 关闭
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
/**
 * SearchDialog.vue - 全局搜索对话框
 * 功能：快速搜索并跳转到系统功能页面
 */
import { ref, computed, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { asyncRoutes } from '@/router'

const props = defineProps({
  modelValue: Boolean
})

const emit = defineEmits(['update:modelValue'])

const router = useRouter()
const searchInput = ref(null)
const searchText = ref('')

// 计算属性：控制对话框显示
const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

// 扁平化路由数据用于搜索
const flatRoutes = computed(() => {
  const routes = []

  const flatten = (items, parentPath = '') => {
    items.forEach(item => {
      if (item.meta && item.meta.title && !item.meta.hidden) {
        routes.push({
          path: item.path.startsWith('/') ? item.path : `${parentPath}/${item.path}`,
          title: item.meta.title,
          icon: item.meta.icon,
          fullPath: item.path
        })
      }
      if (item.children) {
        flatten(item.children, item.path)
      }
    })
  }

  flatten(asyncRoutes)
  return routes
})

// 搜索结果
const searchResults = computed(() => {
  if (!searchText.value) return []

  const keyword = searchText.value.toLowerCase()
  return flatRoutes.value.filter(item => 
    item.title.toLowerCase().includes(keyword) ||
    item.path.toLowerCase().includes(keyword)
  ).slice(0, 8)
})

// 处理搜索
const handleSearch = () => {
  // 可以添加防抖逻辑
}

// 选择结果
const handleSelect = (item) => {
  router.push(item.path)
  visible.value = false
  searchText.value = ''
}

// 打开对话框
const handleOpen = () => {
  nextTick(() => {
    searchInput.value?.focus()
  })
}

// 关闭对话框
const handleClose = () => {
  searchText.value = ''
}
</script>

<style lang="scss" scoped>
.search-dialog {
  :deep(.el-dialog__header) {
    display: none;
  }

  :deep(.el-dialog__body) {
    padding: 20px;
  }

  .search-results {
    margin-top: 15px;
    max-height: 400px;
    overflow-y: auto;

    .result-title {
      font-size: 12px;
      color: $text-secondary;
      margin-bottom: 10px;
      padding: 0 10px;
    }

    .result-item {
      display: flex;
      align-items: center;
      padding: 12px;
      border-radius: 6px;
      cursor: pointer;
      transition: background 0.2s;

      &:hover {
        background: $bg-base;

        .enter-icon {
          opacity: 1;
        }
      }

      .el-icon {
        font-size: 18px;
        color: $text-secondary;
        margin-right: 12px;
      }

      .result-info {
        flex: 1;

        .result-name {
          font-size: 14px;
          color: $text-primary;
          margin-bottom: 2px;
        }

        .result-path {
          font-size: 12px;
          color: $text-secondary;
        }
      }

      .enter-icon {
        opacity: 0;
        transition: opacity 0.2s;
        color: $primary;
      }
    }
  }

  .search-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 0;
    color: $text-secondary;

    .el-icon {
      font-size: 48px;
      margin-bottom: 10px;
    }
  }

  .search-tips {
    margin-top: 20px;
    padding: 15px;
    background: $bg-base;
    border-radius: 6px;

    .tip-title {
      font-size: 12px;
      color: $text-secondary;
      margin-bottom: 10px;
    }

    .tip-item {
      font-size: 13px;
      color: $text-regular;
      margin-bottom: 8px;

      kbd {
        display: inline-block;
        padding: 2px 8px;
        background: white;
        border: 1px solid $border-base;
        border-radius: 3px;
        font-family: monospace;
        margin: 0 2px;
      }
    }
  }
}
</style>
