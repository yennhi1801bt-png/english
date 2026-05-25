export const students = [
  { id: 1, name: 'Nguyen Van A', email: 'a@gmail.com', phone: '0123456789', course: 'IELTS', status: 'Active' },
  { id: 2, name: 'Tran Thi B', email: 'b@gmail.com', phone: '0987654321', course: 'TOEIC', status: 'Active' }
]

export const teachers = [
  { id: 1, name: 'Ms. Anna', email: 'anna@gmail.com', phone: '0900000001', subject: 'IELTS', status: 'Active' },
  { id: 2, name: 'Mr. John', email: 'john@gmail.com', phone: '0900000002', subject: 'TOEIC', status: 'Active' }
]

export const courses = [
  { id: 1, name: 'IELTS Foundation', level: 'Beginner', fee: '3.000.000', duration: '3 months', status: 'Open' },
  { id: 2, name: 'TOEIC 650+', level: 'Intermediate', fee: '2.500.000', duration: '2 months', status: 'Open' }
]

export const payments = [
  { id: 1, student: 'Nguyen Van A', course: 'IELTS', amount: '3.000.000', date: '12/05', status: 'Paid' },
  { id: 2, student: 'Tran Thi B', course: 'TOEIC', amount: '2.500.000', date: '14/05', status: 'Paid' }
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
