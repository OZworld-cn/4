<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-left">
        <div class="brand-section">
          <div class="brand-logo">
            <el-icon :size="64" color="#fff"><Apple /></el-icon>
          </div>
          <h1 class="brand-title">智能种植管理系统</h1>
          <p class="brand-desc">面向个体农户的全流程数字化种植管理平台</p>
        </div>
        <div class="feature-list">
          <div class="feature-item">
            <el-icon><Check /></el-icon>
            <span>种子农资全程追溯</span>
          </div>
          <div class="feature-item">
            <el-icon><Check /></el-icon>
            <span>田地地图精准管理</span>
          </div>
          <div class="feature-item">
            <el-icon><Check /></el-icon>
            <span>育苗环境实时监控</span>
          </div>
          <div class="feature-item">
            <el-icon><Check /></el-icon>
            <span>智能预警提醒</span>
          </div>
        </div>
      </div>

      <div class="login-right">
        <div class="login-form-wrapper">
          <h2 class="form-title">欢迎登录</h2>
          <p class="form-subtitle">请使用您的账号密码登录系统</p>

          <el-form
            ref="loginFormRef"
            :model="loginForm"
            :rules="loginRules"
            class="login-form"
            @keyup.enter="handleLogin"
          >
            <el-form-item prop="username">
              <el-input
                v-model="loginForm.username"
                placeholder="请输入用户名"
                size="large"
                clearable
              >
                <template #prefix>
                  <el-icon><User /></el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-form-item prop="password">
              <el-input
                v-model="loginForm.password"
                type="password"
                placeholder="请输入密码"
                size="large"
                show-password
                clearable
              >
                <template #prefix>
                  <el-icon><Lock /></el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-form-item>
              <div class="form-options">
                <el-checkbox v-model="rememberMe">记住我</el-checkbox>
                <el-link type="primary" :underline="false">忘记密码？</el-link>
              </div>
            </el-form-item>

            <el-form-item>
              <el-button
                type="primary"
                size="large"
                class="login-btn"
                :loading="loading"
                @click="handleLogin"
              >
                {{ loading ? '登录中...' : '立即登录' }}
              </el-button>
            </el-form-item>
          </el-form>

          <div class="login-tips">
            <p>默认账号：</p>
            <p>管理员：admin / admin123</p>
            <p>操作员：operator / 123456</p>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-decoration">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
      <div class="circle circle-3"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const loginFormRef = ref(null)
const loading = ref(false)
const rememberMe = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  if (!loginFormRef.value) return

  try {
    await loginFormRef.value.validate()
    loading.value = true

    const success = await userStore.login({
      username: loginForm.username,
      password: loginForm.password
    })

    if (success) {
      if (rememberMe.value) {
        localStorage.setItem('rememberedUsername', loginForm.username)
      } else {
        localStorage.removeItem('rememberedUsername')
      }

      const redirect = route.query.redirect || '/'
      router.push(redirect)
    }
  } catch (error) {
    console.error('登录失败:', error)
    ElMessage.error('登录失败，请检查账号密码')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  const rememberedUsername = localStorage.getItem('rememberedUsername')
  if (rememberedUsername) {
    loginForm.username = rememberedUsername
    rememberMe.value = true
  }
})
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;

  .login-container {
    display: flex;
    width: 900px;
    min-height: 500px;
    background: white;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    overflow: hidden;
    z-index: 1;

    @media screen and (max-width: 992px) {
      width: 90%;
      flex-direction: column;
    }
  }

  .login-left {
    flex: 1;
    background: linear-gradient(135deg, $primary 0%, $primary-dark 100%);
    padding: 60px 40px;
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;

    .brand-section {
      margin-bottom: 40px;

      .brand-logo {
        width: 64px;
        height: 64px;
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255,255,255,0.2);
        border-radius: 12px;
      }

      .brand-title {
        font-size: 28px;
        font-weight: 600;
        margin-bottom: 10px;
      }

      .brand-desc {
        font-size: 14px;
        opacity: 0.9;
        line-height: 1.6;
      }
    }

    .feature-list {
      .feature-item {
        display: flex;
        align-items: center;
        margin-bottom: 15px;
        font-size: 14px;

        .el-icon {
          margin-right: 10px;
          font-size: 16px;
        }
      }
    }
  }

  .login-right {
    flex: 1;
    padding: 60px 40px;
    display: flex;
    align-items: center;
    justify-content: center;

    .login-form-wrapper {
      width: 100%;
      max-width: 320px;

      .form-title {
        font-size: 24px;
        color: $text-primary;
        margin-bottom: 8px;
        text-align: center;
      }

      .form-subtitle {
        font-size: 14px;
        color: $text-secondary;
        margin-bottom: 30px;
        text-align: center;
      }

      .login-form {
        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .login-btn {
          width: 100%;
          background: $primary;
          border-color: $primary;

          &:hover {
            background: $primary-dark;
            border-color: $primary-dark;
          }
        }
      }

      .login-tips {
        margin-top: 30px;
        padding: 15px;
        background: $bg-base;
        border-radius: 8px;
        font-size: 12px;
        color: $text-secondary;

        p {
          margin: 5px 0;

          &:first-child {
            font-weight: 500;
            color: $text-regular;
          }
        }
      }
    }
  }

  .bg-decoration {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    pointer-events: none;

    .circle {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);

      &.circle-1 {
        width: 300px;
        height: 300px;
        top: -100px;
        right: -100px;
      }

      &.circle-2 {
        width: 200px;
        height: 200px;
        bottom: 50px;
        left: -50px;
      }

      &.circle-3 {
        width: 150px;
        height: 150px;
        bottom: -50px;
        right: 20%;
      }
    }
  }
}
</style>
