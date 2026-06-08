<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">B</div>
        <div>
          <strong>BAMBI</strong>
          <span>English Center</span>
        </div>
      </div>
      <nav class="nav-menu">
        <RouterLink to="/dashboard" class="primary-nav-link">
          <span class="nav-dot"></span>
          <span>Dashboard</span>
        </RouterLink>
        <template v-for="group in menuGroups" :key="group.label">
          <div class="nav-section">{{ group.label }}</div>
          <RouterLink
            v-for="item in group.items"
            :key="item.to"
            :to="item.to"
          >
            <span class="nav-dot"></span>
            <span>{{ item.label }}</span>
          </RouterLink>
        </template>
      </nav>
      <div class="sidebar-user">
        <div class="admin-avatar">AD</div>
        <div>
          <strong>Admin</strong>
          <span>admin@gmail.com</span>
        </div>
      </div>
    </aside>
    <div class="main-area">
      <header class="topbar">
        <div>
          <p>CENTER SYSTEM</p>
          <h1>{{ pageTitle }}</h1>
        </div>
        <div class="admin-pill">
          <button type="button" class="icon-button" aria-label="Notifications">
            <span></span>
          </button>
          <div class="admin-avatar">A</div>
          <span>Administrator</span>
          <button type="button" class="logout-button" @click="handleLogout">
            Logout
          </button>
        </div>
      </header>
      <main class="content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink, RouterView } from 'vue-router'
import { logout } from '../composables/useAuth'

const route = useRoute()
const router = useRouter()

const menuGroups = [
  {
    label: 'CORE DIRECTORY',
    items: [
      { to: '/students', label: 'Students' },
      { to: '/teachers', label: 'Teachers' },
      { to: '/parents', label: 'Parents' },
      { to: '/relationships', label: 'Relationships' },
      { to: '/courses', label: 'Courses' },
      { to: '/classes', label: 'Classes' },
      { to: '/rooms', label: 'Rooms' },
      { to: '/shifts', label: 'Shifts' }
    ]
  },
  {
    label: 'MANAGEMENT',
    items: [
      { to: '/schedule', label: 'Schedule Grid' },
      { to: '/attendance', label: 'Attendance' },
      { to: '/scoreboards', label: 'Scoreboards' },
      { to: '/payments', label: 'Payments' },
      { to: '/salaries', label: 'Salaries' }
    ]
  },
  {
    label: 'SYSTEM',
    items: [
      { to: '/users', label: 'User Accounts' },
      { to: '/roles', label: 'Roles' },
      { to: '/permissions', label: 'Permissions' },
      { to: '/settings', label: 'Settings' }
    ]
  }
]

const pageTitle = computed(() => route.meta.title ?? 'Dashboard')

function handleLogout() {
  logout()
  router.push({ name: 'login' })
}
</script>
