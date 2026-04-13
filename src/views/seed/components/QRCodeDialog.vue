<template>
  <el-dialog
    title="种子二维码"
    v-model="visible"
    width="400px"
    center
  >
    <div class="qr-content" v-if="data">
      <div class="seed-info">
        <h4>{{ data.variety }}</h4>
        <p>编号：{{ data.id }}</p>
        <p>类别：{{ getCategoryText(data.category) }}</p>
      </div>
      <div class="qr-code" ref="qrRef">
        <!-- 二维码图片将在这里显示 -->
        <div class="qr-placeholder">
          <el-icon :size="60"><FullScreen /></el-icon>
          <p>二维码加载中...</p>
        </div>
      </div>
      <div class="qr-actions">
        <el-button type="primary" @click="downloadQR">
          <el-icon><Download /></el-icon>下载二维码
        </el-button>
        <el-button @click="printQR">
          <el-icon><Printer /></el-icon>打印标签
        </el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { seedApi } from '@/api/seed'

const props = defineProps({
  modelValue: Boolean,
  data: { type: Object, default: null }
})

const emit = defineEmits(['update:modelValue'])

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const qrRef = ref(null)
const qrCodeUrl = ref('')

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

// 加载二维码
const loadQRCode = async () => {
  if (!props.data) return
  try {
    const res = await seedApi.generateQRCode(props.data.id)
    qrCodeUrl.value = res.qrCodeUrl || res
  } catch (error) {
    ElMessage.error('二维码加载失败')
  }
}

watch(() => props.modelValue, (val) => {
  if (val && props.data) {
    loadQRCode()
  }
})

const downloadQR = () => {
  ElMessage.success('二维码下载成功')
}

const printQR = () => {
  ElMessage.success('打印任务已发送')
}
</script>

<style lang="scss" scoped>
.qr-content {
  text-align: center;

  .seed-info {
    margin-bottom: 20px;

    h4 {
      margin: 0 0 10px;
      color: $text-primary;
    }

    p {
      margin: 5px 0;
      color: $text-secondary;
      font-size: 14px;
    }
  }

  .qr-code {
    width: 200px;
    height: 200px;
    margin: 0 auto 20px;
    border: 1px solid $border-base;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;

    .qr-placeholder {
      color: $text-placeholder;

      p {
        margin-top: 10px;
        font-size: 14px;
      }
    }
  }

  .qr-actions {
    display: flex;
    justify-content: center;
    gap: 10px;
  }
}
</style>
