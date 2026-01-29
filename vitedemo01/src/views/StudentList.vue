<template>
  <div class="student-list">
    <!-- 搜索栏（4.x 栅格布局优化） -->
    <a-card :bordered="false" class="search-card" style="margin-bottom: 16px">
      <a-row :gutter="[16, 16]">
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-input 
            v-model:value="searchParams.name" 
            placeholder="学生姓名" 
            allow-clear
          />
        </a-col>
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-input 
            v-model:value="searchParams.class" 
            placeholder="班级" 
            allow-clear
          />
        </a-col>
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-select 
            v-model:value="searchParams.status" 
            placeholder="资助状态" 
            allow-clear
            style="width: 100%"
          >
            <a-select-option value="">全部</a-select-option>
            <a-select-option value="subsidized">已资助</a-select-option>
            <a-select-option value="unsubsidized">未资助</a-select-option>
          </a-select>
        </a-col>
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-space>
            <a-button type="primary" @click="handleSearch">搜索</a-button>
            <a-button @click="resetSearch">重置</a-button>
          </a-space>
        </a-col>
      </a-row>
    </a-card>

    <!-- 学生列表（4.x Table 配置优化） -->
    <a-card :bordered="false">
      <div class="table-header">
        <a-button type="primary" @click="showAddModal = true">
          <template #icon><PlusOutlined /></template>
          添加学生
        </a-button>
      </div>
      
      <a-table
        :columns="columns"
        :data-source="filteredStudentList"
        row-key="id"
        :pagination="{ 
          pageSize: 10, 
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条数据`
        }"
        bordered
        :loading="loading"
      >
        <template #action="{ record }">
          <a-space size="small">
            <a-button type="primary" size="small">编辑</a-button>
            <a-button danger size="small">删除</a-button>
            <a-button 
              size="small" 
              @click="handleApplySubsidy(record)"
              :disabled="record.subsidyStatus === 'subsidized'"
            >
              申请资助
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>

    <!-- 添加学生弹窗（4.x Modal 配置优化） -->
    <a-modal
      v-model:open="showAddModal"
      title="添加学生信息"
      @ok="handleAddStudent"
      @cancel="showAddModal = false"
      :mask-closable="false"
      destroy-on-close
    >
      <a-form 
        :model="addForm" 
        layout="vertical"
        ref="addFormRef"
        :rules="addFormRules"
      >
        <a-form-item label="学生姓名" name="name">
          <a-input v-model:value="addForm.name" placeholder="请输入姓名" />
        </a-form-item>
        <a-form-item label="班级" name="class">
          <a-input v-model:value="addForm.class" placeholder="请输入班级" />
        </a-form-item>
        <a-form-item label="身份证号" name="idCard">
          <a-input v-model:value="addForm.idCard" placeholder="请输入身份证号" />
        </a-form-item>
        <a-form-item label="家庭住址" name="address">
          <a-input v-model:value="addForm.address" placeholder="请输入家庭住址" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import { useRouter } from 'vue-router'

const message = inject('$message')
const router = useRouter()
const addFormRef = ref(null)

// 加载状态
const loading = ref(false)
// 搜索参数
const searchParams = ref({
  name: '',
  class: '',
  status: ''
})
// 添加弹窗状态
const showAddModal = ref(false)
// 添加表单
const addForm = ref({
  name: '',
  class: '',
  idCard: '',
  address: ''
})
// 添加表单校验规则（4.x 规范）
const addFormRules = ref({
  name: [{ required: true, message: '请输入学生姓名', trigger: 'blur' }],
  class: [{ required: true, message: '请输入班级', trigger: 'blur' }],
  idCard: [
    { required: true, message: '请输入身份证号', trigger: 'blur' },
    { pattern: /^\d{18}$/, message: '请输入合法的18位身份证号', trigger: 'blur' }
  ]
})

// 原始学生数据
const studentList = ref([
  {
    id: 1,
    name: '张三',
    class: '22级计算机1班',
    idCard: '110101200401011234',
    address: '北京市朝阳区XX街道',
    subsidyStatus: 'unsubsidized',
    subsidyAmount: 0
  },
  {
    id: 2,
    name: '李四',
    class: '22级机电2班',
    idCard: '110101200402021234',
    address: '北京市海淀区XX街道',
    subsidyStatus: 'subsidized',
    subsidyAmount: 2000
  }
])

// 过滤后的学生列表（4.x 计算属性优化）
const filteredStudentList = computed(() => {
  return studentList.value.filter(item => {
    const nameMatch = item.name.includes(searchParams.value.name)
    const classMatch = item.class.includes(searchParams.value.class)
    const statusMatch = !searchParams.value.status || item.subsidyStatus === searchParams.value.status
    return nameMatch && classMatch && statusMatch
  })
})

// 表格列配置（4.x 规范写法）
const columns = [
  {
    title: '序号',
    key: 'index',
    width: 80,
    render: (_, __, index) => index + 1
  },
  {
    title: '学生姓名',
    dataIndex: 'name',
    key: 'name',
    width: 120
  },
  {
    title: '班级',
    dataIndex: 'class',
    key: 'class',
    width: 180
  },
  {
    title: '身份证号',
    dataIndex: 'idCard',
    key: 'idCard',
    ellipsis: true // 4.x 文本溢出省略
  },
  {
    title: '资助状态',
    dataIndex: 'subsidyStatus',
    key: 'subsidyStatus',
    width: 120,
    render: (status) => {
      return status === 'subsidized' 
        ? <a-tag color="success">已资助</a-tag> 
        : <a-tag color="warning">未资助</a-tag>
    }
  },
  {
    title: '资助金额(元)',
    dataIndex: 'subsidyAmount',
    key: 'subsidyAmount',
    width: 120
  },
  {
    title: '操作',
    key: 'action',
    width: 200,
    slots: { customRender: 'action' }
  }
]

// 搜索处理
const handleSearch = () => {
  loading.value = true
  // 模拟接口请求延迟
  setTimeout(() => {
    loading.value = false
    message.info(`搜索结果：共 ${filteredStudentList.value.length} 条数据`)
  }, 500)
}

// 重置搜索
const resetSearch = () => {
  searchParams.value = {
    name: '',
    class: '',
    status: ''
  }
}

// 添加学生
const handleAddStudent = async () => {
  try {
    // 校验表单
    await addFormRef.value.validate()
    
    const newStudent = {
      id: studentList.value.length + 1,
      ...addForm.value,
      subsidyStatus: 'unsubsidized',
      subsidyAmount: 0
    }
    
    studentList.value.push(newStudent)
    showAddModal.value = false
    message.success('学生信息添加成功')
    
    // 重置表单
    addForm.value = { name: '', class: '', idCard: '', address: '' }
  } catch (error) {
    message.error('表单填写有误，请检查')
    console.error('添加学生校验失败：', error)
  }
}

// 申请资助
const handleApplySubsidy = (record) => {
  router.push({
    path: '/audit',
    query: { studentId: record.id, studentName: record.name }
  })
}
</script>

<style scoped>
.student-list {
  height: 100%;
}

.search-card {
  background: #f9f9f9;
}

.table-header {
  margin-bottom: 16px;
}
</style>