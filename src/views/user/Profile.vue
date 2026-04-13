<template>
  <div class="user-profile-page">
    <el-row :gutter="20">
      <el-col :xs="24" :md="8">
        <div class="card">
          <div class="profile-header">
            <el-avatar :size="100" :src="userInfo.avatar">
              <el-icon :size="40"><UserFilled /></el-icon>
            </el-avatar>
            <h3>{{ userInfo.realName || userInfo.username }}</h3>
            <p>{{ userInfo.role === 'ADMIN' ? '管理员' : '操作员' }}</p>
          </div>
          <div class="profile-info">
            <div class="info-item">
              <label>用户名：</label>
              <span>{{ userInfo.username }}</span>
            </div>
            <div class="info-item">
              <label>手机号：</label>
              <span>{{ userInfo.phone || '-' }}</span>
            </div>
            <div class="info-item">
              <label>邮箱：</label>
              <span>{{ userInfo.email || '-' }}</span>
            </div>
            <div class="info-item">
              <label>注册时间：</label>
              <span>{{ formatDate(userInfo.createTime) }}</span>
            </div>
          </div>
        </div>
      </el-col>

      <el-col :xs="24" :md="16">
        <div class="card">
          <div class="card-header">
            <h3>编辑资料</h3>
          </div>
          <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
            <el-form-item label="真实姓名" prop="realName">
              <el-input v-model="form.realName" />
            </el-form-item>
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="form.phone" />
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="form.email" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" :loading="saving" @click="handleSave">保存修改</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { userApi } from '@/api/user'
import { formatDate } from '@/utils'

const userStore = useUserStore()
const userInfo = computed(() => userStore.userInfo || {})

const form = reactive({
  realName: userInfo.value.realName || '',
  phone: userInfo.value.phone || '',
  email: userInfo.value.email || ''
})

const rules = {
  realName: [{ required: true, message: '请输入真实姓名', trigger: 'blur' }],
  phone: [{ pattern: /^1[3-9]\d{9}$/, message: '手机号格式错误', trigger: 'blur' }],
  email: [{ type: 'email', message: '邮箱格式错误', trigger: 'blur' }]
}

const formRef = ref(null)
const saving = ref(false)

const handleSave = async () => {
  await formRef.value.validate()
  saving.value = true
  try {
    await userApi.updateCurrentUser(form)
    userStore.updateUserInfo(form)
    ElMessage.success('保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}
</script>

<style lang="scss" scoped>
.user-profile-page {
  .profile-header {
    text-align: center;
    padding: 20px 0;

    h3 {
      margin: 15px 0 5px;
      color: $text-primary;
    }

    p {
      color: $text-secondary;
      margin: 0;
    }
  }

  .profile-info {
    padding: 20px;
    border-top: 1px solid $border-lighter;

    .info-item {
      display: flex;
      margin-bottom: 15px;

      label {
        width: 80px;
        color: $text-secondary;
      }

      span {
        color: $text-primary;
        flex: 1;
      }
    }
  }
}
</style>
