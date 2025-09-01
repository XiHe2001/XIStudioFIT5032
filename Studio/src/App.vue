<template>
  <main class="container">
    <h1>Week 2 · One-way Data Binding</h1>

    <!-- 1) 文本插值与 v-bind（:） -->
    <section class="card">
      <h2>1) Interpolation & v-bind</h2>
      <p>Welcome, {{ userName }}!</p>
      <img :src="logoUrl" :alt="logoAlt" :width="logoSize" />
      <p :title="hoverTip">Hover me to see title attribute (v-bind)</p>
    </section>

    <!-- 2) v-for 列表渲染 -->
    <section class="card">
      <h2>2) v-for</h2>
      <ul>
        <li v-for="(book, idx) in books" :key="book.isbn">
          <strong>{{ idx + 1 }}.</strong>
          {{ book.title }} — {{ book.author }} (ISBN: {{ book.isbn }})
        </li>
      </ul>

      <table>
        <thead>
          <tr>
            <th>#</th><th>Title</th><th>Author</th><th>Category</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(book, i) in books" :key="book.isbn + '-row'">
            <td>{{ i + 1 }}</td>
            <td>{{ book.title }}</td>
            <td>{{ book.author }}</td>
            <td>
              <span v-if="book.category === 'CS'">Computer Science</span>
              <span v-else-if="book.category === 'BIO'">Biology</span>
              <span v-else>General</span>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- 3) v-if vs v-show -->
    <section class="card">
      <h2>3) v-if vs v-show</h2>
      <button @click="toggleIf">Toggle (v-if)</button>
      <button @click="toggleShow">Toggle (v-show)</button>

      <p v-if="showIf">This paragraph is controlled by <code>v-if</code>.</p>
      <p v-show="showShow">This paragraph is controlled by <code>v-show</code>.</p>

      <small>
        Tip: <code>v-if</code> 真正添加/移除 DOM；<code>v-show</code> 只是切换 CSS <code>display</code>。
      </small>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const userName = ref('Xi He')
const logoUrl = ref('https://vitejs.dev/logo.svg')
const logoAlt = ref('Vite Logo')
const logoSize = ref(64)
const hoverTip = ref('This is a title bound by v-bind')

type Book = { title: string; author: string; isbn: string; category?: 'CS' | 'BIO' | 'GEN' }
const books = ref<Book[]>([
  { title: 'Vue 3 Essentials', author: 'Evan You', isbn: '0001', category: 'CS' },
  { title: 'Data Binding Deep Dive', author: 'Ada', isbn: '0002', category: 'CS' },
  { title: 'Life Science 101', author: 'Mendel', isbn: '0003', category: 'BIO' },
  { title: 'Design Basics', author: 'Don Norman', isbn: '0004', category: 'GEN' },
])

const showIf = ref(true)
const showShow = ref(true)
const toggleIf = () => (showIf.value = !showIf.value)
the const toggleShow = () => (showShow.value = !showShow.value)
</script>

<style scoped>
.container {
  max-width: 900px;
  margin: 40px auto;
  padding: 0 16px;
  color: #eaeaea;
  background: #121212;
  min-height: 100vh;
}
h1, h2 { margin: 16px 0; }
.card {
  border: 1px solid #2a2a2a;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
  background: #181818;
}
table { width: 100%; border-collapse: collapse; margin-top: 12px; }
th, td { border: 1px solid #2a2a2a; padding: 8px 10px; text-align: left; }
button { margin-right: 8px; padding: 6px 12px; border-radius: 8px; background: #2a2a2a; border: 1px solid #3a3a3a; cursor: pointer; }
button:hover { background: #333; }
</style>
