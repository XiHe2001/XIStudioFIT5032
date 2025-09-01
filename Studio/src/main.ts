import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// CSS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'primeicons/primeicons.css'

// PrimeVue
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'

const app = createApp(App)
app.use(PrimeVue, { theme: { preset: Aura } })
app.use(router)
app.mount('#app')