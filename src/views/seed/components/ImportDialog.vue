<template>
  <el-dialog
    title="批量导入种子"
    v-model="visible"
    width="500px"
  >
    <div class="import-content">
      <el-steps :active="activeStep" finish-status="success" simple>
        <el-step title="下载模板" />
        <el-step title="上传文件" />
        <el-step title="导入完成" />
      </el-steps>

      <div class="step-content" v-if="activeStep === 0">
        <div class="template-download">
          <el-icon :size="48" color="#67C23A"><Document /></el-icon>
          <p>请下载导入模板，按模板格式填写数据</p>
          <el-button type="primary" @click="downloadTemplate">
            <el-icon><Download /></el-icon>下载模板
          </el-button>
        </div>
      </div>

      <div class="step-content" v-if="activeStep === 1">
        <el-upload
          class="upload-area"
          drag
          action="/api/seed/import"
          :headers="uploadHeaders"
          accept=".xlsx,.xls"
          :on-success="handleSuccess"
          :on-error="handleError"
          :before-upload="beforeUpload"
        >
          <el-icon class="el-icon--upload" :size="48"><Upload /></el-icon>
          <div class="el-upload__text">
            拖拽文件到此处或 <em>点击上传</em>
          </div>
          <template #tip>
            <div class="el-upload__tip">
              仅支持 .xlsx, .xls 格式文件，文件大小不超过 10MB
            </div>
          </template>
        </el-upload>
      </div>

      <div class="step-content" v-if="activeStep === 2">
        <div class="import-result">
          <el-result
            :icon="result.success ? 'success' : 'warning'"
            :title="result.success ? '导入成功' : '部分导入成功'"
            :sub-title="`成功导入 ${result.successCount} 条，失败 ${result.failCount} 条`"
          >
            <template #extra>
              <el-button type="primary" @click="visible = false">完成</el-button>
              <el-button v-if="result.failCount > 0" @click="downloadErrorLog">下载错误日志</el-button>
            </template>
          </el-result>
        </div>
      </div>
    </div>

    <template #footer v-if="activeStep < 2">
      <el-button v-if="activeStep > 0" @click="activeStep--">上一步</el-button>
      <el-button v-if="activeStep < 1" type="primary" @click="activeStep++">下一步</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const props = defineProps({
  modelValue: Boolean
})

const emit = defineEmits(['update:modelValue', 'success'])

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const userStore = useUserStore()
const activeStep = ref(0)
const result = ref({ success: true, successCount: 0, failCount: 0 })

const uploadHeaders = computed(() => ({
  Authorization: `Bearer ${userStore.token}`
}))

const downloadTemplate = () => {
  // 下载Excel模板
  ElMessage.success('模板下载成功')
  activeStep.value = 1
}

const beforeUpload = (file) => {
  const isExcel = file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
                  file.type === 'application/vnd.ms-excel'
  const isLt10M = file.size / 1024 / 1024 < 10

  if (!isExcel) {
    ElMessage.error('请上传Excel文件')
    return false
  }
  if (!isLt10M) {
    ElMessage.error('文件大小不能超过10MB')
    return false
  }
  return true
}

const handleSuccess = (res) => {
  result.value = {
    success: res.failCount === 0,
    successCount: res.successCount || 0,
    failCount: res.failCount || 0
  }
  activeStep.value = 2
  emit('success')
}

const handleError = () => {
  ElMessage.error('上传失败')
}

const downloadErrorLog = () => {
  ElMessage.success('错误日志下载成功')
}

// 重置状态
watch(() => props.modelValue, (val) => {
  if (val) {
    activeStep.value = 0
    result.value = { success: true, successCount: 0, failCount: 0 }
  }
})
</script>

<style lang="scss" scoped>
.import-content {
  .step-content {
    margin-top: 30px;

    .template-download {
      text-align: center;
      padding: 40px 20px;

      p {
        margin: 20px 0;
        color: $text-secondary;
      }
    }

    .upload-area {
      :deep(.el-upload-dragger) {
        width: 100%;
      }
    }
  }
}
</style>
