<template>
  <div>
    <h2 class="page-heading">Students Management</h2>
    <SearchToolbar v-model="search" @search="applySearch" />
    <DataTable :columns="columns" :rows="filtered" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchToolbar from '../components/SearchToolbar.vue'
import DataTable from '../components/DataTable.vue'
import { students, filterRows } from '../data/mockData'

const search = ref('')
const query = ref('')

const columns = [
  { key: 'id', label: 'ID', formatId: true },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'course', label: 'Course' },
  { key: 'status', label: 'Status', badge: true }
]

const filtered = computed(() =>
  filterRows(students, query.value, ['name', 'email', 'phone', 'course'])
)

function applySearch() {
  query.value = search.value
}
</script>
