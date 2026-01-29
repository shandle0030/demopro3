import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '', // 登录令牌
    userInfo: JSON.parse(localStorage.getItem('userInfo')) || {
      username: '',
      nickname: '',
      role: '' // 角色：admin/editor/guest
    }
  }),
  getters: {
    // 计算属性：是否登录
    isLogin: (state) => !!state.token
  },
  actions: {
    // 登录操作
    login(data) {
      const { token, username, nickname, role } = data
      // 更新Pinia状态
      this.token = token
      this.userInfo = { username, nickname, role }
      // 持久化到localStorage
      localStorage.setItem('token', token)
      localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
    },
    // 退出登录
    logout() {
      // 清空Pinia状态
      this.token = ''
      this.userInfo = { username: '', nickname: '', role: '' }
      // 清空localStorage
      localStorage.removeItem('token')
      localStorage.removeItem('userInfo')
    }
  }
})