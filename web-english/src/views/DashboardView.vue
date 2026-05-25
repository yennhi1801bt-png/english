<template>
  <div>
    <h2 class="page-heading">Dashboard Overview</h2>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="label">Total Students</div>
        <div class="value">{{ stats.students }}</div>
      </div>
      <div class="stat-card">
        <div class="label">Teachers</div>
        <div class="value">{{ stats.teachers }}</div>
      </div>
      <div class="stat-card">
        <div class="label">Courses</div>
        <div class="value">{{ stats.courses }}</div>
      </div>
      <div class="stat-card">
        <div class="label">Revenue</div>
        <div class="value">{{ stats.revenue }}</div>
      </div>
    </div>
    <div class="dashboard-panels">
      <section class="panel">
        <h3>Monthly Revenue</h3>
        <div class="chart-bars">
          <div
            v-for="(h, i) in chartHeights"
            :key="i"
            class="chart-bar"
            :style="{ height: h + '%' }"
          />
        </div>
      </section>
      <section class="panel">
        <h3>Recent Activities</h3>
        <ul class="activity-list">
          <li v-for="(act, i) in activities" :key="i">{{ act }}</li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup>
import { activities, chartHeights, dashboardStats } from '../data/mockData'

const stats = dashboardStats
</script>
