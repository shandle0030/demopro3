<template>
  <a-layout style="height: 100%;">
    <!-- 侧边栏 -->
    <a-layout-sider
      v-model:collapsed="siderCollapsed"
      width="200"
      theme="light"
      trigger="null"
      collapsible
      style="box-shadow: 2px 0 8px rgba(0,0,0,0.05);"
    >
      <!-- 侧边栏Logo -->
      <div class="sider-logo">
        <span v-show="!siderCollapsed" class="logo-text">Antd Vue 4.2.6 演示</span>
      </div>
      <!-- 侧边栏菜单 -->
      <a-menu
        mode="inline"
        :selected-keys="[$route.fullPath]"
        :collapsed="siderCollapsed"
        style="height: 100%; border-right: 0; margin-top: 16px;"
      >
        <a-menu-item key="/home/dashboard">
          <template #icon><UserOutlined /></template>
          <span>仪表盘</span>
        </a-menu-item>
        <a-sub-menu key="demo" title="功能演示">
          <template #icon><SearchOutlined /></template>
          <a-menu-item key="/home/demo/list">数据列表</a-menu-item>
          <a-menu-item key="/home/demo/form">表单编辑</a-menu-item>
        </a-sub-menu>
      </a-menu>
    </a-layout-sider>

    <!-- 主内容布局 -->
    <a-layout>
      <!-- 顶栏 -->
      <a-layout-header style="padding: 0 24px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
        <div class="header-left">
          <!-- 折叠/展开按钮 -->
          <a-button
            type="text"
            @click="toggleSider"
            style="font-size: 16px; margin-right: 24px;"
          >  
            <template #icon>
              <MenuUnfoldOutlined  v-if="siderCollapsed" />
              <MenuFoldOutlined v-else/>
            </template>
           </a-button>
        </div>
        <div class="header-right">
          <!-- 用户信息 -->
          <span class="user-nickname">{{ userInfo.nickname || '管理员' }}</span>
          <a-avatar size="32" style="margin: 0 16px;">
            <template #icon><UserOutlined /></template>
          </a-avatar>
          <!-- 退出登录按钮 -->
          <a-button type="text"  @click="handleLogout" danger>
            <template #icon><LogoutOutlined /></template>
            退出
          </a-button>
        </div>
      </a-layout-header>

      <!-- 页面内容区 -->
      <a-layout-content style="margin: 24px; padding: 24px; background: #fff; border-radius: 8px; min-height: calc(100vh - 136px);">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup>
import { h } from 'vue';
import { useRoute } from 'vue-router'
import { useUserStore } from '@/store/userStore'
import { useAppStore } from '@/store/appStore'
import { message } from 'ant-design-vue'

// 路由实例
const $route = useRoute()
// 状态管理
const userStore = useUserStore()
const appStore = useAppStore()
// 解构状态
const { siderCollapsed } = appStore
const { userInfo, logout } = userStore

// 切换侧边栏折叠
const toggleSider = () => {
  appStore.toggleSider()
}

// 退出登录
const handleLogout = () => {
  logout()
  message.success('退出登录成功！')
  window.location.href = '/login'
}
</script>

<style scoped lang="less">
// 侧边栏Logo
.sider-logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1677ff;
  font-weight: 600;
  font-size: 16px;
  border-bottom: 1px solid #f0f0f0;

  .logo-text {
    margin-left: 8px;
  }
}

// 顶栏布局
.header-left, .header-right {
  height: 64px;
  display: flex;
  align-items: center;
}

.header-right {
  float: right;
  .user-nickname {
    color: #333;
    font-size: 14px;
  }
}
</style>