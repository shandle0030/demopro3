<template>
  <div class="login-page">
    <a-card class="login-card" title="Antd Vue 4.2.6 演示项目 - 登录" bordered>
      <a-form
        :model="form"
        :rules="rules"
        ref="formRef"
        label-col="{ span: 6 }"
        wrapper-col="{ span: 18 }"
        @finish="handleLogin"
        style="margin-top: 24px;"
      >
        <a-form-item label="用户名" name="username">
          <a-input v-model:value="form.username" placeholder="请输入用户名" autofocus />
        </a-form-item>
        <a-form-item label="密码" name="password">
          <a-input-password v-model:value="form.password" placeholder="请输入密码" />
        </a-form-item>
        <a-form-item label="登录角色" name="role">
          <a-select v-model:value="form.role" placeholder="请选择角色">
            <a-select-option value="admin">超级管理员</a-select-option>
            <a-select-option value="editor">普通编辑</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item wrapper-col="{ span: 18, offset: 6 }">
          <a-button type="primary" html-type="submit" block size="large">
            登 录
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/userStore'
import { message } from 'ant-design-vue'

// 路由实例
const router = useRouter()
// 状态管理
const userStore = useUserStore()
// 表单引用
const formRef = ref(null)

// 表单数据
const form = reactive({
  username: '',
  password: '',
  role: 'admin' // 默认角色
})

// 表单校验规则（Antd Vue 4.x 兼容原有写法）
const rules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度3-20位', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度6-20位', trigger: 'blur' }
  ],
  role: [{ required: true, message: '请选择登录角色', trigger: 'change' }]
})

// 登录处理
const handleLogin = async () => {
  try {
    // 模拟登录请求（实际项目替换为真实Axios请求）
    if (form.username && form.password) {
      // 构造登录返回数据
      const loginRes = {
        token: 'mock_token_' + Date.now(), // 模拟令牌
        username: form.username,
        nickname: form.role === 'admin' ? '超级管理员' : '普通编辑',
        role: form.role
      }
      // 调用Pinia登录方法
      userStore.login(loginRes)
      message.success('登录成功！正在跳转...')
      // 跳转到仪表盘
      setTimeout(() => {
        router.push('/home/dashboard')
      }, 1000)
    }
  } catch (error) {
    message.error('登录失败：' + (error.message || '系统异常'))
    console.error('登录错误：', error)
  }
}
</script>

<style scoped lang="less">
// 登录页整体布局
.login-page {
  width: 100%;
  height: 100vh;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

// 登录卡片
.login-card {
  width: 100%;
  max-width: 450px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  border-radius: 8px;

  :deep(.ant-card-head) {
    border-bottom: 1px solid #f0f0f0;
  }

  :deep(.ant-card-head-title) {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }
}
</style>