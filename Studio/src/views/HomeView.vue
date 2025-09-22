<!-- src/views/HomeView.vue -->
<template>
  <div class="page">
    <nav class="nav">
      <RouterLink to="/" class="link" exact-active-class="active">Home</RouterLink>
      <RouterLink to="/addbook" class="link" exact-active-class="active">Add Book</RouterLink>
      <RouterLink to="/library" class="link" exact-active-class="active">Library Form</RouterLink>
    </nav>

    <main class="container">
      <h1 class="mb-1">Welcome 👋</h1>
      <p class="text-muted">
        This is the home page. Use the navigation above to try:
      </p>
      <ul>
        <li><strong>Add Book</strong> – create a book document in Firestore (Week 8 task)</li>
        <li><strong>Library Form</strong> – the Week 5 form with Firestore save & list</li>
      </ul>
    </main>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.page { min-height: 100vh; background: #f8f5f7; }
.nav {
  display: flex; gap: 16px; padding: 10px 16px; border-bottom: 1px solid #eee;
  background: #fff; position: sticky; top: 0; z-index: 10;
}
.link { text-decoration: none; color: #374151; }
.link.active { font-weight: 700; color: #111827; }
.container { max-width: 960px; margin: 24px auto; padding: 0 16px; }
.mb-1 { margin-bottom: .25rem; }
.text-muted { color: #6b7280; }
</style>