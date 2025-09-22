<template>
    <div class="list">
      <h3>Books</h3>
  
      <div class="filters">
        <button @click="loadAll">All</button>
        <button @click="loadIsbnGT1000">ISBN &gt; 1000</button>
        <button @click="loadTop5">Top 5 (orderBy createdAt desc)</button>
      </div>
  
      <table v-if="rows.length">
        <thead><tr><th>ISBN</th><th>Name</th><th>Actions</th></tr></thead>
        <tbody>
          <tr v-for="b in rows" :key="b.id">
            <td>{{ b.isbn }}</td>
            <td>
              <input v-model="b.name" />
            </td>
            <td>
              <button @click="updateName(b)">Update</button>
              <button @click="remove(b)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
  
      <p v-else>No data.</p>
      <p v-if="msg" class="msg">{{ msg }}</p>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { db } from '@/firebase/init'
  import {
    collection, getDocs, query, where, orderBy, limit,
    doc, updateDoc, deleteDoc
  } from 'firebase/firestore'
  
  const rows = ref([])
  const msg  = ref('')
  
  async function fetchWithQuery(q) {
    const snap = await getDocs(q)
    rows.value = snap.docs.map(d => ({ id: d.id, ...d.data() }))
  }
  
  async function loadAll() {
    await fetchWithQuery(query(collection(db, 'books')))
  }
  
  async function loadIsbnGT1000() {
    await fetchWithQuery(query(collection(db, 'books'), where('isbn', '>', 1000)))
  }
  
  async function loadTop5() {
    await fetchWithQuery(query(collection(db, 'books'), orderBy('createdAt', 'desc'), limit(5)))
  }
  
  async function updateName(b) {
    try {
      await updateDoc(doc(db, 'books', b.id), { name: b.name })
      msg.value = '✅ Updated.'
    } catch (e) {
      console.error(e); msg.value = '❌ Update failed.'
    }
  }
  async function remove(b) {
    try {
      await deleteDoc(doc(db, 'books', b.id))
      rows.value = rows.value.filter(x => x.id !== b.id)
      msg.value = '🗑️ Deleted.'
    } catch (e) {
      console.error(e); msg.value = '❌ Delete failed.'
    }
  }
  
  
  loadAll()
  </script>
  
  <style scoped>
  .list { margin-top: 16px }
  .filters { display: flex; gap: 8px; margin-bottom: 10px; }
  table { border-collapse: collapse; width: 100%; max-width: 700px; }
  th, td { border: 1px solid #e5e7eb; padding: 8px; }
  .msg { margin-top: 8px; color: #065f46; }
  </style>