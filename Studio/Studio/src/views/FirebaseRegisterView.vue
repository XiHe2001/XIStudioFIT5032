<template>
  <section>
    <h1>Create an Account</h1>
    <p><input v-model="email" type="email" placeholder="Email" /></p>
    <p><input v-model="password" type="password" placeholder="Password (>=6 chars)" /></p>
    <p><button class="btn" @click="register">Register</button></p>
    <p v-if="message">{{ message }}</p>
  </section>
</template>

<script>
import { createUserWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/firebase/init.js"

export default {
  name: "FirebaseRegisterView",
  data() {
    return { email: "", password: "", message: "" }
  },
  methods: {
    async register() {
      this.message = ""
      try {
        await createUserWithEmailAndPassword(auth, this.email, this.password)
        this.message = "Account created 🎉"
        this.$router.push("/FireLogin")
      } catch (e) {
        this.message = "Register failed ❌: " + e.message
        console.error(e)
      }
    }
  }
}
</script>