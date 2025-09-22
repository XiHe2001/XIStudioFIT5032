<template>
    <div class="register-container">
      <h1>Create an Account</h1>
  
      <p>
        <input v-model="email" type="email" placeholder="Email" />
      </p>
      <p>
        <input v-model="password" type="password" placeholder="Password" />
      </p>
      <p>
        <button @click="register">Save to Firebase</button>
      </p>
  
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
  </template>
  
  <script setup>
  import { ref } from "vue"
  import { createUserWithEmailAndPassword } from "firebase/auth"
  import { useRouter } from "vue-router"
  import db from '@/firebase/init'  
  import { auth } from '@/firebase/init' 
  
  const email = ref("")
  const password = ref("")
  const errorMessage = ref("")
  const router = useRouter()
  
  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email.value, password.value)
      console.log("✅ Firebase Register Successful!")
      router.push("/FireLogin") 
    } catch (error) {
      console.error(error.code, error.message)
      errorMessage.value = error.message
    }
  }
  </script>
  
  <style scoped>
  .register-container {
    max-width: 400px;
    margin: 50px auto;
    background: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  input {
    width: 100%;
    padding: 8px;
    margin: 6px 0;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  
  button {
    width: 100%;
    padding: 10px;
    background: #0d6efd;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  button:hover {
    background: #0b5ed7;
  }
  
  .error {
    color: red;
    margin-top: 10px;
  }
  </style>