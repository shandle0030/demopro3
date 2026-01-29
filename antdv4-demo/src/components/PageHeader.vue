<template>
  <div class="page-header-container">
    <h2 class="page-title">{{ title }}</h2>
    <p class="page-subtitle" v-if="subTitle">{{ subTitle }}</p>
    <div class="page-line"></div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

// 接收父组件传参
const props = defineProps({
  title: { type: String, required: true },
  subTitle: { type: String, default: '' }
})
</script>

<style scoped lang="less">
.page-header-container {
  margin-bottom: 24px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.page-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 4px 0 0 0;
  line-height: 1.5;
}

.page-line {
  width: 100%;
  height: 1px;
  background: #e5e7eb;
  margin-top: 16px;
}
</style>