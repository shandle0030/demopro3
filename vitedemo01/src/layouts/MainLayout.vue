<template>
  <a-layout style="min-height: 100vh">
    <!-- 侧边栏（4.x 支持 v-model:collapsed 双向绑定） -->
    <a-layout-sider 
      v-model:collapsed="collapsed" 
      theme="light" 
      width="200"
      :trigger="null"
      collapsible
    >
      <div class="logo-container">
        <h1 class="logo" v-show="!collapsed">资助管理系统</h1>
        <h1 class="logo" v-show="collapsed">资助系统</h1>
      </div>
      
      <!-- 4.x Menu 组件：selected-keys 接收数组 -->
      <a-menu
        mode="inline"
        :selected-keys="[$route.name]"
        :open-keys="openKeys"
        @click="handleMenuClick"
        @openChange="handleOpenChange"
        theme="light"
      >
        <a-menu-item key="StudentList">
          <template #icon><UserOutlined /></template>
          学生信息管理
        </a-menu-item>
        <a-menu-item key="SubsidyProject">
          <template #icon><BookOutlined /></template>
          资助项目管理
        </a-menu-item>
        <a-menu-item key="AuditPage">
          <template #icon><CheckCircleOutlined /></template>
          资助申请审核
        </a-menu-item>
      </a-menu>
    </a-layout-sider>

    <!-- 主内容区 -->
    <a-layout>
      <!-- 顶部导航（4.x 布局优化） -->
      <a-layout-header style="background: #fff; padding: 0 24px; border-bottom: 1px solid #e8e8e8">
        <div class="header-left">
          <a-button 
            type="text" 
            @click="collapsed = !collapsed"
            :icon="collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />"
          >
            <template #icon>
              <component :is="collapsed ? 'MenuUnfoldOutlined' : 'MenuFoldOutlined'" />
            </template>
          </a-button>
          <span class="page-title">{{ $route.meta.title }}</span>
        </div>
        <div class="header-right">
          <a-button type="text" @click="handleLogout">退出登录</a-button>
        </div>
      </a-layout-header>

      <!-- 内容区域（4.x 样式优化） -->
      <a-layout-content style="margin: 24px; padding: 24px; background: #fff; border-radius: 8px; min-height: calc(100vh - 160px)">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup>
import { ref, inject, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const message = inject('$message')
const router = useRouter()
const route = useRoute()

// 侧边栏折叠状态
const collapsed = ref(false)
// 菜单展开状态（4.x 必需）
const openKeys = ref([])

// 菜单展开/收起
const handleOpenChange = (keys) => {
  openKeys.value = keys
}

// 菜单点击
const handleMenuClick = ({ key }) => {
  router.push({ name: key })
}

// 退出登录
const handleLogout = () => {
  localStorage.removeItem('subsidy_token')
  message.success('退出成功')
  router.push('/login')
}
</script>

<style scoped>
.logo-container {
  padding: 16px 0;
  text-align: center;
  border-bottom: 1px solid #e8e8e8;
}

.logo {
  font-size: 16px;
  font-weight: 600;
  color: #1890ff;
  margin: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-right {
  display: flex;
  align-items: center;
}

.page-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

:deep(.ant-layout-header) {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

:deep(.ant-menu-inline) {
  border-right: none;
}
</style>