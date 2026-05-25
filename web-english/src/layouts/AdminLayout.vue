<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="brand">
        <strong>BAMBI</strong>
        <span>English Center</span>
      </div>
      <ul class="nav-menu">
        <li v-for="item in menuItems" :key="item.to">
          <RouterLink :to="item.to">{{ item.label }}</RouterLink>
        </li>
      </ul>
    </aside>
    <div class="main-area">
      <header class="topbar">
        <h1>{{ pageTitle }}</h1>
        <div class="admin-pill">
          <div class="admin-avatar">A</div>
          <span>Admin</span>
          <button type="button" class="btn btn-ghost" @click="onLogout">Logout</button>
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

const menuItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/students', label: 'Students' },
  { to: '/teachers', label: 'Teachers' },
  { to: '/courses', label: 'Courses' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/payments', label: 'Payments' },
  { to: '/settings', label: 'Settings' }
]

const pageTitle = computed(() => route.meta.title ?? 'Dashboard')

function onLogout() {
  logout()
  router.push({ name: 'login' })
}
</script>
