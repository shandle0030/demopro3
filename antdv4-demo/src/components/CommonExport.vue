<template>
  <a-button
    type="default"
    icon="<DownloadOutlined />"
    @click="exportExcel"
    :disabled="!data.length"
    v-bind="$attrs"
  >
    <slot>导出Excel</slot>
  </a-button>
</template>

<script setup>
import { defineProps } from 'vue'
import { message } from 'ant-design-vue'
import * as XLSX from 'xlsx'

// 接收父组件传参
const props = defineProps({
  data: { type: Array, required: true, default: () => [] }, // 导出数据
  headers: { type: Object, required: true, default: () => {} }, // 导出表头映射
  fileName: { type: String, required: false, default: '导出数据' } // 文件名
})

// Excel导出核心方法
const exportExcel = () => {
  try {
    // 格式化数据：适配表头+处理布尔值/枚举值
    const exportData = props.data.map(item => {
      const row = {}
      Object.keys(props.headers).forEach(key => {
        row[props.headers[key]] = item[key] === true ? '是' : item[key] === false ? '否' : (item[key] || '--')
      })
      return row
    })

    // 创建工作簿和工作表
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')

    // 调整列宽（可选优化）
    const wscols = Object.keys(props.headers).map(() => ({ wch: 20 }))
    ws['!cols'] = wscols

    // 导出文件
    XLSX.writeFile(wb, `${props.fileName}_${new Date().getTime()}.xlsx`)
    message.success('Excel导出成功！')
  } catch (error) {
    message.error('Excel导出失败：请检查数据格式！')
    console.error('Excel导出错误：', error)
  }
}
</script>