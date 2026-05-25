<template>
  <div>
    <h2 class="page-heading">Teachers Management</h2>
    <SearchToolbar v-model="search" @search="applySearch" />
    <DataTable :columns="columns" :rows="filtered" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchToolbar from '../components/SearchToolbar.vue'
import DataTable from '../components/DataTable.vue'
import { teachers, filterRows } from '../data/mockData'

const search = ref('')
const query = ref('')

const columns = [
  { key: 'id', label: 'ID', formatId: true },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'subject', label: 'Subject' },
  { key: 'status', label: 'Status', badge: true }
]

const filtered = computed(() =>
  filterRows(teachers, query.value, ['name', 'email', 'phone', 'subject'])
)

function applySearch() {
  query.value = search.value
}
</script>
