import 'flatpickr/dist/flatpickr.css'
import 'vue-sonner/style.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index'
import pinia from './stores'
import VueApexCharts from 'vue3-apexcharts'

const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(VueApexCharts)
app.mount('#app')
