<!-- src/views/LogoutView.vue -->
<template>
    <h1>Logout</h1>
    <p><button @click="doLogout">Sign out</button></p>
    <p>Open DevTools Console to see current user change.</p>
  </template>
  
  <script setup>
  import { signOut, onAuthStateChanged } from 'firebase/auth'
  import { auth } from '../firebase'
  
  const doLogout = async () => {
    await signOut(auth)
    console.log('Signed out.')
  }
  
  // 为了截图：监听并打印当前用户
  onAuthStateChanged(auth, (user) => {
    console.log('Auth state changed, currentUser = ', user)
  })
  </script>