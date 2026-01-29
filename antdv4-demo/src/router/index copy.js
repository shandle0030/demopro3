import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/store/userStore'

// 公开路由（无需登录）
const publicRoutes = [
  {
    path: '/',
    redirect: '/login' // 根路径重定向到登录页
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Login.vue'),
    meta: { title: '登录 - Antd Vue 4.2.6 演示项目' }
  }
]

// 受保护路由（需要登录）
const protectedRoutes = [
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: { title: '首页 - 演示项目' },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/Index.vue'),
        meta: { title: '仪表盘 - 首页' }
      },
      {
        path: 'demo/list',
        name: 'DataList',
        component: () => import('@/views/demo/DataList.vue'),
        meta: { title: '数据列表 - 功能演示' }
      },
      {
        path: 'demo/form/:id?',
        name: 'FormEdit',
        component: () => import('@/views/demo/FormEdit.vue'),
        meta: { title: '表单编辑 - 功能演示' }
      }
    ]
  }
]

// 整合所有路由
const routes = [...publicRoutes, ...protectedRoutes]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // 路由切换滚动行为
  scrollBehavior: () => ({ top: 0 })
})

// 路由守卫：登录鉴权 + 动态页面标题
router.beforeEach((to, from, next) => {
  // 1. 设置页面标题
  document.title = to.meta.title || 'Antd Vue 4.2.6 演示项目'

  // 2. 登录鉴权
  const userStore = useUserStore()
  const isLogin = !!userStore.token // 从Pinia获取登录状态

  // 受保护路由需要登录
  if (to.path.includes('/home') && !isLogin) {
    next('/login') // 未登录重定向到登录页
  } else if (to.path === '/login' && isLogin) {
    next('/home/dashboard') // 已登录禁止重复进入登录页
  } else {
    next() // 正常放行
  }
})

export default router