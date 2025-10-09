<template>
  <section class="center">
    <h1>Logout</h1>
    <p><button class="btn" @click="doLogout">Sign out</button></p>
    <p v-if="msg">{{ msg }}</p>
  </section>
</template>

<script>
import { signOut } from "firebase/auth"
import { auth } from "@/firebase/init.js"

export default {
  name: "LogoutView",
  data() {
    return { msg: "" }
  },
  methods: {
    async doLogout() {
      try {
        await signOut(auth)
        this.msg = "Signed out ✅"
        this.$router.push("/")
      } catch (e) {
        this.msg = "Failed to sign out ❌: " + e.message
        console.error(e)
      }
    }
  }
}
</script>