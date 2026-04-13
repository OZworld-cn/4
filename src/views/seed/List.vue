<template>
  <!-- 种子管理列表页面 -->
  <div class="seed-list-page">
    <!-- 搜索和操作栏 -->
    <div class="card">
      <div class="table-operations">
        <div class="search-form">
          <el-input
            v-model="searchForm.keyword"
            placeholder="搜索品种名称/编号"
            clearable
            style="width: 200px"
            @keyup.enter="handleSearch"
          >
            <template #prefix><el-icon><Search /></el-icon></template>
          </el-input>

          <el-select v-model="searchForm.category" placeholder="种子类别" clearable style="width: 150px">
            <el-option label="粮食作物" value="GRAIN" />
            <el-option label="蔬菜" value="VEGETABLE" />
            <el-option label="水果" value="FRUIT" />
            <el-option label="经济作物" value="ECONOMIC" />
            <el-option label="其他" value="OTHER" />
          </el-select>

          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>搜索
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>

        <div class="operation-btns">
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>新增种子
          </el-button>
          <el-button @click="handleExport">
            <el-icon><Download /></el-icon>导出
          </el-button>
          <el-button @click="handleImport">
            <el-icon><Upload /></el-icon>导入
          </el-button>
          <el-button type="danger" :disabled="!selectedRows.length" @click="handleBatchDelete">
            <el-icon><Delete /></el-icon>批量删除
          </el-button>
        </div>
      </div>

      <!-- 数据表格 -->
      <el-table
        v-loading="loading"
        :data="tableData"
        @selection-change="handleSelectionChange"
        stripe
        border
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="variety" label="品种名称" min-width="120" show-overflow-tooltip />
        <el-table-column prop="category" label="类别" width="100">
          <template #default="{ row }">
            <el-tag :type="getCategoryType(row.category)">
              {{ getCategoryText(row.category) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="specification" label="规格" width="120" />
        <el-table-column prop="stock" label="库存" width="100">
          <template #default="{ row }">
            <span :class="{ 'text-danger': row.stock < row.warningThreshold }">
              {{ row.stock }}{{ row.unit }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="supplier" label="供应商" min-width="120" show-overflow-tooltip />
        <el-table-column prop="purchaseDate" label="购买日期" width="110">
          <template #default="{ row }">
            {{ formatDate(row.purchaseDate) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="primary" @click="handleView(row)">详情</el-button>
            <el-button link type="primary" @click="handleQRCode(row)">二维码</el-button>
            <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :page-sizes="[10, 20, 50, 100]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </div>

    <!-- 新增/编辑对话框 -->
    <SeedFormDialog
      v-model="dialogVisible"
      :type="dialogType"
      :data="currentRow"
      @success="handleSearch"
    />

    <!-- 二维码对话框 -->
    <QRCodeDialog
      v-model="qrDialogVisible"
      :data="currentRow"
    />

    <!-- 导入对话框 -->
    <ImportDialog
      v-model="importDialogVisible"
      @success="handleSearch"
    />
  </div>
</template>

<script setup>
/**
 * SeedList.vue - 种子管理列表页面
 * 功能：
 * 1. 种子列表展示（分页、排序）
 * 2. 搜索筛选（关键词、类别）
 * 3. 新增、编辑、删除种子
 * 4. 批量操作
 * 5. 二维码生成
 * 6. 导入导出
 */
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'
import { seedApi } from '@/api/seed'
import SeedFormDialog from './components/SeedFormDialog.vue'
import QRCodeDialog from './components/QRCodeDialog.vue'
import ImportDialog from './components/ImportDialog.vue'

// 搜索表单
const searchForm = reactive({
  keyword: '',
  category: ''
})

// 表格数据
const loading = ref(false)
const tableData = ref([])
const selectedRows = ref([])

// 分页
const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 对话框控制
const dialogVisible = ref(false)
const dialogType = ref('add') // add, edit
const currentRow = ref(null)
const qrDialogVisible = ref(false)
const importDialogVisible = ref(false)

// 获取类别文本
const getCategoryText = (category) => {
  const map = {
    'GRAIN': '粮食作物',
    'VEGETABLE': '蔬菜',
    'FRUIT': '水果',
    'ECONOMIC': '经济作物',
    'OTHER': '其他'
  }
  return map[category] || category
}

// 获取类别标签类型
const getCategoryType = (category) => {
  const map = {
    'GRAIN': 'success',
    'VEGETABLE': 'warning',
    'FRUIT': 'danger',
    'ECONOMIC': 'primary',
    'OTHER': 'info'
  }
  return map[category] || 'info'
}

// 格式化日期
const formatDate = (date) => {
  return date ? dayjs(date).format('YYYY-MM-DD') : '-'
}

// 获取列表数据
const fetchData = async () => {
  loading.value = true
  try {
    const res = await seedApi.getList({
      page: pagination.page,
      size: pagination.size,
      keyword: searchForm.keyword,
      category: searchForm.category
    })
    tableData.value = res.records || []
    pagination.total = res.total || 0
  } catch (error) {
    ElMessage.error('获取数据失败')
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  fetchData()
}

// 重置
const handleReset = () => {
  searchForm.keyword = ''
  searchForm.category = ''
  handleSearch()
}

// 选择变化
const handleSelectionChange = (rows) => {
  selectedRows.value = rows
}

// 新增
const handleAdd = () => {
  dialogType.value = 'add'
  currentRow.value = null
  dialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  dialogType.value = 'edit'
  currentRow.value = { ...row }
  dialogVisible.value = true
}

// 查看详情
const handleView = (row) => {
  // 可以跳转到详情页或打开详情对话框
  ElMessage.info(`查看 ${row.variety} 详情`)
}

// 二维码
const handleQRCode = (row) => {
  currentRow.value = row
  qrDialogVisible.value = true
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm(
    `确定要删除种子 "${row.variety}" 吗？`,
    '确认删除',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      await seedApi.delete(row.id)
      ElMessage.success('删除成功')
      fetchData()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

// 批量删除
const handleBatchDelete = () => {
  const ids = selectedRows.value.map(row => row.id)
  ElMessageBox.confirm(
    `确定要删除选中的 ${ids.length} 条记录吗？`,
    '确认批量删除',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      await seedApi.batchDelete(ids)
      ElMessage.success('批量删除成功')
      fetchData()
    } catch (error) {
      ElMessage.error('批量删除失败')
    }
  })
}

// 导出
const handleExport = async () => {
  try {
    await seedApi.export(searchForm)
    ElMessage.success('导出成功')
  } catch (error) {
    ElMessage.error('导出失败')
  }
}

// 导入
const handleImport = () => {
  importDialogVisible.value = true
}

// 分页变化
const handleSizeChange = (size) => {
  pagination.size = size
  fetchData()
}

const handlePageChange = (page) => {
  pagination.page = page
  fetchData()
}

// 页面加载
onMounted(() => {
  fetchData()
})
</script>

<style lang="scss" scoped>
.seed-list-page {
  .search-form {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .operation-btns {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .pagination-wrapper {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }

  .text-danger {
    color: $danger;
    font-weight: bold;
  }
}
</style>
