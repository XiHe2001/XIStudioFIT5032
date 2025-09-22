<!-- src/views/LogoutView.vue -->
<template>
  <section class="wrap">
    <h1>Logout</h1>
    <p>
      <button @click="doLogout">Sign out</button>
    </p>
    <p class="hint">Open DevTools Console to see current user change.</p>
    <p v-if="status" class="status">{{ status }}</p>
  </section>
</template>

<script setup>

import { ref, onMounted, onBeforeUnmount } from 'vue'
import db from '@/firebase/init'  
import { auth } from '@/firebase/init' 

const status = ref('')

async function doLogout () {
  try {
    await signOut(auth)
    status.value = 'Signed out.'
    console.log('Signed out.')
  } catch (e) {
    status.value = 'Sign out failed. See console.'
    console.error(e)
  }
}

let unlisten
onMounted(() => {
  unlisten = onAuthStateChanged(auth, (user) => {
    console.log('Auth state changed, currentUser = ', user)
  })
})
onBeforeUnmount(() => {
  if (unlisten) unlisten()
})
</script>

<style scoped>
.wrap { max-width: 720px; margin: 24px auto; padding: 0 12px; }
.hint { color: #6b7280; }
.status { margin-top: 8px; color: #065f46; }
</style>