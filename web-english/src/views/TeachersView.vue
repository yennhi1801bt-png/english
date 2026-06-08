<template>
  <div class="page-shell">
    <h2 class="page-heading">Danh sách giảng viên</h2>
    <p class="page-subtitle">Hệ thống TheCore - Quản lý TEACHERS</p>

    <SearchToolbar
      v-model="search"
      @search="applySearch"
      @add="openAddTeacher"
    />

    <DataTable
      :columns="columns"
      :rows="filtered"
      @edit="editTeacher"
      @delete="deleteTeacher"
    />

    <div v-if="showModal" class="modal-overlay">
      <div class="modal-box">
        <h2>{{ editingId ? 'Chỉnh sửa giảng viên' : 'Thêm giảng viên' }}</h2>

        <input v-model="newTeacher.username" type="text" placeholder="Username" />
        <input v-model="newTeacher.degree" type="text" placeholder="Degree" />
        <input v-model="newTeacher.note" type="text" placeholder="Note" />

        <div class="modal-actions">
          <button class="btn-cancel" @click="closeModal">Hủy</button>
          <button class="btn-save" @click="saveTeacher">Lưu</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchToolbar from '../components/SearchToolbar.vue'
import DataTable from '../components/DataTable.vue'
import { teachers, filterRows } from '../data/mockData'

const search = ref('')
const query = ref('')
const showModal = ref(false)
const editingId = ref(null)
const teacherList = ref([...teachers])
const newTeacher = ref({
  username: '',
  degree: '',
  note: ''
})

const columns = [
  { key: 'id', label: 'ID', formatId: true },
  { key: 'username', label: 'Username' },
  { key: 'degree', label: 'Degree' },
  { key: 'note', label: 'Note' },
  { key: 'actions', label: 'Actions', actions: true }
]

const filtered = computed(() =>
  filterRows(teacherList.value, query.value, ['username', 'degree', 'note'])
)

function applySearch(value = search.value) {
  query.value = value
}

function openAddTeacher() {
  resetForm()
  showModal.value = true
}

function saveTeacher() {
  if (editingId.value) {
    teacherList.value = teacherList.value.map((teacher) =>
      teacher.id === editingId.value ? { ...teacher, ...newTeacher.value } : teacher
    )
  } else {
    teacherList.value.push({
      id: teacherList.value.length + 1,
      ...newTeacher.value
    })
  }

  resetForm()
  showModal.value = false
}

function editTeacher(teacher) {
  editingId.value = teacher.id
  newTeacher.value = {
    username: teacher.username,
    degree: teacher.degree,
    note: teacher.note
  }
  showModal.value = true
}

function deleteTeacher(teacher) {
  teacherList.value = teacherList.value.filter((item) => item.id !== teacher.id)
}

function closeModal() {
  resetForm()
  showModal.value = false
}

function resetForm() {
  editingId.value = null
  newTeacher.value = {
    username: '',
    degree: '',
    note: ''
  }
}
</script>
