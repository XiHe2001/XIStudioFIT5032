<template>
  <div class="app">
    <header class="nav">
      <RouterLink to="/" class="link" exact-active-class="active">Home</RouterLink>
      <RouterLink to="/WeatherCheck" class="link" exact-active-class="active">Get Weather</RouterLink>
      <RouterLink to="/GetBookCount" class="link" exact-active-class="active">Get Book Count</RouterLink>
      <RouterLink to="/FireLogin" class="link" exact-active-class="active">Login</RouterLink>
      <RouterLink to="/FireRegister" class="link" exact-active-class="active">Register</RouterLink>
      <RouterLink to="/Logout" class="link" exact-active-class="active">Logout</RouterLink>
    </header>
    <main class="container">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
// no-op
</script>