import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    siderCollapsed: false // 侧边栏折叠状态
  }),
  actions: {
    // 切换侧边栏折叠状态
    toggleSider() {
      this.siderCollapsed = !this.siderCollapsed
    }
  }
})