<template>
  <div class="form-edit-page">
    <!-- 公共页面头部 -->
    <PageHeader
      :title="pageTitle"
      sub-title="新增/编辑演示数据 · 带严格表单校验，提交后自动返回数据列表"
    />

    <!-- 表单卡片 -->
    <a-card class="form-card" bordered>
      <a-form
        :model="form"
        :rules="formRules"
        ref="formRef"
        label-col="{ span: 4 }"
        wrapper-col="{ span: 18 }"
        layout="horizontal"
        autocomplete="off"
      >
        <!-- 隐藏ID字段（编辑时用，新增时为空） -->
        <a-form-item name="id" v-show="false">
          <a-input v-model:value="form.id" />
        </a-form-item>

        <!-- 数据名称 -->
        <a-form-item label="数据名称" name="name">
          <a-input
            v-model:value="form.name"
            placeholder="请输入3-20位数据名称"
            max-length="20"
            show-count
            style="width: 60%;"
          />
        </a-form-item>

        <!-- 数据类型 -->
        <a-form-item label="数据类型" name="type">
          <a-select
            v-model:value="form.type"
            placeholder="请选择数据类型"
            style="width: 60%;"
          >
            <a-select-option value="type1">类型一</a-select-option>
            <a-select-option value="type2">类型二</a-select-option>
            <a-select-option value="type3">类型三</a-select-option>
          </a-select>
        </a-form-item>

        <!-- 数据描述 -->
        <a-form-item label="数据描述" name="desc">
          <a-input-textarea
            v-model:value="form.desc"
            placeholder="请输入10-200位数据描述"
            :rows="6"
            max-length="200"
            show-count
            style="width: 80%;"
          />
        </a-form-item>

        <!-- 操作按钮区 -->
        <a-form-item wrapper-col="{ span: 18, offset: 4 }">
          <a-button type="primary" @click="handleSubmit" size="middle">
            {{ isEdit ? '确认编辑' : '确认新增' }}
          </a-button>
          <a-button @click="handleReset" size="middle" style="margin-left: 16px;">
            重置表单
          </a-button>
          <a-button @click="handleBack" size="middle" style="margin-left: 16px;">
            <template #icon><ArrowLeftOutlined /></template>
            返回列表
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
// 引入公共组件
import PageHeader from '@/components/PageHeader.vue'
// 引入Antd图标（4.2.6按需引入）
import { ArrowLeftOutlined } from '@ant-design/icons-vue'
// 引入演示模块接口
import { getDemoDetail, saveDemoData } from '@/api/demo'
// 引入请求辅助工具
import { formatRequestParams } from '@/utils/request'

// 路由实例（获取参数/跳转）
const route = useRoute()
const router = useRouter()

// 表单引用（用于校验/重置）
const formRef = ref(null)
// 路由参数ID（编辑时传，新增时无）
const dataId = route.params.id
// 是否为编辑状态（根据ID是否存在判断）
const isEdit = ref(!!dataId)
// 页面标题（动态区分新增/编辑）
const pageTitle = ref(isEdit.value ? '编辑演示数据' : '新增演示数据')

// 表单数据（与DataList字段完全一致，保证联动）
const form = reactive({
  id: '',
  name: '',
  type: '',
  desc: ''
})

// 表单校验规则（比列表弹窗更严格，独立页增强校验）
const formRules = reactive({
  name: [
    { required: true, message: '请输入数据名称', trigger: 'blur' },
    { min: 3, max: 20, message: '名称长度3-20位', trigger: 'blur' },
    { pattern: /^[^@#$%^&*()_+<>?]+$/, message: '名称不能包含特殊字符', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择数据类型', trigger: 'change' }
  ],
  desc: [
    { required: true, message: '请输入数据描述', trigger: 'blur' },
    { min: 10, max: 200, message: '描述长度10-200位', trigger: 'blur' }
  ]
})

// 页面初始化：编辑状态时回显数据
onMounted(() => {
  if (isEdit.value) {
    loadDataDetail()
  }
})

/**
 * 加载数据详情（编辑时回显）
 */
const loadDataDetail = async () => {
  try {
    const res = await getDemoDetail(dataId)
    // 回显数据（深拷贝避免修改原数据）
    Object.assign(form, { ...res })
    message.success('数据加载成功')
  } catch (error) {
    message.error('数据加载失败：' + error.message)
    // 加载失败返回列表
    handleBack()
  }
}

/**
 * 表单提交（区分新增/编辑）
 */
const handleSubmit = async () => {
  try {
    // 1. 表单前置校验
    await formRef.value.validate()
    // 2. 格式化参数（过滤空值，避免无效参数）
    const submitData = formatRequestParams({ ...form })
    // 3. 调用保存接口
    await saveDemoData(submitData)
    // 4. 提示成功并返回数据列表
    message.success(isEdit.value ? '编辑成功' : '新增成功')
    router.push('/home/demo/list')
  } catch (error) {
    message.error('提交失败：' + (error.message || '系统异常'))
    console.error('表单提交错误：', error)
  }
}

/**
 * 重置表单（恢复初始值/回显值）
 */
const handleReset = () => {
  formRef.value?.resetFields()
  message.info('表单已重置')
}

/**
 * 返回数据列表页
 */
const handleBack = () => {
  router.push('/home/demo/list')
}
</script>

<style scoped lang="less">
// 表单页整体样式
.form-edit-page {
  width: 100%;
}

// 表单卡片样式
.form-card {
  background: @bg-color-white;
  box-shadow: @shadow-sm;
  padding: @spacing-lg;

  :deep(.ant-form-item) {
    margin-bottom: @spacing-md;
  }

  :deep(.ant-input),
  :deep(.ant-select-selector),
  :deep(.ant-input-textarea) {
    border-radius: @border-radius-sm;
  }
}

// 响应式适配（平板/小屏PC）
@media (max-width: 1200px) {
  .form-card {
    :deep(.ant-form-item-label) {
      text-align: left !important;
    }
    :deep(.ant-form-item) {
      label-col: {
        span: 6 !important;
      }
      wrapper-col: {
        span: 18 !important;
      }
    }
  }
}

@media (max-width: 768px) {
  .form-card {
    :deep(.ant-form-item) {
      label-col: {
        span: 8 !important;
      }
      wrapper-col: {
        span: 16 !important;
      }
    }
    :deep(.ant-input),
    :deep(.ant-select-selector),
    :deep(.ant-input-textarea) {
      width: 100% !important;
    }
  }
}
</style>