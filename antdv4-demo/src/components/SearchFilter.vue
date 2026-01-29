<template>
  <a-form :model="searchForm" inline @finish="handleSearch" class="search-form">
    <template v-for="field in fields" :key="field.key">
      <a-form-item :label="field.label" :name="field.key">
        <!-- 输入框 -->
        <a-input
          v-if="field.type === 'input'"
          v-model:value="searchForm[field.key]"
          :placeholder="field.placeholder || '请输入'"
          style="width: 200px;"
        />
        <!-- 下拉选择框 -->
        <a-select
          v-if="field.type === 'select'"
          v-model:value="searchForm[field.key]"
          :placeholder="field.placeholder || '请选择'"
          style="width: 200px;"
        >
          <a-select-option
            v-for="option in field.options"
            :key="option.value"
            :value="option.value"
          >
            {{ option.label }}
          </a-select-option>
        </a-select>
      </a-form-item>
    </template>
    <a-form-item>
      <a-button type="primary" html-type="submit" icon="<SearchOutlined />">
        搜索
      </a-button>
      <a-button @click="handleReset" icon="<RefreshOutlined />" style="margin-left: 8px;">
        重置
      </a-button>
    </a-form-item>
  </a-form>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { defineProps, defineEmits } from 'vue'

// 接收父组件传参
const props = defineProps({
  fields: { type: Array, required: true, default: () => [] } // 搜索字段配置
})

// 向父组件派发事件
const emit = defineEmits(['search', 'reset'])

// 搜索表单数据
const searchForm = reactive({})

// 初始化搜索表单
const initSearchForm = () => {
  props.fields.forEach(field => {
    searchForm[field.key] = ''
  })
}

// 初始化执行
initSearchForm()

// 搜索处理
const handleSearch = () => {
  emit('search', { ...searchForm })
}

// 重置处理
const handleReset = () => {
  initSearchForm()
  emit('reset')
}

// 监听字段变化（可选）
watch(() => props.fields, () => {
  initSearchForm()
}, { deep: true })
</script>

<style scoped lang="less">
.search-form {
  padding: 16px;
  background: #f9fafb;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
}
</style>