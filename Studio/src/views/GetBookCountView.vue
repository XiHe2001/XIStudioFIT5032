<!-- src/views/GetBookCountView.vue -->
<template>
    <section class="wrap">
      <h1>Book Counter</h1>
  
      <button @click="getCount" :disabled="loading">
        {{ loading ? 'Loading…' : 'Get Book Count' }}
      </button>
  
      <p v-if="error" style="color:#c00;margin-top:8px">error</p>
      <p v-else-if="count !== null" style="margin-top:8px">
        Total number of books: {{ count }}
      </p>
    </section>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import axios from 'axios'
  
  const FN_URL = 'https://countbooks-m3o342ciiq-uc.a.run.app'
  
  const count = ref(null)
  const loading = ref(false)
  const error = ref(false)
  
  async function getCount () {
    loading.value = true
    error.value = false
    count.value = null
    try {
      const { data } = await axios.get(FN_URL)
      count.value = data.count ?? 0
    } catch (e) {
      console.error(e)
      error.value = true
    } finally {
      loading.value = false
    }
  }
  </script>
  
  <style scoped>
  .wrap { padding: 16px; }
  button { padding: 6px 12px; cursor: pointer; }
  </style>