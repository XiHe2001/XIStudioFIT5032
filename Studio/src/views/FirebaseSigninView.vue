<!-- src/views/FirebaseSigninView.vue -->
<template>
    <h1>Sign in</h1>
    <p><input v-model="email" placeholder="Email" /></p>
    <p><input v-model="password" type="password" placeholder="Password" /></p>
    <p><button @click="signin">Sign in via Firebase</button></p>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { signInWithEmailAndPassword } from 'firebase/auth'
  import { useRouter } from 'vue-router'
  import { auth } from '../firebase'
  
  const email = ref('')
  const password = ref('')
  const router = useRouter()
  
  const signin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email.value, password.value)
      console.log('Firebase Login Successful!')
      console.log(auth.currentUser) 
      router.push('/')
    } catch (e) {
      console.log(e.code)
    }
  }
  </script>