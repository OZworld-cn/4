<template>
  <div class="material-inventory-page">
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stat-row">
      <el-col :xs="24" :sm="12" :md="8">
        <div class="stat-card warning">
          <div class="stat-icon">
            <el-icon :size="32"><Warning /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ warningStats.stockWarning }}</div>
            <div class="stat-label">库存不足</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8">
        <div class="stat-card danger">
          <div class="stat-icon">
            <el-icon :size="32"><Timer /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ warningStats.expiryWarning }}</div>
            <div class="stat-label">即将过期</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8">
        <div class="stat-card info">
          <div class="stat-icon">
            <el-icon :size="32"><FirstAidKit /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ warningStats.total }}</div>
            <div class="stat-label">农资总数</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 库存预警列表 -->
    <div class="card">
      <div class="card-header">
        <h3>
          <el-icon><Warning /></el-icon>
          库存预警清单
        </h3>
        <el-radio-group v-model="warningType" size="small" @change="handleTypeChange">
          <el-radio-button label="stock">库存不足</el-radio-button>
          <el-radio-button label="expiry">即将过期</el-radio-button>
        </el-radio-group>
      </div>

      <el-table :data="warningList" v-loading="loading" stripe border>
        <el-table-column type="index" width="50" />
        <el-table-column prop="name" label="农资名称" min-width="120" />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="row.type === 'PESTICIDE' ? 'danger' : 'success'">
              {{ row.type === 'PESTICIDE' ? '农药' : '肥料' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="category" label="类别" width="100" />
        <el-table-column prop="stock" label="当前库存" width="120">
          <template #default="{ row }">
            <span class="text-danger">{{ row.stock }}{{ row.unit }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="warningThreshold" label="预警阈值" width="120">
          <template #default="{ row }">
            {{ row.warningThreshold }}{{ row.unit }}
          </template>
        </el-table-column>
        <el-table-column prop="expiryDate" label="有效期至" width="120" v-if="warningType === 'expiry'">
          <template #default="{ row }">
            <el-tag type="danger" v-if="isExpired(row.expiryDate)">已过期</el-tag>
            <span v-else>{{ formatDate(row.expiryDate) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handlePurchase(row)">采购入库</el-button>
            <el-button link type="primary" @click="handleAdjust(row)">库存调整</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          layout="total, prev, pager, next"
          @current-change="handlePageChange"
        />
      </div>
    </div>

    <!-- 库存调整对话框 -->
    <el-dialog title="库存调整" v-model="adjustDialogVisible" width="400px">
      <el-form :model="adjustForm" :rules="adjustRules" ref="adjustFormRef" label-width="100px">
        <el-form-item label="当前库存">
          <el-input :model-value="currentMaterial.stock + currentMaterial.unit" disabled />
        </el-form-item>
        <el-form-item label="调整数量" prop="quantity">
          <el-input-number v-model="adjustForm.quantity" style="width: 100%" />
          <div class="form-tip">正数为入库，负数为出库</div>
        </el-form-item>
        <el-form-item label="调整原因" prop="reason">
          <el-input v-model="adjustForm.reason" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="adjustDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="submitAdjust">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
/**
 * MaterialInventory.vue - 农资库存预警页面
 * 功能：
 * 1. 展示库存不足和即将过期的农资
 * 2. 快速采购入库
 * 3. 库存调整
 */
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import dayjs from 'dayjs'
import { materialApi } from '@/api/material'

const loading = ref(false)
const warningType = ref('stock')
const warningList = ref([])
const warningStats = ref({ stockWarning: 0, expiryWarning: 0, total: 0 })

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 调整对话框
const adjustDialogVisible = ref(false)
const submitting = ref(false)
const currentMaterial = ref({})
const adjustForm = reactive({
  quantity: 0,
  reason: ''
})
const adjustRules = {
  quantity: [{ required: true, message: '请输入调整数量', trigger: 'blur' }],
  reason: [{ required: true, message: '请输入调整原因', trigger: 'blur' }]
}
const adjustFormRef = ref(null)

// 获取统计数据
const fetchStatistics = async () => {
  try {
    const res = await materialApi.getStatistics()
    warningStats.value = {
      stockWarning: res.stockWarningCount || 0,
      expiryWarning: res.expiryWarningCount || 0,
      total: res.total || 0
    }
  } catch (error) {
    console.error('获取统计失败:', error)
  }
}

// 获取预警列表
const fetchWarningList = async () => {
  loading.value = true
  try {
    let res
    if (warningType.value === 'stock') {
      res = await materialApi.getStockWarning({
        page: pagination.page,
        size: pagination.size
      })
    } else {
      res = await materialApi.getExpiryWarning(30)
    }
    warningList.value = res.records || res || []
    pagination.total = res.total || warningList.value.length
  } catch (error) {
    ElMessage.error('获取数据失败')
  } finally {
    loading.value = false
  }
}

// 类型切换
const handleTypeChange = () => {
  pagination.page = 1
  fetchWarningList()
}

// 判断是否过期
const isExpired = (date) => {
  return dayjs(date).isBefore(dayjs(), 'day')
}

// 格式化日期
const formatDate = (date) => {
  return date ? dayjs(date).format('YYYY-MM-DD') : '-'
}

// 采购入库
const handlePurchase = (row) => {
  // 跳转到采购入库页面或打开对话框
  ElMessage.info(`为 ${row.name} 采购入库`)
}

// 库存调整
const handleAdjust = (row) => {
  currentMaterial.value = row
  adjustForm.quantity = 0
  adjustForm.reason = ''
  adjustDialogVisible.value = true
}

// 提交调整
const submitAdjust = async () => {
  await adjustFormRef.value.validate()
  submitting.value = true

  try {
    await materialApi.updateStock(currentMaterial.value.id, {
      quantity: adjustForm.quantity,
      type: adjustForm.quantity > 0 ? 'PURCHASE' : 'USE',
      reason: adjustForm.reason
    })
    ElMessage.success('调整成功')
    adjustDialogVisible.value = false
    fetchWarningList()
    fetchStatistics()
  } catch (error) {
    ElMessage.error('调整失败')
  } finally {
    submitting.value = false
  }
}

// 分页变化
const handlePageChange = (page) => {
  pagination.page = page
  fetchWarningList()
}

onMounted(() => {
  fetchStatistics()
  fetchWarningList()
})
</script>

<style lang="scss" scoped>
.material-inventory-page {
  .stat-row {
    margin-bottom: 20px;
  }

  .stat-card {
    display: flex;
    align-items: center;
    padding: 20px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);

    &.warning {
      border-left: 4px solid $warning;
      .stat-icon { color: $warning; }
    }

    &.danger {
      border-left: 4px solid $danger;
      .stat-icon { color: $danger; }
    }

    &.info {
      border-left: 4px solid $info;
      .stat-icon { color: $info; }
    }

    .stat-icon {
      margin-right: 15px;
    }

    .stat-info {
      .stat-value {
        font-size: 28px;
        font-weight: 600;
        color: $text-primary;
      }

      .stat-label {
        font-size: 14px;
        color: $text-secondary;
      }
    }
  }

  .text-danger {
    color: $danger;
    font-weight: bold;
  }

  .form-tip {
    font-size: 12px;
    color: $text-secondary;
    margin-top: 5px;
  }

  .pagination-wrapper {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
