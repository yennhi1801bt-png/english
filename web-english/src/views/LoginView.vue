<template>
  <div class="login-page">
    <div class="login-frame">
      <div class="login-inner">
        <section class="login-brand">
          <h1 class="login-brand-title">Bambi <br> English Center</h1>
          <p class="login-brand-desc">Hệ thống quản lí học viên tiếng Anh hiện đại.</p>
        </section>
        <section class="login-panel">
          <h2 class="login-panel-title">LOGIN</h2>
          <p class="login-panel-sub">Welcome back, Admin</p>
          <p v-if="error" class="alert-error">{{ error }}</p>
          <form class="login-form" @submit.prevent="onSubmit">
            <div class="form-group">
              <label for="email">Email</label>
              <input id="email" v-model="email" type="email" required />
            </div>
            <div class="form-group">
              <label for="password">Password</label>
              <input id="password" v-model="password" type="password" required />
            </div>
            <button type="submit" class="btn btn-primary">LOGIN</button>
          </form>
          <p class="login-credential">Forget Password?</p>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../composables/useAuth'

const router = useRouter()
const email = ref('admin@gmail.com')
const password = ref('123456')
const error = ref('')

function onSubmit() {
  error.value = ''
  if (login(email.value, password.value)) {
    router.push({ name: 'dashboard' })
  } else {
    error.value = 'Email hoặc mật khẩu không đúng'
  }
}
</script>
