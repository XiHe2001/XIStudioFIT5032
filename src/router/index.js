// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import FirebaseSigninView from '../views/FirebaseSigninView.vue'
import FirebaseRegisterView from '../views/FirebaseRegisterView.vue'
import LogoutView from '../views/LogoutView.vue'
import WeatherView from '../views/WeatherView.vue'
import GetBookCountView from '../views/GetBookCountView.vue'
import AboutView from '../views/AboutView.vue'
import AddBookView from '../views/AddBookView.vue'
import LibraryForm from '../views/LibraryForm.vue'

const routes = [
  { path: '/', redirect: '/home' },

  { path: '/home', name: 'Home', component: HomeView },
  { path: '/FireLogin', name: 'FireLogin', component: FirebaseSigninView },
  { path: '/FireRegister', name: 'FireRegister', component: FirebaseRegisterView },
  { path: '/Logout', name: 'Logout', component: LogoutView },
  { path: '/WeatherCheck', name: 'GetWeather', component: WeatherView },
  { path: '/GetBookCount', name: 'GetBookCount', component: GetBookCountView },
  { path: '/About', name: 'About', component: AboutView },
  { path: '/addBook', name: 'AddBook', component: AddBookView },
  { path: '/Library', name: 'LibraryForm', component: LibraryForm },

  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: { template: '<h1 style="padding:2rem">404 - Page Not Found</h1>' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router