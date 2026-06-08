import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/english.css'

const savedTheme = localStorage.getItem('bambi-theme') || 'light'
document.documentElement.dataset.theme = savedTheme

createApp(App).use(router).mount('#app')
