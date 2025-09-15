<template>
  <div class="main-container">
    <!-- Header -->
    <header>
      <BHeader :isAuthenticated="isAuthenticated" @logout="handleLogout" />
    </header>

    <!-- Main -->
    <main class="main-box p-4">
      <div v-if="message" class="alert alert-info">{{ message }}</div>

      <RouterView
        :isAuthenticated="isAuthenticated"
        @login-success="handleLoginSuccess"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import BHeader from "./components/BHeader.vue"

const isAuthenticated = ref(false)
const message = ref("")

// Login Successful
function handleLoginSuccess() {
  isAuthenticated.value = true
  message.value = "✅ Login successful! Welcome!"
  setTimeout(() => (message.value = ""), 2000)
}

// Logout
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
.alert {
  margin: 12px 0;
  padding: 10px;
  border-radius: 6px;
  background: #e7f3fe;
  border: 1px solid #b3d7ff;
  color: #084298;
  font-size: 14px;
}
</style>