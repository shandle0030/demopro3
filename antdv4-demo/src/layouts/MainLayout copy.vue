<template>
  <a-layout class="main-layout" style="min-height: 100vh">
    <!-- 侧边栏：折叠状态绑定+事件监听，功能不变 -->
    <a-layout-sider
      :collapsed="siderCollapsed"
      @collapse="handleSiderCollapse"
      trigger="null"
      collapsible
      width="200"
      collapsed-width="80"
      class="main-sider"
    >
      <div class="logo-container">
        <h1 class="logo-text" v-show="!siderCollapsed">Antd Vue4 演示</h1>
        <h1 class="logo-text-mini" v-show="siderCollapsed">演示</h1>
      </div>
      <!-- 侧边栏菜单：静态图标 #icon 插槽，写法不变（正确） -->
      <a-menu
        theme="dark"
        mode="inline"
        :selected-keys="[$route.path]"
        :inline-collapsed="siderCollapsed"
        style="height: 100%; border-right: 0; padding-top: 16px"
      >
        <a-menu-item key="/home/dashboard">
          <template #icon>
            <DatabaseOutlined />
          </template>
          <span>仪表盘</span>
        </a-menu-item>
        <a-menu-item key="/home/demo/list">
          <template #icon>
            <TableOutlined />
          </template>
          <span>数据列表演示</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>

    <!-- 主内容区 -->
    <a-layout>
      <!-- 顶部导航栏：核心修复「折叠按钮动态图标」，其余不变 -->
      <a-layout-header class="header-container">
        <a-button
          type="text"
          icon-only
          @click="siderCollapsed = !siderCollapsed"
          class="collapse-btn"
          title="折叠/展开侧边栏"
        >
          <!-- 修复：用 Vue 内置 <component> 动态渲染图标，替代插值语法 -->
          <template #icon>
            <component :is="siderCollapsed ? MenuUnfoldOutlined : MenuFoldOutlined" />
          </template>
        </a-button>

        <!-- 退出按钮：静态图标 #icon 插槽，写法不变（正确） -->
        <div class="user-info">
          <span class="user-name">{{ userStore.userInfo.nickname || '系统管理员' }}</span>
          <a-button type="text" @click="handleLogout" class="logout-btn">
            <template #icon>
              <LogoutOutlined />
            </template>
            退出登录
          </a-button>
        </div>
      </a-layout-header>

      <!-- 页面内容容器 -->
      <a-layout-content class="content-container">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
// 引入Pinia用户状态
import { useUserStore } from '@/store/userStore'
// 引入权限工具
import { clearAuthStorage } from '@/utils/auth'
// 引入所需图标（main.js已全局注册，此处直接使用）
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DatabaseOutlined,
  TableOutlined,
  LogoutOutlined
} from '@ant-design/icons-vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

// 侧边栏折叠状态（响应式变量）
const siderCollapsed = ref(false)

// 监听Sider折叠事件，同步状态（保证折叠功能生效）
const handleSiderCollapse = (collapsed) => {
  siderCollapsed.value = collapsed
}

// 退出登录逻辑
const handleLogout = () => {
  userStore.$reset()
  clearAuthStorage()
  message.success('退出登录成功')
  router.push('/login')
}
</script>

<style scoped lang="less">
@import '@/assets/styles/variables.less';

// 整体布局
.main-layout {
  --antd-wave-shadow-color: @primary-color;
}

// 侧边栏样式
.main-sider {
  background-color: #001529;
  .ant-menu-dark.ant-menu-inline {
    background-color: transparent;
  }
}

// 侧边栏Logo
.logo-container {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #001529;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  .logo-text, .logo-text-mini {
    color: #fff;
    font-weight: 600;
    margin: 0;
  }
  .logo-text {
    font-size: @font-size-md;
  }
  .logo-text-mini {
    font-size: @font-size-sm;
  }
}

// 顶部导航栏
.header-container {
  background: @bg-color-white;
  padding: 0 @spacing-md;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: @shadow-sm;
  position: relative;
  z-index: 10;

  // 折叠按钮：点击区域+hover反馈，样式不变
  .collapse-btn {
    font-size: @font-size-lg;
    color: @text-color-primary;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    &:hover {
      background-color: rgba(22, 119, 255, 0.1);
      color: @primary-color;
    }
    :deep(.anticon) {
      font-size: 20px;
    }
  }

  // 用户信息
  .user-info {
    display: flex;
    align-items: center;
    .user-name {
      color: @text-color-primary;
      margin-right: @spacing-md;
      font-weight: 500;
    }
    .logout-btn {
      color: @text-color-secondary;
      &:hover {
        color: @error-color;
      }
    }
  }
}

// 主内容区样式
.content-container {
  margin: @spacing-md;
  padding: @spacing-lg;
  background: @bg-color-white;
  border-radius: @border-radius-md;
  min-height: calc(100vh - 64px - 32px);
  box-shadow: @shadow-sm;
}

// 响应式适配
@media (max-width: 768px) {
  .content-container {
    margin: @spacing-sm;
    padding: @spacing-md;
  }
  .collapse-btn {
    width: 40px !important;
    height: 40px !important;
    :deep(.anticon) {
      font-size: 18px !important;
    }
  }
}
</style>