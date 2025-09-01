<template>
  <div class="container mt-5">
    <h1 class="mb-4">Week 4 · User Registration with Validation</h1>

    <!-- Bootstrap + HTML5 Validation -->
    <form @submit.prevent="handleSubmit" novalidate class="needs-validation border p-4 rounded bg-light text-dark">
      <div class="mb-3">
        <label class="form-label">Username</label>
        <input v-model="form.username" type="text" class="form-control" required />
        <div v-if="errors.username" class="text-danger">{{ errors.username }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label">Email</label>
        <input v-model="form.email" type="email" class="form-control" required />
        <div v-if="errors.email" class="text-danger">{{ errors.email }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label">Password</label>
        <input v-model="form.password" type="password" class="form-control" minlength="6" required />
        <div v-if="errors.password" class="text-danger">{{ errors.password }}</div>
      </div>

      <button type="submit" class="btn btn-primary me-2">Submit</button>
      <button type="button" class="btn btn-secondary" @click="resetForm">Clear</button>
    </form>

    <!-- PrimeVue DataTable -->
    <div v-if="users.length" class="mt-4">
      <h3>Registered Users</h3>
      <DataTable :value="users" responsiveLayout="scroll" class="p-datatable-sm">
        <Column field="username" header="Username"></Column>
        <Column field="email" header="Email"></Column>
        <Column field="password" header="Password"></Column>
      </DataTable>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const form = reactive({
  username: '',
  email: '',
  password: '',
})

const errors = reactive({
  username: '',
  email: '',
  password: '',
})

const users = ref<any[]>([])

function validate() {
  errors.username = form.username ? '' : 'Username is required'
  errors.email = /\S+@\S+\.\S+/.test(form.email) ? '' : 'Valid email is required'
  errors.password = form.password.length >= 6 ? '' : 'Password must be at least 6 characters'
  return !errors.username && !errors.email && !errors.password
}

function handleSubmit() {
  if (validate()) {
    users.value.push({ ...form })
    resetForm()
  }
}

function resetForm() {
  form.username = ''
  form.email = ''
  form.password = ''
  errors.username = ''
  errors.email = ''
  errors.password = ''
}
</script>