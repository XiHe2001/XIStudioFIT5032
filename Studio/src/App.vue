<template>
  <div class="main-container">
    <!-- Header -->
    <header>
      <BHeader :isAuthenticated="isAuthenticated" @logout="handleLogout" />
    </header>

    <!-- Main -->
    <main class="main-box p-4">
      <div v-if="message" class="alert alert-info">{{ message }}</div>

      <router-view :isAuthenticated="isAuthenticated" @login-success="handleLoginSuccess" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import BHeader from "./components/BHeader.vue"

const isAuthenticated = ref(false)
const message = ref("")

function handleLoginSuccess() {
  isAuthenticated.value = true
  message.value = "✅ Login successful! Welcome!"
  setTimeout(() => (message.value = ""), 2000)
}

function handleLogout() {
  isAuthenticated.value = false
  message.value = "👋 You have logged out."
  setTimeout(() => (message.value = ""), 2000)
}
</script>

<style>
.main-container {
  min-height: 100vh;
  background: #f8f9fa;
}
.main-box {
  max-width: 900px;
  margin: auto;
}
</style>