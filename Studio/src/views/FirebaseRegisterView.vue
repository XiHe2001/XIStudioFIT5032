<!-- src/views/FirebaseRegisterView.vue -->
<template>
    <h1>Create an Account</h1>
    <p><input v-model="email" placeholder="Email" /></p>
    <p><input v-model="password" type="password" placeholder="Password" /></p>
    <p><button @click="register">Save to Firebase</button></p>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { createUserWithEmailAndPassword } from 'firebase/auth'
  import { useRouter } from 'vue-router'
  import { auth } from '../firebase'
  
  const email = ref('')
  const password = ref('')
  const router = useRouter()
  
  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email.value, password.value)
      console.log('Firebase Register Successful!')
      router.push('/FireLogin')
    } catch (e) {
      console.log(e.code)
    }
  }
  </script>