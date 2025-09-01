<template>
    <nav class="navbar navbar-expand-lg navbar-light bg-light px-3">
      <a class="navbar-brand" href="#">Library App</a>
      <div class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link to="/" class="nav-link">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/about" class="nav-link">About</router-link>
          </li>
          <li class="nav-item" v-if="!isAuthenticated">
            <router-link to="/login" class="nav-link">Login</router-link>
          </li>
          <li class="nav-item" v-else>
            <button class="btn btn-outline-danger btn-sm" @click="$emit('logout')">Logout</button>
          </li>
        </ul>
      </div>
    </nav>
  </template>
  
  <script setup lang="ts">
  defineProps<{ isAuthenticated: boolean }>()
  </script>