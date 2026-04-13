<template>
  <div class="trace-public-page">
    <div class="trace-container">
      <!-- Logo和标题 -->
      <div class="trace-header">
        <img src="/favicon.svg" alt="logo" class="trace-logo">
        <h1>农产品追溯查询</h1>
        <p>扫码或输入追溯码查询产品全生命周期信息</p>
      </div>

      <!-- 查询区域 -->
      <div class="search-section">
        <el-input
          v-model="traceCode"
          placeholder="请输入追溯码或扫描二维码"
          size="large"
          clearable
          class="trace-input"
        >
          <template #append>
            <el-button type="primary" :loading="loading" @click="handleQuery">
              <el-icon><Search /></el-icon>查询
            </el-button>
          </template>
        </el-input>

        <div class="scan-btn" @click="startScan">
          <el-icon :size="24"><FullScreen /></el-icon>
          <span>扫码查询</span>
        </div>
      </div>

      <!-- 追溯结果 -->
      <div v-if="traceResult" class="trace-result">
        <el-card class="result-card">
          <template #header>
            <div class="result-header">
              <span>追溯信息</span>
              <el-tag :type="traceResult.status === 'VALID' ? 'success' : 'danger'">
                {{ traceResult.status === 'VALID' ? '正品' : '异常' }}
              </el-tag>
            </div>
          </template>

          <!-- 产品基本信息 -->
          <div class="product-info">
            <div class="info-item">
              <label>产品名称：</label>
              <span>{{ traceResult.productName }}</span>
            </div>
            <div class="info-item">
              <label>追溯码：</label>
              <span>{{ traceResult.traceCode }}</span>
            </div>
            <div class="info-item">
              <label>批次号：</label>
              <span>{{ traceResult.batchNo }}</span>
            </div>
            <div class="info-item">
              <label>产地：</label>
              <span>{{ traceResult.origin }}</span>
            </div>
            <div class="info-item">
              <label>生产日期：</label>
              <span>{{ traceResult.productionDate }}</span>
            </div>
          </div>

          <!-- 追溯时间线 -->
          <div class="trace-timeline">
            <h4>全生命周期记录</h4>
            <el-timeline>
              <el-timeline-item
                v-for="(item, index) in traceResult.timeline"
                :key="index"
                :type="item.type"
                :timestamp="item.time"
              >
                <h5>{{ item.title }}</h5>
                <p>{{ item.content }}</p>
                <div v-if="item.images && item.images.length" class="timeline-images">
                  <el-image
                    v-for="(img, idx) in item.images"
                    :key="idx"
                    :src="img"
                    :preview-src-list="item.images"
                    fit="cover"
                    class="timeline-img"
                  />
                </div>
              </el-timeline-item>
            </el-timeline>
          </div>
        </el-card>
      </div>

      <!-- 底部版权 -->
      <div class="trace-footer">
        <p>© 2024 智能种植管理系统 - 农产品质量安全追溯平台</p>
      </div>
    </div>

    <!-- 扫码对话框 -->
    <el-dialog title="扫码查询" v-model="scanDialogVisible" width="400px" center>
      <div class="scan-container">
        <div class="scan-area">
          <div class="scan-line"></div>
          <p>将二维码放入框内即可自动扫描</p>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
/**
 * PublicQuery.vue - 二维码追溯公共查询页面
 * 功能：
 * 1. 追溯码查询
 * 2. 扫码查询
 * 3. 展示产品全生命周期信息
 */
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { traceApi } from '@/api/trace'

const traceCode = ref('')
const loading = ref(false)
const traceResult = ref(null)
const scanDialogVisible = ref(false)

// 查询追溯信息
const handleQuery = async () => {
  if (!traceCode.value.trim()) {
    ElMessage.warning('请输入追溯码')
    return
  }

  loading.value = true
  try {
    const res = await traceApi.traceByCode(traceCode.value.trim())
    traceResult.value = res
  } catch (error) {
    ElMessage.error('查询失败，请检查追溯码是否正确')
    traceResult.value = null
  } finally {
    loading.value = false
  }
}

// 开始扫码
const startScan = () => {
  scanDialogVisible.value = true
  // 实际项目中这里需要调用摄像头API或集成扫码SDK
  ElMessage.info('请使用微信或支付宝扫码功能')
}
</script>

<style lang="scss" scoped>
.trace-public-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 40px 20px;

  .trace-container {
    max-width: 800px;
    margin: 0 auto;
  }

  .trace-header {
    text-align: center;
    margin-bottom: 40px;

    .trace-logo {
      width: 80px;
      height: 80px;
      margin-bottom: 20px;
    }

    h1 {
      font-size: 32px;
      color: $text-primary;
      margin-bottom: 10px;
    }

    p {
      color: $text-secondary;
      font-size: 16px;
    }
  }

  .search-section {
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    margin-bottom: 30px;

    .trace-input {
      margin-bottom: 20px;

      :deep(.el-input__wrapper) {
        padding-right: 0;
      }
    }

    .scan-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 15px;
      border: 2px dashed $border-base;
      border-radius: 8px;
      cursor: pointer;
      color: $text-secondary;
      transition: all 0.3s;

      &:hover {
        border-color: $primary;
        color: $primary;
        background: rgba($primary, 0.05);
      }
    }
  }

  .trace-result {
    .result-card {
      margin-bottom: 30px;

      .result-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .product-info {
        padding: 20px 0;
        border-bottom: 1px solid $border-lighter;

        .info-item {
          display: flex;
          margin-bottom: 12px;

          label {
            width: 100px;
            color: $text-secondary;
            flex-shrink: 0;
          }

          span {
            color: $text-primary;
            font-weight: 500;
          }
        }
      }

      .trace-timeline {
        padding-top: 20px;

        h4 {
          margin-bottom: 20px;
          color: $text-primary;
        }

        h5 {
          margin: 0 0 5px;
          color: $text-primary;
        }

        p {
          margin: 0;
          color: $text-secondary;
          font-size: 14px;
        }

        .timeline-images {
          margin-top: 10px;
          display: flex;
          gap: 8px;

          .timeline-img {
            width: 80px;
            height: 80px;
            border-radius: 4px;
            cursor: pointer;
          }
        }
      }
    }
  }

  .trace-footer {
    text-align: center;
    color: $text-secondary;
    font-size: 14px;
    padding: 20px 0;
  }

  .scan-container {
    .scan-area {
      width: 300px;
      height: 300px;
      margin: 0 auto;
      border: 2px solid $primary;
      border-radius: 12px;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;

      .scan-line {
        position: absolute;
        width: 100%;
        height: 2px;
        background: $primary;
        animation: scan 2s linear infinite;
      }

      p {
        color: $text-secondary;
        font-size: 14px;
        margin-top: 60px;
      }
    }
  }
}

@keyframes scan {
  0% { top: 0; }
  50% { top: 100%; }
  100% { top: 0; }
}
</style>
