<!-- src/views/AddBookView.vue -->
<template>
  <section class="wrap">
    <h1>Add Book</h1>

    <form class="form" @submit.prevent="submit">
      <label>
        Title
        <input v-model.trim="title" type="text" placeholder="e.g. The Hobbit" />
      </label>

      <label>
        Author
        <input v-model.trim="author" type="text" placeholder="e.g. J.R.R. Tolkien" />
      </label>

      <button :disabled="loading">
        {{ loading ? 'Submitting…' : 'Add Book' }}
      </button>
    </form>

    <p v-if="msg" class="ok">{{ msg }}</p>
    <p v-if="err" class="err">{{ err }}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const ADD_URL = 'https://us-central1-fit5032-studio-8d745.cloudfunctions.net/addBook'

const title = ref('')
const author = ref('')
const loading = ref(false)
const msg = ref('')
const err = ref('')

async function submit () {
  msg.value = ''
  err.value = ''

  if (!title.value || !author.value) {
    err.value = 'Please enter title and author'
    return
  }

  loading.value = true
  try {
    const { data } = await axios.post(ADD_URL, {
      title: title.value,
      author: author.value,
    })
    msg.value = `Book added (id: ${data.id})`
    title.value = ''
    author.value = ''
  } catch (e) {
    console.error(e)
    err.value = e?.response?.data?.error || 'Failed to add book'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.wrap { padding: 16px; max-width: 520px; }
.form { display: grid; gap: 12px; margin-top: 12px; }
input { width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 6px; }
button { padding: 8px 14px; border: none; border-radius: 8px; cursor: pointer; }
.ok { color: #1a7f37; margin-top: 10px; }
.err { color: #c62828; margin-top: 10px; }
</style>