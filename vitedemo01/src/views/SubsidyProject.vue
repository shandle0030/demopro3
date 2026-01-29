<template>
  <div>
    <a-card :bordered="false">
      <a-table
        :columns="columns"
        :data-source="projectList"
        row-key="id"
        :pagination="{ pageSize: 10 }"
      >
        <template #status="{ record }">
          <a-tag :color="record.status === 'active' ? 'success' : 'default'">
            {{ record.status === 'active' ? '启用' : '停用' }}
          </a-tag>
        </template>
        <template #action="{ record }">
          <a-space>
            <a-button type="primary" size="small">编辑</a-button>
            <a-button 
              :type="record.status === 'active' ? 'default' : 'primary'" 
              size="small"
              @click="toggleStatus(record)"
            >
              {{ record.status === 'active' ? '停用' : '启用' }}
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>
 </div>
</template>

<script setup>
import { ref } from 'vue'
import { message } from 'ant-design-vue'

// 资助项目模拟数据
const projectList = ref([
  {
    id: 1,
    name: '国家助学金',
    amount: 2000,
    desc: '面向家庭经济困难的全日制中职学生',
    status: 'active'
  },
  {
    id: 2,
    name: '免学费补助',
    amount: 1800,
    desc: '面向所有全日制中职在校学生',
    status: 'active'
  },
  {
    id: 3,
    name: '校内奖学金',
    amount: 1000,
    desc: '面向品学兼优的中职学生',
    status: 'inactive'
  }
])

// 表格列配置
const columns = [
  { title: '序号', key: 'index', render: (_, __, index) => index + 1 },
  { title: '项目名称', dataIndex: 'name', key: 'name' },
  { title: '资助金额(元)', dataIndex: 'amount', key: 'amount' },
  { title: '项目说明', dataIndex: 'desc', key: 'desc' },
  { title: '状态', key: 'status', slots: { customRender: 'status' } },
  { title: '操作', key: 'action', slots: { customRender: 'action' } }
]

// 切换项目状态
const toggleStatus = (record) => {
  record.status = record.status === 'active' ? 'inactive' : 'active'
  message.success(`项目${record.status === 'active' ? '启用' : '停用'}成功`)
}
</script>