<template>
    <div class="login-container">
      <h1>Sign in</h1>
  
      <p><input v-model="email" type="email" placeholder="Email" /></p>
      <p><input v-model="password" type="password" placeholder="Password" /></p>
      <p><button @click="signin">Sign in via Firebase</button></p>
  
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
  </template>
  
  <script setup>
  import { ref } from "vue"
  import { signInWithEmailAndPassword } from "firebase/auth"
  import { useRouter } from "vue-router"
  import db from '@/firebase/init'  
  import { auth } from '@/firebase/init' 

  const email = ref("")
  const password = ref("")
  const errorMessage = ref("")
  const router = useRouter()
  
  const signin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email.value, password.value)
      console.log("✅ Firebase Login Successful!")
      console.log("currentUser =", auth.currentUser)
      router.push("/") 
    } catch (e) {
      console.error(e.code, e.message)
      errorMessage.value = e.message
    }
  }
  </script>
  
  <style scoped>
  .login-container {
    max-width: 400px;
    margin: 50px auto;
    background: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,.1);
  }
  input { width: 100%; padding: 8px; margin: 6px 0; border: 1px solid #ccc; border-radius: 4px; }
  button { width: 100%; padding: 10px; background: #0d6efd; color: #fff; border: 0; border-radius: 4px; cursor: pointer; }
  button:hover { background: #0b5ed7; }
  .error { color: red; margin-top: 10px; }
  </style>