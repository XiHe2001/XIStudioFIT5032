<template>
    <section class="center">
      <h1>Welcome</h1>
      <p>This is HomeView placeholder for deployment.</p>
      <p><router-link to="/WeatherCheck">Check Weather</router-link></p>
    </section>
  </template>
  
  <script>
  export default {
    name: "HomeView",
  }
  </script>
  
  <style scoped>
  .center {
    padding: 2rem;
    text-align: center;
  }
  </style>