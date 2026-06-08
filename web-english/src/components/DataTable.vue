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
            <span v-if="col.badge" :class="['badge', badgeClass(row[col.key])]">
              {{ row[col.key] }}
            </span>
            <div v-else-if="col.actions" class="table-actions">
              <button
                v-if="col.students"
                type="button"
                class="table-action table-action-students"
                @click="$emit('students', row)"
              >
                Students
              </button>
              <button
                v-if="col.parents"
                type="button"
                class="table-action table-action-parents"
                @click="$emit('parents', row)"
              >
                Parents
              </button>
              <button
                type="button"
                class="table-action table-action-edit"
                @click="$emit('edit', row)"
              >
                Edit
              </button>
              <button
                type="button"
                class="table-action table-action-delete"
                @click="$emit('delete', row)"
              >
                Delete
              </button>
            </div>
            <template v-else-if="col.formatId">{{ formatId(row[col.key]) }}</template>
            <template v-else>{{ row[col.key] }}</template>
          </td>
        </tr>
        <tr v-if="!rows.length">
          <td :colspan="columns.length" class="empty-cell">Khong co du lieu</td>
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

defineEmits(['students', 'parents', 'edit', 'delete'])

function badgeClass(value) {
  return `badge-${String(value).toLowerCase().replace(/\s+/g, '-')}`
}
</script>
