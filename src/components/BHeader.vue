<template>
  <nav style="display:flex; gap:16px; padding:12px; border-bottom:1px solid #ddd">
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/FireRegister">Register</RouterLink>
    <RouterLink to="/FireLogin">Login</RouterLink>
    <router-link to="/addbook" class="nav-link">AddBook</router-link>
    <router-link to="/GetBookCount" class="nav-link">Get Book Count</router-link>
    <button v-if="isAuthenticated" @click="$emit('logout')">Logout</button>
  </nav>
</template>

<script setup>
defineProps({
  isAuthenticated: Boolean
})
</script>