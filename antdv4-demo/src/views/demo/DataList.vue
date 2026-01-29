<template>
  <div class="data-list-page">
    <!-- 页面头部 -->
    <PageHeader title="数据列表演示" sub-title="支持增删改查、多条件搜索、Excel导出、批量操作" />

    <!-- 搜索筛选栏 -->
    <SearchFilter :fields="searchFields" @search="handleSearch" @reset="handleReset" />

    <!-- 操作按钮栏 -->
    <div class="operate-bar">
      <a-button type="primary" icon="<PlusOutlined />" @click="handleAdd">
        新增数据
      </a-button>
      <a-button
        danger
        icon="<DeleteOutlined />"
        @click="handleBatchDelete"
        :disabled="selectedRowKeys.length === 0"
        style="margin-left: 8px;"
      >
        批量删除
      </a-button>
      <CommonExport
        :data="tableData"
        :headers="exportHeaders"
        fileName="演示数据列表"
        style="margin-left: 8px;"
      />
    </div>

    <!-- 数据表格 -->
    <a-table
      :columns="columns"
      :data-source="tableData"
      :pagination="pagination"
      :row-selection="{
        type: 'checkbox',
        selectedRowKeys,
        onChange: handleSelectChange
      }"
      row-key="id"
      bordered
      style="margin-top: 16px;"
    >
      <!-- 操作列插槽 -->
      <template #operation="{ record }">
        <a-button type="link" icon="<EditOutlined />" @click="handleEdit(record)">
          编辑
        </a-button>
        <a-button type="link" danger icon="<DeleteOutlined />" @click="handleDelete(record.id)">
          删除
        </a-button>
      </template>
    </a-table>

    <!-- 新增/编辑弹窗（Antd Vue 4.x v-model:open） -->
    <a-modal
      v-model:open="modalOpen"
      :title="modalTitle"
      width="500px"
      @ok="handleModalSubmit"
      @cancel="handleModalCancel"
    >
      <a-form
        :model="form"
        :rules="formRules"
        ref="modalFormRef"
        label-col="{ span: 6 }"
        wrapper-col="{ span: 18 }"
      >
        <a-form-item label="数据名称" name="name">
          <a-input v-model:value="form.name" placeholder="请输入数据名称" />
        </a-form-item>
        <a-form-item label="数据类型" name="type">
          <a-select v-model:value="form.type" placeholder="请选择数据类型">
            <a-select-option value="type1">类型一</a-select-option>
            <a-select-option value="type2">类型二</a-select-option>
            <a-select-option value="type3">类型三</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="数据描述" name="desc">
          <a-input-textarea v-model:value="form.desc" placeholder="请输入数据描述" rows="3" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
// 引入公共组件
import PageHeader from '@/components/PageHeader.vue'
import SearchFilter from '@/components/SearchFilter.vue'
import CommonExport from '@/components/CommonExport.vue'
// 引入模拟接口
import { getDemoList, deleteDemoData } from '@/api/demo'

// 路由实例
const router = useRouter()

// 模拟初始数据
const tableData = ref([])
// 分页配置
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0
})
// 选中的行KEY
const selectedRowKeys = ref([])
// 搜索字段配置（传给公共搜索组件）
const searchFields = ref([
  { label: '数据名称', key: 'name', type: 'input', placeholder: '请输入数据名称' },
  { label: '数据类型', key: 'type', type: 'select', placeholder: '请选择', options: [
    { label: '类型一', value: 'type1' },
    { label: '类型二', value: 'type2' },
    { label: '类型三', value: 'type3' }
  ]}
])
// Excel导出表头配置
const exportHeaders = ref({
  id: 'ID',
  name: '数据名称',
  type: '数据类型',
  desc: '数据描述',
  createTime: '创建时间'
})

