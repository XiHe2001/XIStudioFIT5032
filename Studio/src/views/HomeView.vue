<template>
    <div class="container">
      <h1 class="mb-1">W5. Library Registration Form</h1>
      <p class="text-muted mb-4">Let's build some more advanced features into our form.</p>
  
      <form @submit.prevent="handleSubmit" novalidate class="border p-4 rounded bg-light text-dark">
        <div class="row mb-3">
          <div class="col-md-6">
            <label class="form-label">Username</label>
            <input v-model="form.username" type="text" class="form-control" required @blur="validateUsername" />
            <div v-if="errors.username" class="text-danger">{{ errors.username }}</div>
          </div>
  
          <div class="col-md-6">
            <label class="form-label">Gender</label>
            <select v-model="form.gender" class="form-select" required @blur="validateGender">
              <option disabled value="">Select...</option>
              <option>Male</option>
              <option>Female</option>
            </select>
            <div v-if="errors.gender" class="text-danger">{{ errors.gender }}</div>
          </div>
        </div>
  
        <div class="row mb-3">
          <div class="col-md-6">
            <label class="form-label">Password</label>
            <input v-model="form.password" type="password" class="form-control" minlength="6" required @blur="validatePassword" />
            <div v-if="errors.password" class="text-danger">{{ errors.password }}</div>
          </div>
  
          <div class="col-md-6">
            <label class="form-label">Confirm password</label>
            <input v-model="form.confirmPassword" type="password" class="form-control" required @blur="validateConfirmPassword" />
            <div v-if="errors.confirmPassword" class="text-danger">{{ errors.confirmPassword }}</div>
          </div>
        </div>
  
        <div class="form-check mb-3">
          <input v-model="form.resident" type="checkbox" class="form-check-input" id="residentCheck" />
          <label class="form-check-label" for="residentCheck">Australian Resident?</label>
        </div>
  
        <div class="mb-3">
          <label class="form-label">Reason for joining</label>
          <textarea v-model="form.reason" class="form-control" rows="3" required @blur="validateReason"></textarea>
          <div v-if="errors.reason" class="text-danger">{{ errors.reason }}</div>
          <div v-if="reasonFriend" class="text-success">Great to have a friend</div>
        </div>
  
        <!-- Week 5: v-model 双向绑定演示 -->
        <div class="mb-3">
          <label for="suburb" class="form-label">Suburb</label>
          <input id="suburb" type="text" class="form-control" v-model="form.suburb" />
        </div>
  
        <button type="submit" class="btn btn-primary me-2">Submit</button>
        <button type="button" class="btn btn-secondary" @click="resetForm">Clear</button>
      </form>
  
      <div v-if="users.length" class="mt-4">
        <h3>This is a PrimeVue Datatable.</h3>
        <DataTable :value="users" responsiveLayout="scroll" class="p-datatable-sm">
          <Column field="username" header="Username" />
          <Column field="gender" header="Gender" />
          <Column header="Australian Resident">
            <template #body="{ data }">{{ data.resident ? 'Yes' : 'No' }}</template>
          </Column>
          <Column field="reason" header="Reason" />
          <Column field="suburb" header="Suburb" />
        </DataTable>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { reactive, ref } from 'vue'
  import DataTable from 'primevue/datatable'
  import Column from 'primevue/column'
  
  type User = {
    username: string
    password: string
    confirmPassword: string
    gender: string
    resident: boolean
    reason: string
    suburb: string
  }
  
  const form = reactive<User>({
    username: '',
    password: '',
    confirmPassword: '',
    gender: '',
    resident: false,
    reason: '',
    suburb: ''
  })
  
  const errors = reactive<Record<string, string>>({
    username: '',
    password: '',
    confirmPassword: '',
    gender: '',
    reason: ''
  })
  
  const reasonFriend = ref(false)
  const users = ref<User[]>([])
  
  function validateUsername() {
    errors.username = form.username.length >= 3 ? '' : 'Name must be at least 3 characters'
  }
  function validateGender() {
    errors.gender = form.gender ? '' : 'Gender is required'
  }
  function validatePassword() {
    errors.password = /[A-Z]/.test(form.password) ? '' : 'Password must contain at least one uppercase letter'
  }
  function validateConfirmPassword() {
    errors.confirmPassword = form.password === form.confirmPassword ? '' : 'Passwords do not match.'
  }
  function validateReason() {
    errors.reason = form.reason ? '' : 'Reason is required'
    reasonFriend.value = form.reason.toLowerCase().includes('friend')
  }
  
  function handleSubmit() {
    validateUsername()
    validateGender()
    validatePassword()
    validateConfirmPassword()
    validateReason()
  
    const ok = !errors.username && !errors.gender && !errors.password && !errors.confirmPassword && !errors.reason
    if (ok) {
      users.value.push({ ...form })
      resetForm()
    }
  }
  
  function resetForm() {
    form.username = ''
    form.password = ''
    form.confirmPassword = ''
    form.gender = ''
    form.resident = false
    form.reason = ''
    form.suburb = ''
    reasonFriend.value = false
    Object.keys(errors).forEach(k => (errors[k] = ''))
  }
  </script>