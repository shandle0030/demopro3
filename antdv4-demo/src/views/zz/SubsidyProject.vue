<template>
  <div class="subsidy-project">
    <!-- 搜索栏：适配4.x栅格响应式+清空功能 -->
    <a-card :bordered="false" class="search-card" style="margin-bottom: 16px">
      <a-row :gutter="[16, 16]">
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-input
            v-model:value="searchParams.name"
            placeholder="资助项目名称"
            allow-clear
          />
        </a-col>
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-select
            v-model:value="searchParams.status"
            placeholder="项目状态"
            allow-clear
            style="width: 100%"
          >
            <a-select-option value="">全部</a-select-option>
            <a-select-option value="active">启用</a-select-option>
            <a-select-option value="inactive">停用</a-select-option>
          </a-select>
        </a-col>
        <a-col :xs="24" :sm="12" :md="8" :lg="12">
          <a-space>
            <a-button type="primary" @click="handleSearch">搜索</a-button>
            <a-button @click="resetSearch">重置</a-button>
          </a-space>
        </a-col>
      </a-row>
    </a-card>

    <!-- 项目列表：4.x Table配置+边框+加载状态 -->
    <a-card :bordered="false">
      <div class="table-header">
        <a-button type="primary" @click="handleAdd">
          <template #icon><PlusOutlined /></template>
          新增资助项目
        </a-button>
      </div>
      <a-table
        :columns="columns"
        :data-source="filteredProjectList"
        row-key="id"
        bordered
        :loading="loading"
        :pagination="{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 个项目`
        }"
      >
        <!-- 状态列自定义渲染：4.x Tag颜色规范 -->
        <template #status="{ record }">
          <a-tag :color="record.status === 'active' ? 'success' : 'default'">
            {{ record.status === 'active' ? '启用' : '停用' }}
          </a-tag>
        </template>
        <!-- 操作列：状态切换+编辑+删除，禁用互斥状态 -->
        <template #action="{ record }">
          <a-space size="small">
            <a-button
              :type="record.status === 'active' ? 'default' : 'primary'"
              size="small"
              @click="toggleStatus(record)"
            >
              {{ record.status === 'active' ? '停用' : '启用' }}
            </a-button>
            <a-button type="primary" size="small" @click="handleEdit(record)">
              编辑
            </a-button>
            <a-button danger size="small" @click="handleDelete(record.id)">
              删除
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>

    <!-- 新增/编辑项目弹窗：4.x Modal规范+表单校验 -->
    <a-modal
      v-model:open="showModal"
      :title="modalTitle"
      @ok="handleSave"
      @cancel="showModal = false"
      :mask-closable="false"
      destroy-on-close
      width="500px"
    >
      <a-form
        ref="formRef"
        :model="formData"
        layout="vertical"
        :rules="formRules"
      >
        <a-form-item label="项目名称" name="name">
          <a-input
            v-model:value="formData.name"
            placeholder="请输入资助项目名称（如：国家助学金）"
            maxlength="50"
            show-count
          />
        </a-form-item>
        <a-form-item label="资助金额（元）" name="amount">
          <a-input
            v-model:value="formData.amount"
            placeholder="请输入单次资助金额"
            type="number"
            min="0"
            step="100"
          />
        </a-form-item>
        <a-form-item label="项目说明" name="desc">
          <a-textarea
            v-model:value="formData.desc"
            placeholder="请输入项目适用范围、申请条件等说明"
            rows="4"
            maxlength="200"
            show-count
          />
        </a-form-item>
        <a-form-item label="初始状态" name="status" v-if="!editId">
          <a-radio-group v-model:value="formData.status">
            <a-radio value="active">启用</a-radio>
            <a-radio value="inactive">停用</a-radio>
          </a-radio-group>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import { PlusOutlined } from '@ant-design/icons-vue'

// 注入全局message（4.x provide/inject规范）
const message = inject('$message')
// 表单Ref
const formRef = ref(null)

// 基础状态：加载、弹窗显隐、编辑ID（区分新增/编辑）
const loading = ref(false)
const showModal = ref(false)
const editId = ref('')
// 弹窗标题（根据编辑状态动态变化）
const modalTitle = computed(() => editId.value ? '编辑资助项目' : '新增资助项目')

// 搜索参数：项目名称、状态
const searchParams = ref({
  name: '',
  status: ''
})

// 表单数据：新增/编辑通用
const formData = ref({
  name: '',
  amount: '',
  desc: '',
  status: 'active' // 新增默认启用
})

// 表单校验规则（4.x 异步校验兼容，必填+格式校验）
const formRules = ref({
  name: [
    { required: true, message: '请输入项目名称', trigger: 'blur' },
    { min: 2, max: 50, message: '名称长度2-50字符', trigger: 'blur' }
  ],
  amount: [
    { required: true, message: '请输入资助金额', trigger: 'blur' },
    { type: 'number', min: 0, message: '金额必须为非负数字', trigger: 'blur' }
  ],
  desc: [
    { required: true, message: '请输入项目说明', trigger: 'blur' },
    { min: 5, max: 200, message: '说明长度5-200字符', trigger: 'blur' }
  ]
})

