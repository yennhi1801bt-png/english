<template>
  <div class="login-page">
    <section class="login-brand">
      <div class="brand-mark">B</div>
      <h1 class="login-brand-title">
        <span class="brand-main">Bambi</span>
        <span class="brand-sub">English Center</span>
      </h1>
      <p class="login-brand-desc">
        He thong quan ly hoc vien tieng Anh chuyen nghiep.
      </p>
    </section>

    <section class="login-panel">
      <h2 class="login-panel-title">LOGIN</h2>
      <p class="login-panel-sub">Welcome back, Administrator</p>

      <p v-if="error" class="alert-error">{{ error }}</p>

      <form class="login-form" @submit.prevent="onSubmit">
        <label>
          <span>USERNAME OR EMAIL</span>
          <input v-model="email" type="email" required />
        </label>

        <label>
          <span>PASSWORD</span>
          <a href="#" @click.prevent="openForgotModal">Forgot Password?</a>
          <input v-model="password" type="password" required />
        </label>

        <button type="submit" class="btn-primary">LOGIN</button>
      </form>

      <p class="login-credential">
        Demo accounts: admin / 123456 hoac teacher01 / 123
      </p>
    </section>

    <div v-if="showForgotModal" class="modal-overlay login-reset-overlay" @click.self="closeForgotModal">
      <form class="forgot-modal-box" @submit.prevent="sendOtp">
        <header class="forgot-modal-header">
          <h2>Đặt lại mật khẩu</h2>
          <button type="button" class="forgot-modal-close" aria-label="Close" @click="closeForgotModal">×</button>
        </header>

        <p class="forgot-wait-message">Vui lòng đợi 52 giây trước khi yêu cầu mã mới.</p>
        <p class="forgot-help-text">Nhập Email hoặc Tên đăng nhập để nhận OTP.</p>

        <label class="forgot-field">
          <span>Email hoặc tên đăng nhập</span>
          <input v-model="resetIdentifier" type="text" required />
        </label>

        <button type="submit" class="btn-primary forgot-submit">Gửi mã OTP</button>
      </form>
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
const showForgotModal = ref(false)
const resetIdentifier = ref('teacher01')

function onSubmit() {
  error.value = ''

  if (login(email.value, password.value)) {
    router.push({ name: 'dashboard' })
  } else {
    error.value = 'Email hoac mat khau khong dung'
  }
}

function openForgotModal() {
  resetIdentifier.value = email.value || 'teacher01'
  showForgotModal.value = true
}

function closeForgotModal() {
  showForgotModal.value = false
}

function sendOtp() {
  closeForgotModal()
}
</script>
