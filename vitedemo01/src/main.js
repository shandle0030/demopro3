import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 按需引入 Ant Design Vue 核心组件（4.x 推荐方式）
import { 
  Button, Card, Form, Input, InputPassword, Layout, Menu, 
  Table, Modal, Select, Tag, Space, Descriptions, TextArea,
  message, Drawer 
} from 'ant-design-vue'
import { 
  UserOutlined, BookOutlined, CheckCircleOutlined, 
  PlusOutlined, MenuUnfoldOutlined, MenuFoldOutlined 
} from '@ant-design/icons-vue'

// 引入全局样式
import 'ant-design-vue/dist/reset.css'

const app = createApp(App)

// 注册全局组件
app.use(Button).use(Card).use(Form).use(Input).use(InputPassword)
   .use(Layout).use(Menu).use(Table).use(Modal).use(Select)
   .use(Tag).use(Space).use(Descriptions).use(TextArea).use(Drawer)

// 注册全局图标
app.component('UserOutlined', UserOutlined)
app.component('BookOutlined', BookOutlined)
app.component('CheckCircleOutlined', CheckCircleOutlined)
app.component('PlusOutlined', PlusOutlined)
app.component('MenuUnfoldOutlined', MenuUnfoldOutlined)
app.component('MenuFoldOutlined', MenuFoldOutlined)

// 全局挂载 message
app.config.globalProperties.$message = message
app.provide('$message', message)

app.use(router)
app.mount('#app')