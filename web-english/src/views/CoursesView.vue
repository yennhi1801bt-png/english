<template>
  <div class="page-shell">
    <h2 class="page-heading">Danh sách khóa học</h2>
    <p class="page-subtitle">Hệ thống TheCore - Quản lý COURSES</p>
    <SearchToolbar
      v-model="search"
      @search="applySearch"
      @add="openAddCourse"
    />
    <DataTable
      :columns="columns"
      :rows="filtered"
      @edit="editCourse"
      @delete="deleteCourse"
    />

    <div v-if="showModal" class="modal-overlay">
      <div class="modal-box">
        <h2>{{ editingId ? 'Chỉnh sửa khóa học' : 'Thêm khóa học' }}</h2>

        <input v-model="newCourse.courseName" type="text" placeholder="Course Name" />
        <input v-model="newCourse.description" type="text" placeholder="Description" />
        <input v-model="newCourse.note" type="text" placeholder="Note" />

        <div class="modal-actions">
          <button class="btn-cancel" @click="closeModal">Hủy</button>
          <button class="btn-save" @click="saveCourse">Lưu</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchToolbar from '../components/SearchToolbar.vue'
import DataTable from '../components/DataTable.vue'
import { courses, filterRows } from '../data/mockData'

const search = ref('')
const query = ref('')
const showModal = ref(false)
const editingId = ref(null)
const courseList = ref([...courses])
const newCourse = ref({
  courseName: '',
  description: '',
  note: ''
})

const columns = [
  { key: 'id', label: 'ID', formatId: true },
  { key: 'courseName', label: 'Course Name' },
  { key: 'description', label: 'Description' },
  { key: 'note', label: 'Note' },
  { key: 'actions', label: 'Actions', actions: true }
]

const filtered = computed(() =>
  filterRows(courseList.value, query.value, ['courseName', 'description', 'note'])
)

function applySearch(value = search.value) {
  query.value = value
}

function openAddCourse() {
  resetForm()
  showModal.value = true
}

function saveCourse() {
  if (editingId.value) {
    courseList.value = courseList.value.map((course) =>
      course.id === editingId.value ? { ...course, ...newCourse.value } : course
    )
  } else {
    courseList.value.push({
      id: courseList.value.length + 1,
      ...newCourse.value
    })
  }
  resetForm()
  showModal.value = false
}

function editCourse(course) {
  editingId.value = course.id
  newCourse.value = {
    courseName: course.courseName,
    description: course.description,
    note: course.note
  }
  showModal.value = true
}

function deleteCourse(course) {
  courseList.value = courseList.value.filter((item) => item.id !== course.id)
}

function closeModal() {
  resetForm()
  showModal.value = false
}

function resetForm() {
  editingId.value = null
  newCourse.value = {
    courseName: '',
    description: '',
    note: ''
  }
}
</script>
