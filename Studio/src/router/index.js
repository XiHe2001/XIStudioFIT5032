// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import AddBookView from '../views/AddBookView.vue'
import GetBookCountView from '../views/GetBookCountView.vue'
import LibraryForm from '../views/LibraryForm.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/addbook', name: 'AddBook', component: AddBookView },
  { path: '/getbookcount', name: 'GetBookCount', component: GetBookCountView },
  { path: '/library', name: 'LibraryForm', component: LibraryForm },

  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router