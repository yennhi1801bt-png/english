<template>
  <div class="page-shell">
    <h2 class="page-heading">Danh sách học sinh</h2>
    <p class="page-subtitle">Hệ thống TheCore - Quản lý STUDENTS</p>
    <SearchToolbar
      v-model="search"
      @search="applySearch"
      @add="openAddStudent"
    />
    <DataTable
      :columns="columns"
      :rows="filtered"
      @parents="openParents"
      @edit="editStudent"
      @delete="deleteStudent"
    />

    <div v-if="showModal" class="modal-overlay">
      <div class="modal-box">
        <h2>{{ editingId ? 'Chỉnh sửa học sinh' : 'Thêm học sinh' }}</h2>

        <input v-model="newStudent.name" type="text" placeholder="Tên học sinh" />
        <input v-model="newStudent.email" type="email" placeholder="Email" />
        <input v-model="newStudent.phone" type="text" placeholder="Số điện thoại" />
        <input v-model="newStudent.course" type="text" placeholder="Khóa học" />

        <div class="modal-actions">
          <button class="btn-cancel" @click="closeModal">Hủy</button>
          <button class="btn-save" @click="saveStudent">Lưu</button>
        </div>
      </div>
    </div>

    <div v-if="showParentsDrawer" class="drawer-overlay" @click.self="closeParents">
      <aside class="parents-drawer" aria-label="Parents and guardians">
        <header class="drawer-header">
          <div>
            <h2>Parents & Guardians</h2>
            <p>For: {{ selectedStudent?.name }} (ID: {{ selectedStudent?.id }})</p>
          </div>
          <button type="button" class="drawer-close" aria-label="Close" @click="closeParents">×</button>
        </header>

        <div class="drawer-body">
          <section class="drawer-section">
            <h3>Current Links</h3>
            <div v-if="currentLinks.length" class="parent-link-list">
              <div v-for="link in currentLinks" :key="link.id" class="parent-link-card">
                <span class="parent-relation">{{ link.relationship }}</span>
                <strong>{{ link.name }}</strong>
                <button type="button" class="btn-remove-link" @click="removeParentLink(link.id)">
                  Remove
                </button>
              </div>
            </div>
            <p v-else class="drawer-empty">No linked parents yet.</p>
          </section>

          <section class="drawer-section">
            <h3>Link New Parent</h3>
            <label class="drawer-field">
              <span>Select Parent *</span>
              <select v-model="selectedParentId">
                <option
                  v-for="parent in parentOptions"
                  :key="parent.id"
                  :value="parent.id"
                >
                  {{ parent.name }} (Phone: {{ parent.phone }} | ID: {{ parent.id }})
                </option>
              </select>
            </label>
            <label class="drawer-field">
              <span>Relationship *</span>
              <select v-model="selectedRelationship">
                <option>Father</option>
                <option>Mother</option>
                <option>Guardian</option>
              </select>
            </label>
            <button type="button" class="btn-link-parent" @click="linkParentToStudent">
              Link Parent to Student
            </button>
          </section>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchToolbar from '../components/SearchToolbar.vue'
import DataTable from '../components/DataTable.vue'
import { students, filterRows } from '../data/mockData'

const search = ref('')
const query = ref('')
const showModal = ref(false)
const showParentsDrawer = ref(false)
const editingId = ref(null)
const selectedStudent = ref(null)
const selectedParentId = ref(2)
const selectedRelationship = ref('Mother')
const studentList = ref([...students])
const newStudent = ref({
  name: '',
  email: '',
  phone: '',
  course: '',
  status: 'Active'
})

const parentOptions = [
  { id: 1, name: 'Le Van Father', phone: '0901111111' },
  { id: 2, name: 'Pham Thi Mother', phone: '0902222222' },
  { id: 3, name: 'Vo Thanh Guardian', phone: '0903333333' }
]

const parentLinks = ref({
  1: [{ id: 1, name: 'Le Van Father', relationship: 'Father' }]
})

const columns = [
  { key: 'id', label: 'ID', formatId: true },
  { key: 'name', label: 'Full Name' },
  { key: 'email', label: 'Email Address' },
  { key: 'phone', label: 'Phone Number' },
  { key: 'course', label: 'Course' },
  { key: 'status', label: 'Activated', badge: true },
  { key: 'actions', label: 'Actions', actions: true, parents: true }
]

const filtered = computed(() =>
  filterRows(studentList.value, query.value, ['name', 'email', 'phone', 'course'])
)

const currentLinks = computed(() => {
  if (!selectedStudent.value) return []
  return parentLinks.value[selectedStudent.value.id] ?? []
})

function applySearch(value = search.value) {
  query.value = value
}

function openAddStudent() {
  resetForm()
  showModal.value = true
}

function saveStudent() {
  if (editingId.value) {
    studentList.value = studentList.value.map((student) =>
      student.id === editingId.value ? { ...student, ...newStudent.value } : student
    )
  } else {
    studentList.value.push({
      id: studentList.value.length + 1,
      ...newStudent.value
    })
  }

  resetForm()
  showModal.value = false
}

function openParents(student) {
  selectedStudent.value = student
  selectedParentId.value = parentOptions[1]?.id ?? parentOptions[0]?.id
  selectedRelationship.value = 'Mother'
  showParentsDrawer.value = true
}

function closeParents() {
  showParentsDrawer.value = false
  selectedStudent.value = null
}

function linkParentToStudent() {
  if (!selectedStudent.value) return
  const parent = parentOptions.find((item) => item.id === Number(selectedParentId.value))
  if (!parent) return

  const studentId = selectedStudent.value.id
  const existingLinks = parentLinks.value[studentId] ?? []
  const nextLink = {
    id: parent.id,
    name: parent.name,
    relationship: selectedRelationship.value
  }

  parentLinks.value = {
    ...parentLinks.value,
    [studentId]: [
      ...existingLinks.filter((link) => link.id !== parent.id),
      nextLink
    ]
  }
}

function removeParentLink(parentId) {
  if (!selectedStudent.value) return
  const studentId = selectedStudent.value.id
  parentLinks.value = {
    ...parentLinks.value,
    [studentId]: (parentLinks.value[studentId] ?? []).filter((link) => link.id !== parentId)
  }
}

function editStudent(student) {
  editingId.value = student.id
  newStudent.value = {
    name: student.name,
    email: student.email,
    phone: student.phone,
    course: student.course,
    status: student.status
  }
  showModal.value = true
}

function deleteStudent(student) {
  studentList.value = studentList.value.filter((item) => item.id !== student.id)
}

function closeModal() {
  resetForm()
  showModal.value = false
}

function resetForm() {
  editingId.value = null
  newStudent.value = {
    name: '',
    email: '',
    phone: '',
    course: '',
    status: 'Active'
  }
}
</script>
