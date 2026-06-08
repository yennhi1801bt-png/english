export const students = [
  { id: 1, name: 'Nguyen Van A', email: 'a@gmail.com', phone: '0123456789', course: 'IELTS', status: 'Active' },
  { id: 2, name: 'Tran Thi B', email: 'b@gmail.com', phone: '0987654321', course: 'TOEIC', status: 'Active' }
]

export const teachers = [
  { id: 1, username: 'teacher01', degree: 'Bachelor', note: 'IELTS instructor' },
  { id: 2, username: 'teacher02', degree: 'Master', note: 'TOEIC instructor' }
]

export const courses = [
  { id: 1, courseName: 'IELTS Foundation', description: 'Foundation course for IELTS beginners', note: 'Open enrollment' },
  { id: 2, courseName: 'TOEIC 650+', description: 'TOEIC preparation course for intermediate learners', note: 'Evening class' }
]

export const payments = [
  { id: 1, student: 'Nguyen Van A', course: 'IELTS', amount: '3.000.000', date: '12/05', status: 'Paid' },
  { id: 2, student: 'Tran Thi B', course: 'TOEIC', amount: '2.500.000', date: '14/05', status: 'Paid' }
]

export const schedules = [
  { id: 1, class: 'IELTS A1', teacher: 'Ms. Anna', room: 'Room 01', time: 'Mon 18:00', status: 'Active' },
  { id: 2, class: 'TOEIC B2', teacher: 'Mr. John', room: 'Room 02', time: 'Tue 19:00', status: 'Active' },
  { id: 3, class: 'IELTS A2', teacher: 'Ms. Anna', room: 'Room 01', time: 'Wed 18:00', status: 'Active' },
  { id: 4, class: 'TOEIC B1', teacher: 'Mr. John', room: 'Room 02', time: 'Thu 19:00', status: 'Active' },
  { id: 5, class: 'IELTS B1', teacher: 'Ms. Anna', room: 'Room 03', time: 'Fri 18:00', status: 'Active' },
  { id: 6, class: 'TOEIC A1', teacher: 'Mr. John', room: 'Room 01', time: 'Sat 10:00', status: 'Active' }
]

export const activities = [
  'New student registered',
  'IELTS course updated',
  'Payment completed',
  'Teacher assigned'
]

export const chartHeights = [40, 58, 35, 76, 56, 98, 72]

export const dashboardStats = {
  students: 120,
  teachers: 15,
  courses: 8,
  revenue: '50M'
}

export function formatId(id) {
  return `#${String(id).padStart(2, '0')}`
}

export function filterRows(rows, search, fields) {
  const q = search?.trim().toLowerCase()
  if (!q) return rows
  return rows.filter((row) =>
    fields.some((f) => String(row[f] ?? '').toLowerCase().includes(q))
  )
}
