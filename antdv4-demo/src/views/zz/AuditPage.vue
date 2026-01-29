<template>
  <div class="audit-page">
    <!-- 学生基础信息：4.x Descriptions描述列表+边框 -->
    <a-card :bordered="false" style="margin-bottom: 16px">
      <h3 style="margin-bottom: 16px; font-size: 16px; font-weight: 500">
        资助申请审核 - 学生信息
      </h3>
      <a-descriptions :column="2" bordered :loading="!studentInfo.id">
        <a-descriptions-item label="学生ID" style="color: #666">
          {{ studentInfo.id || '未选择学生' }}
        </a-descriptions-item>
        <a-descriptions-item label="学生姓名" style="font-weight: 500">
          {{ studentInfo.name || '未选择学生' }}
        </a-descriptions-item>
        <a-descriptions-item label="审核状态" span="2">
          <a-tag color="processing">待审核</a-tag>
        </a-descriptions-item>
      </a-descriptions>
    </a-card>

    <!-- 审核表单：4.x 垂直布局+强校验 -->
    <a-card :bordered="false">
      <a-form
        ref="formRef"
        :model="auditForm"
        layout="vertical"
        :rules="auditRules"
        style="max-width: 600px"
      >
        <a-form-item label="选择资助项目" name="projectId">
          <a-select
            v-model:value="auditForm.projectId"
            placeholder="请选择要发放的资助项目（仅展示启用状态）"
            style="width: 100%"
            allow-clear
          >
            <a-select-option
              v-for="item in activeProjectList"
              :key="item.id"
              :value="item.id"
            >
              {{ item.name }} - 资助金额：{{ item.amount }} 元
              <span style="color: #1890ff; margin-left: 8px">(启用)</span>
            </a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="审核意见" name="remark">
          <a-textarea
            v-model:value="auditForm.remark"
            placeholder="请输入审核意见（通过/驳回原因）"
            rows="5"
            maxlength="300"
            show-count
          />
        </a-form-item>
        <a-form-item label="资助金额确认（元）" name="amount">
          <a-input
            v-model:value="auditForm.amount"
            type="number"
            disabled
            style="background: #f5f5f5"
          />
          <p style="margin-top: 8px; color: #666; font-size: 12px">
            金额由所选资助项目自动填充，不可修改
          </p>
        </a-form-item>
        <a-form-item>
          <a-space size="large">
            <a-button type="primary" size="large" @click="handlePass">
              审核通过
            </a-button>
            <a-button danger size="large" @click="handleReject">
              审核驳回
            </a-button>
            <a-button size="large" @click="handleBack">
              返回列表
            </a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// 注入全局message、路由/路由参数（4.x 组合式API）
const message = inject('$message')
const route = useRoute()
const router = useRouter()
const formRef = ref(null)

// 学生信息：从路由参数获取（学生列表跳转传参）
const studentInfo = ref({
  id: route.query.studentId || '',
  name: route.query.studentName || ''
})

// 所有资助项目（模拟数据，和SubsidyProject.vue一致）
const allProjectList = ref([
  { id: 1, name: '国家助学金', amount: 2000, desc: '面向家庭经济困难的全日制中职在校学生', status: 'active' },
  { id: 2, name: '免学费补助', amount: 1800, desc: '面向所有全日制中职在校学生', status: 'active' },
  { id: 3, name: '校内奖学金', amount: 1000, desc: '面向品学兼优的中职学生', status: 'inactive' },
  { id: 4, name: '临时困难补助', amount: 500, desc: '面向突发家庭困难的学生', status: 'active' }
])

// 启用状态的项目列表（审核仅能选择启用的项目）
const activeProjectList = computed(() => {
  return allProjectList.value.filter(item => item.status === 'active')
})

// 审核表单数据
const auditForm = ref({
  projectId: '', // 选中的项目ID
  remark: '',    // 审核意见
  amount: ''     // 自动填充的资助金额
})

// 审核表单校验规则（4.x 必填写校验）
const auditRules = ref({
  projectId: [{ required: true, message: '请选择资助项目', trigger: 'change' }],
  remark: [
    { required: true, message: '请输入审核意见', trigger: 'blur' },
    { min: 5, max: 300, message: '意见长度5-300字符', trigger: 'blur' }
  ]
})

// 监听项目选择：自动填充资助金额（4.x 即时联动）
watch(
  () => auditForm.value.projectId,
  (newId) => {
    if (newId) {
      const project = allProjectList.value.find(item => item.id === newId)
      auditForm.value.amount = project?.amount || ''
    } else {
      auditForm.value.amount = ''
    }
  },
  { immediate: true }
)

// 页面初始化：无学生信息则返回学生列表
onMounted(() => {
  if (!studentInfo.value.id || !studentInfo.value.name) {
    message.warning('未选择待审核学生，自动返回学生列表！')
    setTimeout(() => router.push('/students'), 1000)
  }
})

// 审核通过：表单校验+结果反馈+返回列表
const handlePass = async () => {
  try {
    await formRef.value.validate()
    message.success({
      content: `审核通过！已为学生【${studentInfo.value.name}】发放【${
        allProjectList.value.find(item => item.id === auditForm.value.projectId)?.name
      }】${auditForm.value.amount}元`,
      duration: 3
    })
    setTimeout(() => router.push('/students'), 1500)
  } catch (error) {
    message.error('审核表单填写有误，请检查！')
    console.error('审核通过校验失败：', error)
  }
}

// 审核驳回：表单校验+结果反馈+返回列表
const handleReject = async () => {
  try {
    await formRef.value.validate()
    message.warning({
      content: `审核驳回！学生【${studentInfo.value.name}】的资助申请已驳回，原因：${auditForm.value.remark}`,
      duration: 3
    })
    setTimeout(() => router.push('/students'), 1500)
  } catch (error) {
    message.error('请填写驳回原因！')
    console.error('审核驳回校验失败：', error)
  }
}

// 直接返回学生列表
const handleBack = () => {
  router.push('/students')
}
</script>

<style scoped>
.audit-page {
  height: 100%;
}
/* 适配4.x描述列表样式 */
:deep(.ant-descriptions-item-label) {
  font-weight: 500;
}
/* 审核按钮间距 */
:deep(.ant-btn) {
  min-width: 120px;
}
</style>