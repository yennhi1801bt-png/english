<template>
  <div>
    <h2 class="page-heading">Courses Management</h2>
    <SearchToolbar v-model="search" @search="applySearch" />
    <DataTable :columns="columns" :rows="filtered" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchToolbar from '../components/SearchToolbar.vue'
import DataTable from '../components/DataTable.vue'
import { courses, filterRows } from '../data/mockData'

const search = ref('')
const query = ref('')

const columns = [
  { key: 'id', label: 'ID', formatId: true },
  { key: 'name', label: 'Course' },
  { key: 'level', label: 'Level' },
  { key: 'fee', label: 'Fee' },
  { key: 'duration', label: 'Duration' },
  { key: 'status', label: 'Status', badge: true }
]

const filtered = computed(() => filterRows(courses, query.value, ['name', 'level']))

function applySearch() {
  query.value = search.value
}
</script>
