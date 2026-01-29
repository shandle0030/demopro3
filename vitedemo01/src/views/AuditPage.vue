<template>
  <div>
    <a-card :bordered="false" style="margin-bottom: 16px">
      <h3>资助申请审核</h3>
      <a-descriptions :column="2" bordered>
        <a-descriptions-item label="学生姓名">
          {{ studentInfo.name || '未选择学生' }}
        </a-descriptions-item>
        <a-descriptions-item label="学生ID">
          {{ studentInfo.id || '无' }}
        </a-descriptions-item>
      </a-descriptions>
    </a-card>

    <a-card :bordered="false">
      <a-form :model="auditForm" layout="vertical">
        <a-form-item label="选择资助项目">
          <a-select v-model:value="auditForm.projectId" placeholder="请选择资助项目">
            <a-select-option v-for="item in projectList" :key="item.id" :value="item.id">
              {{ item.name }} ({{ item.amount }}元)
            </a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="审核意见">
          <a-textarea v-model:value="auditForm.remark" rows="4" placeholder="请输入审核意见" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" @click="handleAuditPass" style="margin-right: 8px">审核通过</a-button>
          <a-button danger @click="handleAuditReject">审核驳回</a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'

const route = useRoute()
const router = useRouter()

// 学生信息（从路由参数获取）
const studentInfo = ref({
  id: route.query.studentId || '',
  name: route.query.studentName || ''
})

// 资助项目列表
const projectList = ref([
  { id: 1, name: '国家助学金', amount: 2000 },
  { id: 2, name: '免学费补助', amount: 1800 }
])

// 审核表单
const auditForm = ref({
  projectId: '',
  remark: ''
})

// 审核通过
const handleAuditPass = () => {
  if (!auditForm.value.projectId) {
    message.error('请选择资助项目')
    return
  }
  message.success('审核通过，已为学生发放资助')
  router.push('/students')
}

// 审核驳回
const handleAuditReject = () => {
  message.warning('审核驳回')
  router.push('/students')
}

// 初始化：如果没有学生信息，返回学生列表
onMounted(() => {
  if (!studentInfo.value.id) {
    message.warning('未选择学生，返回学生列表')
    router.push('/students')
  }
})
</script>