<template>
  <section>
    <h1>Sign in</h1>
    <p><input v-model="email" type="email" placeholder="Email" /></p>
    <p><input v-model="password" type="password" placeholder="Password" /></p>
    <p><button class="btn" @click="signIn">Sign in</button></p>
    <p v-if="message">{{ message }}</p>
  </section>
</template>

<script>
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/firebase/init.js"

export default {
  name: "FirebaseSigninView",
  data() {
    return { email: "", password: "", message: "" }
  },
  methods: {
    async signIn() {
      this.message = ""
      try {
        await signInWithEmailAndPassword(auth, this.email, this.password)
        this.message = "Login successful ✅"
        this.$router.push("/")
      } catch (e) {
        this.message = "Login failed ❌: " + e.message
        console.error(e)
      }
    }
  }
}
</script>