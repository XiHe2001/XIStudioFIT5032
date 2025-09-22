<template>
  <div class="app">
    <nav class="nav">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/addbook">Add Book</RouterLink>
      <RouterLink to="/library">Library Form</RouterLink>
    </nav>

    <main class="page">
      <RouterView />
    </main>
  </div>
</template>

<script setup></script>

<style>
* { box-sizing: border-box; }
html, body, #app, .app { height: 100%; margin: 0; }
.app { background: #f6eef1; }
.nav { display: flex; gap: 12px; padding: 12px 16px; background: #fff; border-bottom: 1px solid #eee; }
.nav a { text-decoration: none; color: #2563eb; }
.nav a.router-link-active { font-weight: 700; }
.page { max-width: 900px; margin: 24px auto; padding: 0 16px; }
</style>