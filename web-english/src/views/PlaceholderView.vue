<template>
  <div class="page-shell">
    <template v-if="config.layout === 'attendance'">
      <h2 class="page-heading">Attendance Manager</h2>
      <div class="attendance-meta panel-card">
        <strong>Class: Java01</strong>
        <strong>Shift: Shift 1 (07:00 - 09:00)</strong>
        <strong>Date: 2026-05-29</strong>
      </div>
      <div class="warning-strip">
        Ca học chưa bắt đầu. Thời gian ca học: 07:00 - 09:00 (Hiện tại: 11:15). Trạng thái điểm danh bị khóa (Chỉ Xem).
      </div>
      <DataTable :columns="config.columns" :rows="rows" />
      <div class="page-actions">
        <button class="btn-save btn-disabled">Save Attendance</button>
      </div>
    </template>

    <template v-else-if="config.layout === 'scoreboards'">
      <h2 class="page-heading">Scoreboards Manager</h2>
      <div class="scoreboard-grid">
        <aside class="panel-card student-list-panel">
          <h3>Học sinh lớp giảng dạy</h3>
          <input
            v-model="scoreboardSearch"
            class="module-input"
            type="text"
            placeholder="Tìm kiếm học sinh..."
          />
          <button
            v-for="student in filteredScoreStudents"
            :key="student.id"
            class="student-list-item"
            :class="{ active: student.id === selectedScoreStudentId }"
            @click="selectedScoreStudentId = student.id"
          >
            {{ student.name }}
          </button>
        </aside>
        <section class="panel-card score-panel">
          <h3>{{ selectedScoreStudent.name }} - Điểm số</h3>
          <div class="score-table-wrap">
            <table class="score-table">
              <thead>
                <tr>
                  <th>Môn học / Course</th>
                  <th>Quá trình (30%)</th>
                  <th>Giữa kỳ (30%)</th>
                  <th>Cuối kỳ (40%)</th>
                  <th>Điểm TB</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="score in draftScores" :key="score.course">
                  <td><strong>{{ score.course }}</strong></td>
                  <td>
                    <input
                      v-model="score.process"
                      type="text"
                      inputmode="decimal"
                      @focus="$event.target.select()"
                      @click.stop
                    />
                  </td>
                  <td>
                    <input
                      v-model="score.midterm"
                      type="text"
                      inputmode="decimal"
                      @focus="$event.target.select()"
                      @click.stop
                    />
                  </td>
                  <td>
                    <input
                      v-model="score.final"
                      type="text"
                      inputmode="decimal"
                      @focus="$event.target.select()"
                      @click.stop
                    />
                  </td>
                  <td class="score-average">{{ calculateAverage(score) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="page-actions">
            <button class="btn-save" @click="openScoreModal">Save Changes</button>
          </div>
        </section>
      </div>

      <div v-if="showScoreModal" class="modal-overlay" @click.self="closeScoreModal">
        <div class="modal-box score-modal-box">
          <header class="score-modal-header">
            <div>
              <h2>Add Course Scoreboard</h2>
              <p>Link grade records to student</p>
            </div>
            <button type="button" class="drawer-close" aria-label="Close" @click="closeScoreModal">×</button>
          </header>

          <label class="score-modal-field">
            <span>Student</span>
            <input :value="selectedScoreStudent.name" type="text" readonly />
          </label>

          <label class="score-modal-field">
            <span>Course *</span>
            <select v-model="scoreForm.course">
              <option
                v-for="score in draftScores"
                :key="score.course"
                :value="score.course"
              >
                {{ score.course }}
              </option>
            </select>
          </label>

          <label class="score-modal-field">
            <span>Process Score (30%)</span>
            <input v-model="scoreForm.process" type="text" inputmode="decimal" />
          </label>

          <label class="score-modal-field">
            <span>Midterm Score (30%)</span>
            <input v-model="scoreForm.midterm" type="text" inputmode="decimal" />
          </label>

          <label class="score-modal-field">
            <span>Final Score (40%)</span>
            <input v-model="scoreForm.final" type="text" inputmode="decimal" />
          </label>

          <label class="score-modal-field">
            <span>Note</span>
            <input v-model="scoreForm.note" type="text" />
          </label>

          <button class="btn-save score-modal-save" @click="saveScoreChanges">Save Changes</button>
        </div>
      </div>
    </template>

    <template v-else-if="config.layout === 'salaries'">
      <h2 class="page-heading">Teacher Payroll</h2>
      <p class="page-subtitle">Bảng lương Giáo viên thực tế</p>
      <div class="payroll-filter panel-card">
        <strong>Filter Month/Year:</strong>
        <select v-model="salaryMonth" aria-label="Filter salary month">
          <option v-for="month in salaryMonths" :key="month" :value="month">
            Tháng {{ month }}
          </option>
        </select>
        <select v-model="salaryYear" aria-label="Filter salary year">
          <option v-for="year in salaryYears" :key="year" :value="year">
            Năm {{ year }}
          </option>
        </select>
        <button class="btn-save">+ Add Salary</button>
      </div>
      <DataTable :columns="config.columns" :rows="filteredSalaryRows" />
      <div class="payroll-summary">
        <button class="table-action table-action-edit">Auto Count</button>
        <span>Hệ thống tự động đếm các ca dạy thực tế đã điểm danh thành công.</span>
        <div class="summary-card">
          <small>CALCULATED TOTAL PAYROLL</small>
          <strong>{{ salaryTotal }}</strong>
        </div>
      </div>
    </template>

    <template v-else>
      <h2 class="page-heading">{{ pageHeading }}</h2>
      <p class="page-subtitle">Hệ thống TheCore - Quản lý {{ config.code }}</p>

      <SearchToolbar v-model="search" @search="applySearch" @add="openAdd" />
      <DataTable
        :columns="config.columns"
        :rows="filtered"
        @students="openClassRoster"
        @edit="editRow"
        @delete="deleteRow"
      />

      <div v-if="showModal" class="modal-overlay">
        <div class="modal-box">
          <h2>{{ editingId ? `Edit ${config.singular}` : `Add ${config.singular}` }}</h2>
          <input
            v-for="field in editableFields"
            :key="field.key"
            v-model="form[field.key]"
            :placeholder="field.label"
            type="text"
          />
          <div class="modal-actions">
            <button class="btn-cancel" @click="closeModal">Cancel</button>
            <button class="btn-save" @click="saveRow">Save</button>
          </div>
        </div>
      </div>

      <div v-if="showClassRoster" class="drawer-overlay" @click.self="closeClassRoster">
        <aside class="parents-drawer class-roster-modal" aria-label="Class roster">
          <header class="drawer-header">
            <div>
              <h2>Class Roster: {{ selectedClass?.className }}</h2>
              <p>{{ enrolledStudents.length }} / {{ classCapacity }} Enrolled</p>
            </div>
            <button type="button" class="drawer-close" aria-label="Close" @click="closeClassRoster">×</button>
          </header>

          <div class="drawer-body">
            <label class="drawer-field">
              <span>Assigned Teacher</span>
              <select v-model="assignedTeacher">
                <option>teacher01 (Nguyen Van A)</option>
                <option>teacher02 (Tran Thi B)</option>
              </select>
            </label>

            <section class="drawer-section">
              <h3>Enrolled Students</h3>
              <div class="class-student-list">
                <div
                  v-for="student in enrolledStudents"
                  :key="student.id"
                  class="class-student-card"
                >
                  <strong>{{ student.name }}</strong>
                  <span>Student ID: {{ student.id }}</span>
                  <button type="button" class="btn-remove-link" @click="dropClassStudent(student.id)">
                    Drop
                  </button>
                </div>
              </div>
            </section>

            <section class="drawer-section">
              <label class="drawer-field">
                <span>Enroll Student *</span>
                <select v-model="selectedEnrollStudentId">
                  <option
                    v-for="student in availableStudents"
                    :key="student.id"
                    :value="student.id"
                  >
                    {{ student.name }} (ID: {{ student.id }})
                  </option>
                </select>
              </label>
              <label class="drawer-field">
                <span>Note</span>
                <input v-model="rosterNote" type="text" placeholder="Add dynamic course requirements..." />
              </label>
              <button type="button" class="btn-link-parent" @click="enrollClassStudent">
                Enroll Student to Class
              </button>
            </section>
          </div>
        </aside>
      </div>

    </template>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import DataTable from '../components/DataTable.vue'
import SearchToolbar from '../components/SearchToolbar.vue'
import { filterRows } from '../data/mockData'

const route = useRoute()
const search = ref('')
const query = ref('')
const showModal = ref(false)
const showClassRoster = ref(false)
const editingId = ref(null)
const selectedClass = ref(null)
const assignedTeacher = ref('teacher01 (Nguyen Van A)')
const selectedEnrollStudentId = ref(3)
const rosterNote = ref('')
const rows = ref([])
const form = ref({})
const salaryMonth = ref(5)
const salaryYear = ref(2026)
const scoreboardSearch = ref('')
const selectedScoreStudentId = ref(1)
const draftScores = ref([])
const showScoreModal = ref(false)
const scoreForm = ref(createEmptyScoreForm())

const rosterStudents = ref([
  { id: 1, name: 'Le Hoang Phuc' },
  { id: 2, name: 'Pham Ngoc Anh' }
])

const studentOptions = [
  { id: 1, name: 'Le Hoang Phuc' },
  { id: 2, name: 'Pham Ngoc Anh' },
  { id: 3, name: 'Vo Minh Quan' }
]

const salaryMonths = Array.from({ length: 12 }, (_, index) => index + 1)
const salaryYears = [2024, 2025, 2026]

const scoreStudents = ref([
  {
    id: 1,
    name: 'Le Hoang Phuc',
    scores: [
      { course: 'Java Programming', process: '8.0', midterm: '7.5', final: '9.0', average: '8.20' }
    ]
  },
  {
    id: 2,
    name: 'Pham Ngoc Anh',
    scores: [
      { course: 'Java Programming', process: '7.5', midterm: '8.0', final: '8.5', average: '8.10' }
    ]
  },
  {
    id: 3,
    name: 'Vo Minh Quan',
    scores: [
      { course: 'Java Programming', process: '8.5', midterm: '8.0', final: '9.0', average: '8.60' }
    ]
  }
])

const moduleConfigs = {
  users: {
    heading: 'Tài khoản Người dùng',
    code: 'USER ACCOUNTS',
    singular: 'User',
    fields: [
      { key: 'username', label: 'Username' },
      { key: 'email', label: 'Email address' },
      { key: 'fullName', label: 'Full name' },
      { key: 'gender', label: 'Gender' },
      { key: 'phone', label: 'Phone number' },
      { key: 'activated', label: 'Activated', badge: true },
      { key: 'note', label: 'Note' }
    ],
    rows: [
      { id: 1, username: 'admin', email: 'admin@gmail.com', fullName: 'Administrator', gender: 'Male', phone: '0900000001', activated: 'Yes', note: 'System administrator' },
      { id: 2, username: 'teacher01', email: 'teacher01@thecore.edu.vn', fullName: 'Nguyen Van A', gender: 'Male', phone: '0900000002', activated: 'Yes', note: 'Math teacher' },
      { id: 3, username: 'teacher02', email: 'teacher02@thecore.edu.vn', fullName: 'Tran Thi B', gender: 'Female', phone: '0900000003', activated: 'Yes', note: 'English teacher' }
    ]
  },
  roles: {
    heading: 'Vai trò Hệ thống',
    code: 'ROLES',
    singular: 'Role',
    fields: [
      { key: 'roleName', label: 'Role name' },
      { key: 'description', label: 'Description' },
      { key: 'activated', label: 'Activated', badge: true }
    ],
    rows: [
      { id: 1, roleName: 'ADMIN', description: 'System Administrator - Full Access', activated: 'Yes' },
      { id: 2, roleName: 'TEACHER', description: 'Teacher Role - Restricted Directory View', activated: 'Yes' }
    ]
  },
  permissions: {
    heading: 'Phân quyền User - Role',
    code: 'PERMISSIONS',
    singular: 'Permission',
    fields: [
      { key: 'username', label: 'Username' },
      { key: 'assignedRole', label: 'Assigned role' }
    ],
    rows: [
      { id: 1, username: 'admin', assignedRole: 'ADMIN' },
      { id: 2, username: 'teacher01', assignedRole: 'TEACHER' },
      { id: 3, username: 'teacher02', assignedRole: 'TEACHER' }
    ]
  },
  classes: {
    heading: 'Danh sách Lớp học',
    code: 'CLASSES',
    singular: 'Class',
    fields: [
      { key: 'className', label: 'Class name' },
      { key: 'courseName', label: 'Course name' },
      { key: 'teacher', label: 'Assigned teacher' },
      { key: 'room', label: 'Room name' },
      { key: 'capacity', label: 'Students / Capacity' }
    ],
    rows: [
      { id: 1, className: 'Java01', courseName: 'Java Programming', teacher: 'teacher01', room: 'A101', capacity: '2 / 20' },
      { id: 2, className: 'DB01', courseName: 'Database', teacher: 'teacher02', room: 'B201', capacity: '1 / 40' }
    ]
  },
  parents: basicConfig('Danh sách Phụ huynh', 'PARENTS', 'Parent', [
    ['fullName', 'Full Name'], ['gender', 'Gender'], ['phone', 'Phone Number'], ['email', 'Email Address']
  ], [
    { id: 1, fullName: 'Le Van Father', gender: 'Male', phone: '0911111113', email: 'father@gmail.com' },
    { id: 2, fullName: 'Pham Thi Mother', gender: 'Female', phone: '0922222222', email: 'mother@gmail.com' }
  ]),
  relationships: basicConfig('Mối quan hệ Học sinh - Phụ huynh', 'RELATIONSHIPS', 'Relationship', [
    ['studentName', 'Student Name'], ['parentName', 'Parent Name'], ['relationship', 'Relationship']
  ], [
    { id: 1, studentName: 'Le Hoang Phuc', parentName: 'Le Van Father', relationship: 'Father' },
    { id: 2, studentName: 'Pham Ngoc Anh', parentName: 'Pham Thi Mother', relationship: 'Mother' }
  ]),
  rooms: basicConfig('Danh sách Phòng học', 'ROOMS', 'Room', [
    ['roomName', 'Room name'], ['capacity', 'Capacity'], ['description', 'Description'], ['note', 'Note']
  ], [
    { id: 1, roomName: 'A101', capacity: '30 students', description: 'Computer Lab 01', note: 'Equipped with PCs' },
    { id: 2, roomName: 'B201', capacity: '40 students', description: 'Theory Lecture Room', note: 'Projector and board' }
  ]),
  shifts: basicConfig('Danh sách Ca học', 'SHIFTS', 'Shift', [
    ['shift', 'Shift name'], ['start', 'Start time'], ['end', 'End time'], ['note', 'Note']
  ], [
    { id: 1, shift: 'Shift 1', start: '07:00:00', end: '09:00:00', note: 'Morning session' },
    { id: 2, shift: 'Shift 2', start: '09:15:00', end: '11:15:00', note: 'Late morning session' },
    { id: 3, shift: 'Shift 3', start: '13:00:00', end: '15:00:00', note: 'Afternoon session' }
  ]),
  salaries: {
    layout: 'salaries',
    columns: [
      { key: 'teacher', label: 'Teacher name' },
      { key: 'month', label: 'Month' },
      { key: 'days', label: 'Số ca dạy' },
      { key: 'rate', label: 'Lương / ca' },
      { key: 'bonus', label: 'Bonus' },
      { key: 'total', label: 'Total salary' },
      { key: 'status', label: 'Status', badge: true }
    ],
    rows: [
      { id: 2, teacher: 'teacher02', month: '5/2026', days: '18', rate: '280.000 đ', bonus: '+300.000 đ', total: '5.340.000 đ', status: 'Paid' },
      { id: 3, teacher: 'teacher01', month: '6/2026', days: '12', rate: '300.000 đ', bonus: '+0 đ', total: '3.600.000 đ', status: 'Pending' },
      { id: 4, teacher: 'teacher02', month: '4/2026', days: '16', rate: '280.000 đ', bonus: '+200.000 đ', total: '4.680.000 đ', status: 'Paid' },
      { id: 1, teacher: 'teacher01', month: '5/2026', days: '20', rate: '300.000 đ', bonus: '+500.000 đ', total: '6.500.000 đ', status: 'Paid' }
    ]
  },
  attendance: {
    layout: 'attendance',
    columns: [
      { key: 'student', label: 'Student name' },
      { key: 'status', label: 'Status (locked)', badge: true },
      { key: 'note', label: 'Note' }
    ],
    rows: [
      { id: 1, student: 'Le Hoang Phuc', status: 'Present', note: 'Came on time' },
      { id: 2, student: 'Pham Ngoc Anh', status: 'Late', note: 'Late by 10 mins' }
    ]
  },
  scoreboards: { layout: 'scoreboards' }
}

function basicConfig(heading, code, singular, fieldPairs, rows) {
  return {
    heading,
    code,
    singular,
    fields: fieldPairs.map(([key, label]) => ({ key, label })),
    rows
  }
}

const config = computed(() => {
  const moduleConfig = moduleConfigs[route.name] || moduleConfigs.parents
  if (moduleConfig.layout) return moduleConfig

  return {
    ...moduleConfig,
    columns: [
      { key: 'id', label: 'ID', formatId: !['rooms', 'shifts'].includes(route.name) },
      ...moduleConfig.fields.map((field) => ({
        key: field.key,
        label: field.label,
        badge: field.badge
      })),
      { key: 'actions', label: 'Actions', actions: true, students: route.name === 'classes' }
    ]
  }
})

const editableFields = computed(() => config.value.fields?.filter((field) => !field.badge) || [])

const pageHeading = computed(() => (
  route.name === 'shifts' ? 'Danh sách Ca học (Shifts)' : config.value.heading
))

const filtered = computed(() => {
  const fields = config.value.fields?.map((field) => field.key) || []
  return filterRows(rows.value, query.value, fields)
})

const filteredSalaryRows = computed(() => rows.value.filter((row) => {
  const { month, year } = parseSalaryMonth(row.month)
  return month === Number(salaryMonth.value) && year === Number(salaryYear.value)
}))

const salaryTotal = computed(() => {
  const total = filteredSalaryRows.value.reduce((sum, row) => sum + parseMoney(row.total), 0)
  return total ? formatMoney(total) : '0 đ'
})

const filteredScoreStudents = computed(() => {
  const term = scoreboardSearch.value.trim().toLowerCase()
  if (!term) return scoreStudents.value
  return scoreStudents.value.filter((student) => student.name.toLowerCase().includes(term))
})

const selectedScoreStudent = computed(() => (
  scoreStudents.value.find((student) => student.id === selectedScoreStudentId.value) ||
  filteredScoreStudents.value[0] ||
  scoreStudents.value[0]
))

watch(
  selectedScoreStudent,
  (student) => {
    draftScores.value = cloneScores(student?.scores || [])
    closeScoreModal()
  },
  { immediate: true }
)

watch(
  () => scoreForm.value.course,
  (course) => {
    if (!showScoreModal.value) return

    const score = draftScores.value.find((item) => item.course === course)
    if (score) {
      scoreForm.value = createScoreForm(score)
    }
  }
)

const enrolledStudents = computed(() => rosterStudents.value)

const availableStudents = computed(() => {
  const enrolledIds = new Set(enrolledStudents.value.map((student) => student.id))
  return studentOptions.filter((student) => !enrolledIds.has(student.id))
})

const classCapacity = computed(() => {
  const capacity = selectedClass.value?.capacity?.split('/')?.[1]?.trim()
  return capacity || '20'
})

watch(
  () => route.name,
  () => {
    rows.value = (config.value.rows || []).map((row) => ({ ...row }))
    closeModal()
    closeClassRoster()
    search.value = ''
    query.value = ''
  },
  { immediate: true }
)

function applySearch(value = search.value) {
  query.value = value
}

function openAdd() {
  resetForm()
  showModal.value = true
}

function saveRow() {
  if (editingId.value) {
    rows.value = rows.value.map((row) =>
      row.id === editingId.value ? { ...row, ...form.value } : row
    )
  } else {
    rows.value.push({ id: rows.value.length + 1, ...form.value })
  }
  closeModal()
}

function editRow(row) {
  editingId.value = row.id
  form.value = editableFields.value.reduce((payload, field) => {
    payload[field.key] = row[field.key] ?? ''
    return payload
  }, {})
  showModal.value = true
}

function deleteRow(row) {
  rows.value = rows.value.filter((item) => item.id !== row.id)
}

function openClassRoster(row) {
  selectedClass.value = row
  assignedTeacher.value = row.teacher === 'teacher02'
    ? 'teacher02 (Tran Thi B)'
    : 'teacher01 (Nguyen Van A)'
  rosterStudents.value = [
    { id: 1, name: 'Le Hoang Phuc' },
    { id: 2, name: 'Pham Ngoc Anh' }
  ]
  selectedEnrollStudentId.value = availableStudents.value[0]?.id ?? ''
  rosterNote.value = ''
  showClassRoster.value = true
}

function closeClassRoster() {
  showClassRoster.value = false
  selectedClass.value = null
}

function enrollClassStudent() {
  const student = studentOptions.find((item) => item.id === Number(selectedEnrollStudentId.value))
  if (!student) return

  rosterStudents.value = [...rosterStudents.value, student]
  selectedEnrollStudentId.value = availableStudents.value[0]?.id ?? ''
}

function dropClassStudent(studentId) {
  rosterStudents.value = rosterStudents.value.filter((student) => student.id !== studentId)
  selectedEnrollStudentId.value = availableStudents.value[0]?.id ?? ''
}

function openScoreModal() {
  const score = draftScores.value[0]
  scoreForm.value = score ? createScoreForm(score) : createEmptyScoreForm()
  showScoreModal.value = true
}

function closeScoreModal() {
  showScoreModal.value = false
  scoreForm.value = createEmptyScoreForm()
}

function saveScoreChanges() {
  const studentId = selectedScoreStudent.value?.id
  if (!studentId) return

  draftScores.value = draftScores.value.map((score) => (
    score.course === scoreForm.value.course
      ? { ...score, ...scoreForm.value, average: calculateAverage(scoreForm.value) }
      : score
  ))

  scoreStudents.value = scoreStudents.value.map((student) => (
    student.id === studentId
      ? { ...student, scores: cloneScores(draftScores.value).map(withCalculatedAverage) }
      : student
  ))

  closeScoreModal()
}

function cloneScores(scores) {
  return scores.map((score) => ({ ...score }))
}

function withCalculatedAverage(score) {
  return {
    ...score,
    average: calculateAverage(score)
  }
}

function calculateAverage(score) {
  const process = Number(score.process) || 0
  const midterm = Number(score.midterm) || 0
  const final = Number(score.final) || 0
  return (process * 0.3 + midterm * 0.3 + final * 0.4).toFixed(2)
}

function createScoreForm(score) {
  return {
    course: score.course || '',
    process: score.process || '',
    midterm: score.midterm || '',
    final: score.final || '',
    note: score.note || 'Math team member - Exemption applied'
  }
}

function createEmptyScoreForm() {
  return {
    course: '',
    process: '',
    midterm: '',
    final: '',
    note: ''
  }
}

function parseSalaryMonth(value) {
  const [month, year] = String(value ?? '').split('/').map(Number)
  return { month, year }
}

function parseMoney(value) {
  const amount = String(value ?? '').replace(/[^\d-]/g, '')
  return Number(amount) || 0
}

function formatMoney(value) {
  return `${new Intl.NumberFormat('vi-VN').format(value)} đ`
}

function closeModal() {
  resetForm()
  showModal.value = false
}

function resetForm() {
  editingId.value = null
  form.value = editableFields.value.reduce((payload, field) => {
    payload[field.key] = ''
    return payload
  }, {})
}
</script>
