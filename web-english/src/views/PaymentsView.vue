<template>
  <div>
    <h2 class="page-heading">Payments / Revenue</h2>
    <SearchToolbar v-model="search" @search="applySearch" />
    <DataTable :columns="columns" :rows="filtered" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchToolbar from '../components/SearchToolbar.vue'
import DataTable from '../components/DataTable.vue'
import { payments, filterRows } from '../data/mockData'

const search = ref('')
const query = ref('')

const columns = [
  { key: 'id', label: 'ID', formatId: true },
  { key: 'student', label: 'Student' },
  { key: 'course', label: 'Course' },
  { key: 'amount', label: 'Amount' },
  { key: 'date', label: 'Date' },
  { key: 'status', label: 'Status', badge: true }
]

const filtered = computed(() =>
  filterRows(payments, query.value, ['student', 'course'])
)

function applySearch() {
  query.value = search.value
}
</script>
