<template>
  <div class="login-container">
    <a-card class="login-card" title="职业学校学生资助管理系统" :bordered="true">
      <a-form
        ref="formRef"
        :model="loginForm"
        :rules="loginRules"
        layout="vertical"
        @finish="handleLogin"
        auto-complete="off"
      >
        <a-form-item label="用户名" name="username">
          <a-input 
            v-model:value="loginForm.username" 
            placeholder="请输入用户名" 
            size="large"
            autofocus
          />
        </a-form-item>
        <a-form-item label="密码" name="password">
          <a-input-password 
            v-model:value="loginForm.password" 
            placeholder="请输入密码" 
            size="large"
          />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" block size="large">
            登录
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import { useRouter } from 'vue-router'

// 注入全局 message
const message = inject('$message')
const router = useRouter()
const formRef = ref(null)

// 登录表单（4.x 规范：使用 ref 而非 reactive 简化写法）
const loginForm = ref({
  username: 'admin',
  password: '123456'
})

// 表单校验规则（4.x 支持更细致的校验）
const loginRules = ref({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不少于 6 个字符', trigger: 'blur' }
  ]
})

// 登录处理（4.x 异步写法更规范）
const handleLogin = async () => {
  try {
    // 手动触发表单校验
    await formRef.value.validate()
    
    // 模拟登录逻辑
    if (loginForm.value.username === 'admin' && loginForm.value.password === '123456') {
      localStorage.setItem('subsidy_token', 'demo_token_123456')
      message.success('登录成功，正在跳转...')
      // 延迟跳转提升体验
      setTimeout(() => {
        router.push('/students')
      }, 800)
    } else {
      message.error('用户名或密码错误')
    }
  } catch (error) {
    message.error('表单校验失败，请检查输入')
    console.error('登录校验失败：', error)
  }
}
</script>

<style scoped>
.login-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f7fa;
}

.login-card {
  width: 420px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

:deep(.ant-card-head-title) {
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #1890ff;
}
</style>