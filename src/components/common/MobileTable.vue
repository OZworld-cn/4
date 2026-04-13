<template>
  <!-- 移动端适配表格组件 -->
  <div class="mobile-table-wrapper">
    <!-- PC端：普通表格 -->
    <el-table
      v-if="!isMobile"
      :data="data"
      v-loading="loading"
      stripe
      border
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <slot name="columns" />
    </el-table>

    <!-- 移动端：卡片式列表 -->
    <div v-else class="mobile-card-list">
      <div v-if="!data || data.length === 0" class="empty-state">
        <el-empty description="暂无数据" />
      </div>

      <div
        v-for="(row, index) in data"
        :key="row.id || index"
        class="mobile-card-item"
        @click="handleRowClick(row)"
      >
        <div class="card-header">
          <slot name="mobile-title" :row="row">
            <span class="title">{{ row.name || row.variety || '未命名' }}</span>
          </slot>
          <slot name="mobile-badge" :row="row">
            <el-tag v-if="row.status" size="small" :type="getStatusType(row.status)">
              {{ row.status }}
            </el-tag>
          </slot>
        </div>

        <div class="card-body">
          <slot name="mobile-content" :row="row">
            <div v-for="(value, key) in displayFields" :key="key" class="info-row">
              <span class="label">{{ value }}：</span>
              <span class="value">{{ row[key] || '-' }}</span>
            </div>
          </slot>
        </div>

        <div class="card-footer">
          <slot name="mobile-actions" :row="row">
            <el-button link type="primary" @click.stop="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" @click.stop="handleDelete(row)">删除</el-button>
          </slot>
        </div>
      </div>

      <!-- 加载更多 -->
      <div v-if="hasMore" class="load-more">
        <el-button :loading="loadingMore" @click="handleLoadMore">
          {{ loadingMore ? '加载中...' : '加载更多' }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * MobileTable.vue - 移动端适配表格组件
 * PC端显示普通表格，移动端显示卡片列表
 */
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'

const props = defineProps({
  data: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  displayFields: { type: Object, default: () => ({}) },
  hasMore: { type: Boolean, default: false },
  loadingMore: { type: Boolean, default: false }
})

const emit = defineEmits([
  'selection-change',
  'row-click',
  'edit',
  'delete',
  'load-more'
])

const appStore = useAppStore()
const isMobile = computed(() => appStore.isMobile)

const handleSelectionChange = (selection) => {
  emit('selection-change', selection)
}

const handleRowClick = (row) => {
  emit('row-click', row)
}

const handleEdit = (row) => {
  emit('edit', row)
}

const handleDelete = (row) => {
  emit('delete', row)
}

const handleLoadMore = () => {
  emit('load-more')
}

const getStatusType = (status) => {
  const map = {
    'ACTIVE': 'success',
    'INACTIVE': 'info',
    'WARNING': 'warning',
    'ERROR': 'danger'
  }
  return map[status] || 'info'
}
</script>

<style lang="scss" scoped>
.mobile-table-wrapper {
  .mobile-card-list {
    .mobile-card-item {
      background: white;
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

      &:active {
        background: $bg-base;
      }

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
        padding-bottom: 12px;
        border-bottom: 1px solid $border-lighter;

        .title {
          font-size: 16px;
          font-weight: 500;
          color: $text-primary;
        }
      }

      .card-body {
        .info-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 14px;

          .label {
            color: $text-secondary;
          }

          .value {
            color: $text-primary;
            font-weight: 500;
          }

          &:last-child {
            margin-bottom: 0;
          }
        }
      }

      .card-footer {
        display: flex;
        gap: 16px;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid $border-lighter;
      }
    }

    .load-more {
      text-align: center;
      padding: 20px;

      .el-button {
        width: 100%;
      }
    }

    .empty-state {
      padding: 40px 0;
    }
  }
}
</style>
