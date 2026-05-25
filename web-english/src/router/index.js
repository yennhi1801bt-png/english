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
        meta: { title: 'Students Management', menu: 'students' }
      },
      {
        path: 'teachers',
        name: 'teachers',
        component: () => import('../views/TeachersView.vue'),
        meta: { title: 'Teachers Management', menu: 'teachers' }
      },
      {
        path: 'courses',
        name: 'courses',
        component: () => import('../views/CoursesView.vue'),
        meta: { title: 'Courses Management', menu: 'courses' }
      },
      {
        path: 'schedule',
        name: 'schedule',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Schedule', menu: 'schedule', heading: 'Schedule' }
      },
      {
        path: 'payments',
        name: 'payments',
        component: () => import('../views/PaymentsView.vue'),
        meta: { title: 'Payments / Revenue', menu: 'payments' }
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('../views/PlaceholderView.vue'),
        meta: { title: 'Settings', menu: 'settings', heading: 'Settings' }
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
