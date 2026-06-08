<template>
  <div class="page-shell">
    <div class="page-title-row">
      <div>
        <h2 class="page-heading">Dashboard Overview</h2>
        <p class="page-subtitle">Hệ thống TheCore - Tổng quan số liệu học viên</p>
      </div>
    </div>
    <div class="stats-grid">
      <div
        v-for="item in statItems"
        :key="item.label"
        class="stat-card"
      >
        <div class="stat-icon" :class="item.tone">{{ item.icon }}</div>
        <div>
          <div class="label">{{ item.label }}</div>
          <div class="value" :class="item.tone">{{ item.value }}</div>
        </div>
      </div>
    </div>
    <div class="dashboard-panels">
      <section class="panel">
        <h3>Doanh thu 6 tháng qua (VND)</h3>
        <div class="chart-card">
          <div class="chart-grid">
            <span>150M</span>
            <span>100M</span>
            <span>50M</span>
            <span>0</span>
          </div>
          <div class="chart-bars">
            <div
              v-for="(h, i) in chartValues"
              :key="i"
              class="chart-column"
            >
              <div
                class="chart-bar"
                :class="{ 'is-current': i === chartValues.length - 1 }"
                :style="{ height: h + '%' }"
              ></div>
              <span>{{ months[i] }}</span>
            </div>
          </div>
        </div>
      </section>
      <section class="panel recent-panel">
        <h3>Hoạt động gần đây</h3>
        <ul class="activity-list">
          <li v-for="act in recentActivities" :key="act.text">
            <span class="activity-dot"></span>
            <div>
              <strong>{{ act.text }}</strong>
              <small>{{ act.time }}</small>
            </div>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup>
import { chartHeights, dashboardStats } from '../data/mockData'

const stats = dashboardStats
const months = ['Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26', 'Jun 26']
const chartValues = chartHeights.slice(0, 6)
const statItems = [
  { label: 'Total Students', value: stats.students, icon: 'S', tone: 'blue' },
  { label: 'Total Teachers', value: stats.teachers, icon: 'T', tone: 'purple' },
  { label: 'Total Courses', value: stats.courses, icon: 'C', tone: 'green' },
  { label: 'Revenue', value: `${stats.revenue}M đ`, icon: '$', tone: 'amber' }
]

const recentActivities = [
  { text: 'Admin updated teacher01 salary', time: '10 mins ago' },
  { text: 'teacher01 marked attendance for Java01', time: '2 hours ago' },
  { text: 'Admin enrolled Lê Hoàng Phúc into Java01', time: '1 day ago' }
]
</script>
