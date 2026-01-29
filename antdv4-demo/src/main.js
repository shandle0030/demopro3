import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
// 引入 Ant Design Vue 4.2.6 核心库
import Antd from 'ant-design-vue'
// 引入 Antd 全局样式（4.x 统一入口）
//import 'ant-design-vue/dist/antd.css'
// import 'ant-design-vue/dist/antd/style/css'
// 按需引入常用图标（4.x 必须按需引入，减少体积）
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  DownloadOutlined,
  SearchOutlined,
  //RefreshOutlined, // 【新增】补充导入刷新图标
  DatabaseOutlined,
  PlusCircleOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ArrowLeftOutlined // 可选：顺带注册FormEdit.vue用到的返回箭头，避免后续报错
} from '@ant-design/icons-vue'

// 引入全局样式
import '@/assets/styles/global.less'

// 创建Vue实例
const app = createApp(App)
// 注册Pinia状态管理
app.use(createPinia())
// 注册Vue Router
app.use(router)
// 注册Ant Design Vue
app.use(Antd)

// 全局注册常用图标（可在任意组件直接使用，无需重复引入）
const icons = {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  DownloadOutlined,
  SearchOutlined,
  //RefreshOutlined,
  DatabaseOutlined,
  PlusCircleOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ArrowLeftOutlined
}
Object.keys(icons).forEach(key => {
  app.component(key, icons[key])
})

// 挂载应用到#app
app.mount('#app')