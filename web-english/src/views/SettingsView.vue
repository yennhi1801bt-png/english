<template>
  <div class="page-shell">
    <h2 class="page-heading">Cấu hình Hệ thống</h2>

    <div class="settings-container">
      <div class="settings-section">
        <h3 class="section-title">Personal Profile Settings</h3>
        
        <div class="form-group">
          <label>Full name</label>
          <input
            v-model="settings.centerName"
            type="text"
            placeholder="Bambi Administrator"
          />
        </div>

        <div class="form-group">
          <label>Email address</label>
          <input
            v-model="settings.email"
            type="email"
            placeholder="admin@gmail.com"
          />
        </div>

        <div class="form-group">
          <label>Phone number</label>
          <input
            v-model="settings.phone"
            type="text"
            placeholder="0900000001"
          />
        </div>

        <button
          class="btn-save"
          @click="saveSettings"
        >
          Update Profile
        </button>
      </div>

      <div class="settings-section">
        <h3 class="section-title">Theme Preferences</h3>
        
        <div class="theme-options">
          <div
            class="theme-option theme-option-dark"
            :class="{ active: settings.theme === 'dark' }"
            @click="setTheme('dark')"
          >
            <span>Dark Theme</span>
            <span v-if="settings.theme === 'dark'" class="theme-check">✓</span>
          </div>

          <div
            class="theme-option theme-option-light"
            :class="{ active: settings.theme === 'light' }"
            @click="setTheme('light')"
          >
            <span>Light Theme</span>
            <span v-if="settings.theme === 'light'" class="theme-check">✓</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const THEME_KEY = 'bambi-theme'

const settings = ref({
  centerName: 'Bambi Administrator',
  email: 'admin@gmail.com',
  phone: '0900000001',
  theme: 'light'
})

onMounted(() => {
  setTheme(localStorage.getItem(THEME_KEY) || 'light')
})

function setTheme(theme) {
  settings.value.theme = theme
  document.documentElement.dataset.theme = theme
  localStorage.setItem(THEME_KEY, theme)
}

function saveSettings() {
  console.log('Settings saved:', settings.value)
  alert('Settings saved successfully!')
}
</script>

<style scoped>
.settings-container {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.settings-section {
  flex: 1;
  min-width: 300px;
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #163c8f;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.form-group input {
  width: 100%;
  height: 44px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0 14px;
  font-size: 15px;
}

.form-group input:focus {
  outline: none;
  border-color: #163c8f;
}

.btn-save {
  height: 44px;
  padding: 0 30px;
  border: none;
  border-radius: 8px;
  background: #163c8f;
  color: white;
  font-weight: 600;
  cursor: pointer;
  font-size: 15px;
}

.btn-save:hover {
  background: #0f2d6f;
}

.theme-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(180px, 1fr));
  gap: 24px;
  max-width: 520px;
}

.theme-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 88px;
  cursor: pointer;
  padding: 0 24px;
  border-radius: 12px;
  border: 2px solid #dbe3ef;
  transition: all 0.2s;
  font-weight: 800;
}

.theme-option-dark {
  background: #0b1f4d;
  border-color: #0b1f4d;
  color: white;
}

.theme-option-light {
  background: #ffffff;
  color: #0f172a;
}

.theme-option.active {
  border-color: #1e40af;
  box-shadow: 0 0 0 2px rgba(30, 64, 175, 0.08);
}

.theme-option-light.active {
  background: #f8fafc;
}

.theme-check {
  font-size: 20px;
  line-height: 1;
}

.theme-option-dark .theme-check {
  color: white;
}

.theme-option-light .theme-check {
  color: #0f172a;
}
</style>
