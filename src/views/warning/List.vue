<template>
  <div class="warning-list-page">
    <div class="card">
      <div class="table-operations">
        <el-select v-model="searchForm.type" placeholder="预警类型" clearable style="width: 150px">
          <el-option label="虫害" value="PEST" />
          <el-option label="病害" value="DISEASE" />
          <el-option label="天气" value="WEATHER" />
          <el-option label="灾害" value="DISASTER" />
        </el-select>
        <el-select v-model="searchForm.level" placeholder="预警级别" clearable style="width: 150px">
          <el-option label="低" value="LOW" />
          <el-option label="中" value="MEDIUM" />
          <el-option label="高" value="HIGH" />
          <el-option label="紧急" value="CRITICAL" />
        </el-select>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button type="primary" @click="handleAdd">新增预警</el-button>
      </div>

      <el-table :data="tableData" v-loading="loading" stripe border>
        <el-table-column prop="title" label="预警标题" min-width="150" />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag>{{ getTypeText(row.type) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="level" label="级别" width="100">
          <template #default="{ row }">
            <el-tag :type="getLevelType(row.level)">{{ getLevelText(row.level) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'ACTIVE' ? 'danger' : 'success'">
              {{ row.status === 'ACTIVE' ? '未处理' : '已处理' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button v-if="row.status === 'ACTIVE'" link type="primary" @click="handleProcess(row)">处理</el-button>
            <el-button link type="primary" @click="handleView(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        layout="total, prev, pager, next"
        @current-change="fetchData"
      />
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { warningApi } from '@/api/warning'

const loading = ref(false)
const tableData = ref([])
const searchForm = reactive({ type: '', level: '', status: '' })
const pagination = reactive({ page: 1, size: 10, total: 0 })

const getTypeText = (type) => {
  const map = { 'PEST': '虫害', 'DISEASE': '病害', 'WEATHER': '天气', 'DISASTER': '灾害', 'OTHER': '其他' }
  return map[type] || type
}

const getLevelType = (level) => {
  const map = { 'LOW': 'info', 'MEDIUM': 'warning', 'HIGH': 'danger', 'CRITICAL': 'danger' }
  return map[level] || 'info'
}

const getLevelText = (level) => {
  const map = { 'LOW': '低', 'MEDIUM': '中', 'HIGH': '高', 'CRITICAL': '紧急' }
  return map[level] || level
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await warningApi.getList({
      page: pagination.page,
      size: pagination.size,
      ...searchForm
    })
    tableData.value = res.records || []
    pagination.total = res.total || 0
  } catch (error) {
    ElMessage.error('获取数据失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchData()
}

const handleAdd = () => {
  ElMessage.info('打开新增预警对话框')
}

const handleProcess = async (row) => {
  try {
    await warningApi.process(row.id, { handleResult: '已处理' })
    ElMessage.success('处理成功')
    fetchData()
  } catch (error) {
    ElMessage.error('处理失败')
  }
}

const handleView = (row) => {
  ElMessage.info(`查看 ${row.title} 详情`)
}

onMounted(fetchData)
</script>
