import 'bootstrap/dist/css/bootstrap.min.css';
import 'primeicons/primeicons.css';

import { createApp } from 'vue';
import App from './App.vue';

import PrimeVue from 'primevue/config';

import Aura from '@primevue/themes/aura';
// import Lara from '@primevue/themes/lara';
// import Nora from '@primevue/themes/nora';

const app = createApp(App);

app.use(PrimeVue, {
  theme: {
    preset: Aura,          
    options: {
      // darkModeSelector: 'system', // 'system' | 'class' | false
      // cssLayer: { name: 'primevue', order: 'tailwind' },
    }
  }
});

app.mount('#app');