// 模拟项目数据（实际对接后端接口）
const projectList = ref([
  { id: 1, name: '国家助学金', amount: 2000, desc: '面向家庭经济困难的全日制中职在校学生，每年发放一次', status: 'active' },
  { id: 2, name: '免学费补助', amount: 1800, desc: '面向所有全日制中职在校学生，覆盖学费全额', status: 'active' },
  { id: 3, name: '校内奖学金', amount: 1000, desc: '面向品学兼优的中职学生，每学期评选一次', status: 'inactive' },
  { id: 4, name: '临时困难补助', amount: 500, desc: '面向突发家庭困难的学生，按需申请', status: 'active' }
])

// 过滤后的项目列表（根据搜索参数动态计算）
const filteredProjectList = computed(() => {
  return projectList.value.filter(item => {
    const nameMatch = item.name.includes(searchParams.value.name)
    const statusMatch = !searchParams.value.status || item.status === searchParams.value.status
    return nameMatch && statusMatch
  })
})

// 表格列配置（4.x 规范，固定宽度+溢出省略+自定义插槽）
const columns = [
  { title: '序号', key: 'index', width: 80, render: (_, __, idx) => idx + 1 },
  { title: '项目名称', dataIndex: 'name', key: 'name', width: 180 },
  { title: '资助金额（元）', dataIndex: 'amount', key: 'amount', width: 140 },
  { title: '项目说明', dataIndex: 'desc', key: 'desc', ellipsis: true }, // 4.x 文本溢出省略
  { title: '状态', key: 'status', width: 100, slots: { customRender: 'status' } },
  { title: '操作', key: 'action', width: 240, slots: { customRender: 'action' } }
]

// 搜索处理：模拟接口加载延迟
const handleSearch = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    message.info(`搜索结果：共 ${filteredProjectList.value.length} 个资助项目`)
  }, 500)
}

// 重置搜索参数
const resetSearch = () => {
  searchParams.value = { name: '', status: '' }
}

// 新增项目：重置表单+打开弹窗
const handleAdd = () => {
  editId.value = ''
  formData.value = { name: '', amount: '', desc: '', status: 'active' }
  showModal.value = true
  // 重置表单校验状态（4.x 关键）
  nextTick(() => formRef.value?.resetFields())
}

// 编辑项目：赋值数据+打开弹窗
const handleEdit = (record) => {
  editId.value = record.id
  formData.value = { ...record }
  showModal.value = true
  nextTick(() => formRef.value?.resetFields())
}

// 保存项目：新增/编辑复用，4.x 异步表单校验
const handleSave = async () => {
  try {
    // 手动触发表单校验
    await formRef.value.validate()
    if (editId.value) {
      // 编辑逻辑：更新现有数据
      const idx = projectList.value.findIndex(item => item.id === editId.value)
      projectList.value[idx] = { ...formData.value, id: editId.value }
      message.success('资助项目编辑成功')
    } else {
      // 新增逻辑：生成唯一ID+添加数据
      const newId = Math.max(...projectList.value.map(item => item.id)) + 1
      projectList.value.push({ ...formData.value, id: newId })
      message.success('资助项目新增成功')
    }
    showModal.value = false
  } catch (error) {
    message.error('表单填写有误，请检查！')
    console.error('项目保存校验失败：', error)
  }
}

// 切换项目状态：添加确认提示，防止误操作
const toggleStatus = (record) => {
  const targetStatus = record.status === 'active' ? '停用' : '启用'
  message.confirm({
    title: `确认${targetStatus}该项目？`,
    content: `项目【${record.name}】${targetStatus}后，将${targetStatus === '停用' ? '无法' : '可以'}被学生申请`,
    onOk: () => {
      record.status = targetStatus === '启用' ? 'active' : 'inactive'
      message.success(`项目【${record.name}】${targetStatus}成功`)
    }
  })
}

// 删除项目：确认提示+过滤数据
const handleDelete = (id) => {
  const project = projectList.value.find(item => item.id === id)
  message.confirm({
    title: '确认删除该资助项目？',
    content: `删除后项目【${project.name}】将无法恢复，请谨慎操作！`,
    danger: true,
    onOk: () => {
      projectList.value = projectList.value.filter(item => item.id !== id)
      message.success('资助项目删除成功')
    }
  })
}
</script>

<style scoped>
.subsidy-project {
  height: 100%;
}
.search-card {
  background: #f9f9f9;
}
.table-header {
  margin-bottom: 16px;
}
/* 适配4.x表单元素间距 */
:deep(.ant-form-item) {
  margin-bottom: 16px;
}
</style>