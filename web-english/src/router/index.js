import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '../composables/useAuth'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue'),
    meta: { guest: true }
  },
  {
    path: '/',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: '/dashboard' },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('../views/DashboardView.vue'),
        meta: { title: 'Dashboard', menu: 'dashboard' }
      },
      {
        path: 'students',
        name: 'students',
        component: () => import('../views/StudentsView.vue'),
        meta: { title: 'Students', menu: 'students' }
      },
      {
        path: 'teachers',
        name: 'teachers',
        component: () => import('../views/TeachersView.vue'),
        meta: { title: 'Teachers', menu: 'teachers' }
      },
      {
        path: 'courses',
        name: 'courses',
        component: () => import('../views/CoursesView.vue'),
        meta: { title: 'Courses', menu: 'courses' }
      },
      {
        path: 'parents',
        name: 'parents',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Parents', heading: 'Danh sách Phụ huynh', menu: 'parents' }
      },
      {
        path: 'relationships',
        name: 'relationships',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Relationships', heading: 'Mối quan hệ Học sinh - Phụ huynh', menu: 'relationships' }
      },
      {
        path: 'classes',
        name: 'classes',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Classes', heading: 'Danh sách Lớp học', menu: 'classes' }
      },
      {
        path: 'rooms',
        name: 'rooms',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Rooms', heading: 'Danh sách Phòng học', menu: 'rooms' }
      },
      {
        path: 'shifts',
        name: 'shifts',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Shifts', heading: 'Danh sách Ca học', menu: 'shifts' }
      },
      {
        path: 'schedule',
        name: 'schedule',
        component: () => import('../views/ScheduleView.vue'),
        meta: { title: 'Schedule Timetable', menu: 'schedule' }
      },
      {
        path: 'attendance',
        name: 'attendance',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Attendance', heading: 'Quản lý Điểm danh', menu: 'attendance' }
      },
      {
        path: 'scoreboards',
        name: 'scoreboards',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Scoreboards', heading: 'Bảng điểm', menu: 'scoreboards' }
      },
      {
        path: 'payments',
        name: 'payments',
        component: () => import('../views/PaymentsView.vue'),
        meta: { title: 'Payments', menu: 'payments' }
      },
      {
        path: 'salaries',
        name: 'salaries',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Salaries', heading: 'Bảng lương', menu: 'salaries' }
      },
      {
        path: 'users',
        name: 'users',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'User Accounts', heading: 'Tài khoản Người dùng', menu: 'users' }
      },
      {
        path: 'roles',
        name: 'roles',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Roles', heading: 'Vai trò', menu: 'roles' }
      },
      {
        path: 'permissions',
        name: 'permissions',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Permissions', heading: 'Phân quyền', menu: 'permissions' }
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('../views/SettingsView.vue'),
        meta: { title: 'Settings', menu: 'settings' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    return { name: 'login' }
  }
  if (to.meta.guest && isAuthenticated()) {
    return { name: 'dashboard' }
  }
})

export default router
