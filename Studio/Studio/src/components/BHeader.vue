<template>
  <nav style="display:flex; gap:16px; padding:12px; border-bottom:1px solid #ddd">
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/FireRegister">Register</RouterLink>
    <RouterLink to="/FireLogin">Login</RouterLink>
    <button v-if="isAuthenticated" @click="$emit('logout')">Logout</button>
  </nav>
</template>

<script setup>
defineProps({
  isAuthenticated: Boolean
})
</script>