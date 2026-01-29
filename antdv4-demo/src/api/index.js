import axios from 'axios'
import { message } from 'ant-design-vue'
import { useUserStore } from '@/store/userStore'

// 创建Axios实例
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api', // 基础地址（环境变量）
  timeout: 10000, // 超时时间
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
})

// 请求拦截器：添加token、请求头
service.interceptors.request.use(
  (config) => {
    // 获取用户token
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers['Authorization'] = `Bearer ${userStore.token}`
    }
    return config
  },
  (error) => {
    console.error('请求错误：', error)
    return Promise.reject(error)
  }
)

// 响应拦截器：统一处理响应/错误
service.interceptors.response.use(
  (response) => {
    const res = response.data
    // 假设后端返回格式：{ code: 200, data: {}, message: '成功' }
    if (res.code !== 200) {
      message.error(res.message || '请求失败！')
      return Promise.reject(new Error(res.message || '请求失败'))
    } else {
      return res.data
    }
  },
  (error) => {
    console.error('响应错误：', error)
    // 统一错误提示
    const msg = error.response?.data?.message || error.message || '系统异常，请稍后重试'
    message.error(msg)
    // 401未授权：跳转到登录页
    if (error.response?.status === 401) {
      const userStore = useUserStore()
      userStore.logout()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default service