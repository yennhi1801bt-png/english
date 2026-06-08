<template>
  <div class="page-shell">
    <h2 class="page-heading">Nhật ký Học phí</h2>
    <p class="page-subtitle">Hệ thống TheCore - Quản lý PAYMENTS</p>
    <SearchToolbar
      v-model="search"
      @search="applySearch"
      @add="openAddPayment"
    />
    <DataTable
      :columns="columns"
      :rows="filtered"
      @edit="editPayment"
      @delete="deletePayment"
    />

    <div v-if="showModal" class="modal-overlay">
      <div class="modal-box">
        <h2>{{ editingId ? 'Edit Payment' : 'Add Payment' }}</h2>

        <input v-model="newPayment.student" type="text" placeholder="Student" />
        <input v-model="newPayment.course" type="text" placeholder="Course" />
        <input v-model="newPayment.amount" type="text" placeholder="Amount" />
        <input v-model="newPayment.date" type="text" placeholder="Date" />
        <input v-model="newPayment.status" type="text" placeholder="Status" />
        <input v-model="newPayment.note" type="text" placeholder="Note" />

        <div class="modal-actions">
          <button class="btn-cancel" @click="closeModal">Cancel</button>
          <button class="btn-save" @click="savePayment">Save</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchToolbar from '../components/SearchToolbar.vue'
import DataTable from '../components/DataTable.vue'
import { filterRows } from '../data/mockData'

const search = ref('')
const query = ref('')
const showModal = ref(false)
const editingId = ref(null)
const paymentList = ref([
  {
    id: 1,
    student: 'Le Hoang Phuc',
    course: 'Java Programming',
    amount: '5,000,000 đ',
    date: '2026-05-01',
    status: 'Paid',
    note: 'Standard full term tuition'
  },
  {
    id: 2,
    student: 'Pham Ngoc Anh',
    course: 'Java Programming',
    amount: '5,000,000 đ',
    date: '2026-05-02',
    status: 'Paid',
    note: 'Standard full term tuition'
  },
  {
    id: 3,
    student: 'Vo Minh Quan',
    course: 'Database',
    amount: '4,500,000 đ',
    date: '2026-05-03',
    status: 'Unpaid',
    note: 'Pending collection'
  }
])

const newPayment = ref(createEmptyPayment())

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'student', label: 'Student name' },
  { key: 'course', label: 'Course name' },
  { key: 'amount', label: 'Amount' },
  { key: 'date', label: 'Payment date' },
  { key: 'status', label: 'Status', badge: true },
  { key: 'note', label: 'Note' },
  { key: 'actions', label: 'Actions', actions: true }
]

const filtered = computed(() =>
  filterRows(paymentList.value, query.value, ['student', 'course', 'amount', 'date', 'status', 'note'])
)

function applySearch(value = search.value) {
  query.value = value
}

function openAddPayment() {
  resetForm()
  showModal.value = true
}

function savePayment() {
  if (editingId.value) {
    paymentList.value = paymentList.value.map((payment) =>
      payment.id === editingId.value ? { ...payment, ...newPayment.value } : payment
    )
  } else {
    paymentList.value.push({
      id: paymentList.value.length + 1,
      ...newPayment.value
    })
  }
  resetForm()
  showModal.value = false
}

function editPayment(payment) {
  editingId.value = payment.id
  newPayment.value = { ...payment }
  showModal.value = true
}

function deletePayment(payment) {
  paymentList.value = paymentList.value.filter((item) => item.id !== payment.id)
}

function closeModal() {
  resetForm()
  showModal.value = false
}

function resetForm() {
  editingId.value = null
  newPayment.value = createEmptyPayment()
}

function createEmptyPayment() {
  return {
    student: '',
    course: '',
    amount: '',
    date: '',
    status: 'Paid',
    note: ''
  }
}
</script>
