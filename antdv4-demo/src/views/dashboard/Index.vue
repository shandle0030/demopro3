<template>
  <div class="dashboard-page">
    <!-- 页面头部 -->
    <PageHeader
      title="仪表盘"
      sub-title="系统数据概览 · 实时更新"
    />

    <!-- 数据统计卡片（第一行） -->
    <a-row :gutter="16" class="stat-card-row mb-md">
      <a-col :span="6">
        <a-card class="stat-card">
          <a-statistic
            title="总数据量"
            :value="statData.totalCount"
            :precision="0"
            value-style="{ color: '@primary-color' }"
          >
            <template #prefix>
              <a-icon component="DatabaseOutlined" style="color: #1677ff; font-size: 24px;" />
            </template>
          </a-statistic>
          <div class="stat-trend mt-sm">
            <span class="trend-up">
              <a-icon component="ArrowUpOutlined" /> {{ statData.countTrend }}%
            </span>
            <span class="trend-desc">较昨日</span>
          </div>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card class="stat-card">
          <a-statistic
            title="今日新增"
            :value="statData.todayAdd"
            :precision="0"
            value-style="{ color: '@success-color' }"
          >
            <template #prefix>
              <a-icon component="PlusCircleOutlined" style="color: #52c41a; font-size: 24px;" />
            </template>
          </a-statistic>
          <div class="stat-trend mt-sm">
            <span class="trend-up">
              <a-icon component="ArrowUpOutlined" /> {{ statData.addTrend }}%
            </span>
            <span class="trend-desc">较昨日</span>
          </div>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card class="stat-card">
          <a-statistic
            title="待处理"
            :value="statData.pendingCount"
            :precision="0"
            value-style="{ color: '@warning-color' }"
          >
            <template #prefix>
              <a-icon component="ClockCircleOutlined" style="color: #faad14; font-size: 24px;" />
            </template>
          </a-statistic>
          <div class="stat-trend mt-sm">
            <span class="trend-down">
              <a-icon component="ArrowDownOutlined" /> {{ statData.pendingTrend }}%
            </span>
            <span class="trend-desc">较昨日</span>
          </div>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card class="stat-card">
          <a-statistic
            title="成功率"
            :value="statData.successRate"
            :precision="2"
            suffix="%"
            value-style="{ color: '@info-color' }"
          >
            <template #prefix>
              <a-icon component="CheckCircleOutlined" style="color: #1890ff; font-size: 24px;" />
            </template>
          </a-statistic>
          <div class="stat-trend mt-sm">
            <span class="trend-up">
              <a-icon component="ArrowUpOutlined" /> {{ statData.rateTrend }}%
            </span>
            <span class="trend-desc">较昨日</span>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 数据进度+最近数据列表 -->
    <a-row :gutter="16" class="content-row">
      <!-- 左侧进度统计 -->
      <a-col :span="8">
        <a-card title="业务进度统计" bordered>
          <div class="progress-item mb-md" v-for="item in progressData" :key="item.id">
            <div class="progress-header">
              <span class="progress-name">{{ item.name }}</span>
              <span class="progress-percent">{{ item.percent }}%</span>
            </div>
            <a-progress :percent="item.percent" :status="item.status" stroke-width="6" />
          </div>
        </a-card>
      </a-col>

      <!-- 右侧最近数据列表 -->
      <a-col :span="16">
        <a-card title="最近操作数据" bordered>
          <a-table
            :columns="tableColumns"
            :data-source="recentData"
            bordered
            :pagination="false"
            row-key="id"
            size="middle"
          >
            <template #status="{ record }">
              <a-tag :color="record.status === '正常' ? 'success' : record.status === '异常' ? 'error' : 'warning'">
                {{ record.status }}
              </a-tag>
            </template>
            <template #operate="{ record }">
              <a-button type="link" size="small">查看详情</a-button>
            </template>
          </a-table>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/store/userStore'
// 引入公共组件
import PageHeader from '@/components/PageHeader.vue'
// 引入Antd图标（4.2.6按需引入）
import {
  DatabaseOutlined,
  PlusCircleOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons-vue'
// 引入工具函数
import { formatTime } from '@/utils/request'

// 用户状态（获取当前登录用户）
const userStore = useUserStore()

// 统计卡片数据
const statData = ref({
  totalCount: 1286, // 总数据量
  countTrend: 8.2, // 总数据量涨幅
  todayAdd: 68, // 今日新增
  addTrend: 12.5, // 今日新增涨幅
  pendingCount: 12, // 待处理
  pendingTrend: 20, // 待处理降幅
  successRate: 98.65, // 成功率
  rateTrend: 0.85 // 成功率涨幅
})

// 进度统计数据
const progressData = ref([
  { id: 1, name: '数据导入', percent: 85, status: 'active' },
  { id: 2, name: 'Excel导出', percent: 100, status: 'success' },
  { id: 3, name: '批量操作', percent: 60, status: 'normal' },
  { id: 4, name: '权限同步', percent: 30, status: 'exception' }
])

// 最近数据列表列配置
const tableColumns = ref([
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80, align: 'center' },
  { title: '数据名称', dataIndex: 'name', key: 'name', width: 180 },
  { title: '操作人', dataIndex: 'operator', key: 'operator', width: 120 },
  { title: '操作时间', dataIndex: 'operateTime', key: 'operateTime', width: 180 },
  { title: '状态', key: 'status', width: 100, align: 'center', slots: { customRender: 'status' } },
  { title: '操作', key: 'operate', width: 120, align: 'center', slots: { customRender: 'operate' } }
])

// 最近数据列表模拟数据
const recentData = ref([])

// 页面初始化
onMounted(() => {
  // 模拟加载最近数据
  loadRecentData()
  // 控制台打印当前登录用户
  console.log('当前登录用户：', userStore.userInfo)
})

// 加载最近操作数据
const loadRecentData = () => {
  // 生成模拟数据
  const mockData = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    name: `演示数据${i + 1}`,
    operator: userStore.userInfo.nickname || '管理员',
    operateTime: formatTime(new Date(new Date().getTime() - i * 30 * 60 * 1000)),
    status: i % 3 === 0 ? '正常' : i % 3 === 1 ? '异常' : '待处理'
  }))
  recentData.value = mockData
}
</script>

<style scoped lang="less">
// 仪表盘整体样式
.dashboard-page {
  width: 100%;
  height: 100%;
}

// 统计卡片
.stat-card {
  height: 100%;
  .ant-statistic-title {
    color: @text-color-secondary;
    font-size: @font-size-sm;
  }
  .ant-statistic-content {
    font-size: @font-size-lg;
    font-weight: 600;
  }
  .stat-trend {
    display: flex;
    align-items: center;
    margin-top: 8px;
    .trend-up {
      color: @success-color;
      font-size: @font-size-xs;
      margin-right: 4px;
    }
    .trend-down {
      color: @error-color;
      font-size: @font-size-xs;
      margin-right: 4px;
    }
    .trend-desc {
      color: @text-color-placeholder;
      font-size: @font-size-xs;
    }
  }
}

// 进度统计
.progress-item {
  .progress-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 4px;
    .progress-name {
      color: @text-color-primary;
      font-size: @font-size-sm;
    }
    .progress-percent {
      color: @text-color-secondary;
      font-size: @font-size-xs;
    }
  }
}

// 响应式适配
@media (max-width: 1200px) {
  .content-row {
    .ant-col {
      width: 100% !important;
      margin-bottom: @spacing-md;
    }
  }
}
</style>