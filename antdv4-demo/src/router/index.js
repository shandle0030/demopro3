import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/store/userStore'

// 公开路由（无需登录）
const publicRoutes = [
 
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Login.vue'),
    meta: { title: '登录 - Antd Vue 4.2.6 演示项目' }
  },
  // 404 路由
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const protectedRoutes = [
  {
    path: '/',
    name: 'MainLayout',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/students',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/Index.vue'),
        meta: { title: '仪表盘 - 首页', requiresAuth: true }
      },
      {
        path: 'demo/list',
        name: 'DataList',
        component: () => import('@/views/demo/DataList.vue'),
        meta: { title: '数据列表 - 功能演示', requiresAuth: true }
      },
      {
        path: 'demo/form/:id?',
        name: 'FormEdit',
        component: () => import('@/views/demo/FormEdit.vue'),
        meta: { title: '表单编辑 - 功能演示', requiresAuth: true }
      },
      {
        path: 'students',
        name: 'StudentList',
        component: () => import('@/views/basic/StudentList.vue'),
        meta: { title: '学生信息管理', requiresAuth: true }
      },
      {
        path: 'subsidies',
        name: 'SubsidyProject',
        component: () => import('@/views/zz/SubsidyProject.vue'),
        meta: { title: '资助项目管理', requiresAuth: true }
      },
      {
        path: 'audit',
        name: 'AuditPage',
        component: () => import('@/views/zz/AuditPage.vue'),
        meta: { title: '资助申请审核', requiresAuth: true }
      }
      
    ]
  }
 
]

// 受保护路由（需要登录）
const protectedRoutes2 = [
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
  document.title = to.meta.title || '- 学生资助管理系统'

  // 2. 登录鉴权
  const userStore = useUserStore()
  const isLogin = !!userStore.token // 从Pinia获取登录状态

  if (to.meta.requiresAuth && !isLogin) {
    next({ name: 'Login' })
  } else {
    next()
  }
  // // 受保护路由需要登录
  // if (to.path.includes('/home') && !isLogin) {
  //   next('/login') // 未登录重定向到登录页
  // } else if (to.path === '/login' && isLogin) {
  //   next('/home/dashboard') // 已登录禁止重复进入登录页
  // } else {
  //   next() // 正常放行
  // }
})

export default router