// 表格列配置
const columns = ref([
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80, align: 'center' },
  { title: '数据名称', dataIndex: 'name', key: 'name', width: 180 },
  { title: '数据类型', dataIndex: 'type', key: 'type', width: 120, customRender: (val) => val === 'type1' ? '类型一' : val === 'type2' ? '类型二' : '类型三' },
  { title: '数据描述', dataIndex: 'desc', key: 'desc' },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 180 },
  { title: '操作', key: 'operation', width: 160, align: 'center', slots: { customRender: 'operation' } }
])

// 弹窗相关
const modalOpen = ref(false)
const modalTitle = ref('新增数据')
const modalFormRef = ref(null)
// 弹窗表单数据
const form = reactive({
  id: '',
  name: '',
  type: '',
  desc: ''
})
// 弹窗表单校验规则
const formRules = reactive({
  name: [{ required: true, message: '请输入数据名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择数据类型', trigger: 'change' }],
  desc: [{ required: true, message: '请输入数据描述', trigger: 'blur' }]
})

// 页面初始化加载数据
onMounted(() => {
  loadData()
})

// 加载数据列表
const loadData = async (params = {}) => {
  try {
    const res = await getDemoList({ ...params, ...pagination.value })
    tableData.value = res.list
    pagination.value.total = res.total
  } catch (error) {
    message.error('数据加载失败：' + error.message)
  }
}

// 搜索处理
const handleSearch = (params) => {
  pagination.value.current = 1
  loadData(params)
}

// 重置搜索
const handleReset = () => {
  pagination.value.current = 1
  loadData()
}

// 选择行变化
const handleSelectChange = (keys) => {
  selectedRowKeys.value = keys
}

// 新增数据
const handleAdd = () => {
  modalTitle.value = '新增数据'
  // 重置表单
  modalFormRef.value?.resetFields()
  // 清空表单数据
  Object.assign(form, { id: '', name: '', type: '', desc: '' })
  modalOpen.value = true
}

// 编辑数据
const handleEdit = (record) => {
  modalTitle.value = '编辑数据'
  // 重置表单
  modalFormRef.value?.resetFields()
  // 赋值表单数据
  Object.assign(form, { ...record })
  modalOpen.value = true
}

// 删除单条数据
const handleDelete = async (id) => {
  try {
    await deleteDemoData(id)
    tableData.value = tableData.value.filter(item => item.id !== id)
    pagination.value.total = tableData.value.length
    message.success('删除成功！')
  } catch (error) {
    message.error('删除失败：' + error.message)
  }
}

// 批量删除
const handleBatchDelete = async () => {
  try {
    // 模拟批量删除
    tableData.value = tableData.value.filter(item => !selectedRowKeys.value.includes(item.id))
    pagination.value.total = tableData.value.length
    selectedRowKeys.value = []
    message.success('批量删除成功！')
  } catch (error) {
    message.error('批量删除失败：' + error.message)
  }
}

// 弹窗确认提交
const handleModalSubmit = async () => {
  try {
    // 表单校验
    await modalFormRef.value.validate()
    if (form.id) {
      // 编辑逻辑
      const index = tableData.value.findIndex(item => item.id === form.id)
      tableData.value[index] = { ...tableData.value[index], ...form }
      message.success('编辑成功！')
    } else {
      // 新增逻辑
      const newData = {
        id: Date.now(), // 模拟ID
        name: form.name,
        type: form.type,
        desc: form.desc,
        createTime: new Date().toLocaleString()
      }
      tableData.value.unshift(newData)
      pagination.value.total = tableData.value.length
      message.success('新增成功！')
    }
    modalOpen.value = false
  } catch (error) {
    message.error('提交失败：' + error.message)
  }
}

// 弹窗取消
const handleModalCancel = () => {
  modalOpen.value = false
  modalFormRef.value?.resetFields()
}
</script>

<style scoped lang="less">
// 操作按钮栏
.operate-bar {
  margin-top: 16px;
  display: flex;
  align-items: center;
}
</style>