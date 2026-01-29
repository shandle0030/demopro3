import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue'
import MainLayout from '@/layouts/MainLayout.vue'
import StudentList from '@/views/StudentList.vue'
import SubsidyProject from '@/views/SubsidyProject.vue'
import AuditPage from '@/views/AuditPage.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    name: 'MainLayout',
    component: MainLayout,
    redirect: '/students',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'students',
        name: 'StudentList',
        component: StudentList,
        meta: { title: '学生信息管理', requiresAuth: true }
      },
      {
        path: 'subsidies',
        name: 'SubsidyProject',
        component: SubsidyProject,
        meta: { title: '资助项目管理', requiresAuth: true }
      },
      {
        path: 'audit',
        name: 'AuditPage',
        component: AuditPage,
        meta: { title: '资助申请审核', requiresAuth: true }
      }
    ]
  },
  // 404 路由
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // 路由切换时滚动到顶部
  scrollBehavior: () => ({ top: 0 })
})

// 路由守卫（4.x 规范写法）
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 职业学校学生资助管理系统`
  }
  
  // 登录校验
  const isLogin = localStorage.getItem('subsidy_token')
  if (to.meta.requiresAuth && !isLogin) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router