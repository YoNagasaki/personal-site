import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import { startCounters } from './composables/counters'

startCounters(router)

createApp(App).use(router).mount('#app')
