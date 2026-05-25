<template>
  <div class="data-table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key">{{ col.label }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row[rowKey]">
          <td v-for="col in columns" :key="col.key">
            <span v-if="col.badge" class="badge">{{ row[col.key] }}</span>
            <template v-else-if="col.formatId">{{ formatId(row[col.key]) }}</template>
            <template v-else>{{ row[col.key] }}</template>
          </td>
        </tr>
        <tr v-if="!rows.length">
          <td :colspan="columns.length" style="text-align: center; color: var(--muted)">
            Không có dữ liệu
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { formatId } from '../data/mockData'

defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, required: true },
  rowKey: { type: String, default: 'id' }
})
</script>
