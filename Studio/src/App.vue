<template>
  <div class="container mt-5">
    <h1 class="mb-4">User Information Form</h1>

    <!-- Responsive Bootstrap Form -->
    <form @submit.prevent="handleSubmit" class="border p-4 rounded bg-light text-dark">
      <div class="row mb-3">
        <div class="col-12 col-md-6">
          <label class="form-label">Username</label>
          <input v-model="form.username" type="text" class="form-control" required />
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label">Password</label>
          <input v-model="form.password" type="password" class="form-control" required />
        </div>
      </div>

      <div class="row mb-3">
        <div class="col-12 col-md-6">
          <div class="form-check">
            <input v-model="form.resident" type="checkbox" class="form-check-input" id="residentCheck" />
            <label class="form-check-label" for="residentCheck">Australian Resident?</label>
          </div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label">Gender</label>
          <select v-model="form.gender" class="form-select">
            <option disabled value="">Select...</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>
      </div>

      <div class="mb-3">
        <label class="form-label">Reason for joining</label>
        <textarea v-model="form.reason" class="form-control"></textarea>
      </div>

      <button type="submit" class="btn btn-primary me-2">Submit</button>
      <button type="button" class="btn btn-secondary" @click="resetForm">Clear</button>
    </form>

    <!-- Display submitted info -->
    <div v-if="submitted" class="mt-4">
      <h3>Submitted Info</h3>
      <ul class="list-group">
        <li class="list-group-item"><strong>Username:</strong> {{ form.username }}</li>
        <li class="list-group-item"><strong>Password:</strong> {{ form.password }}</li>
        <li class="list-group-item"><strong>Resident:</strong> {{ form.resident ? 'Yes' : 'No' }}</li>
        <li class="list-group-item"><strong>Gender:</strong> {{ form.gender }}</li>
        <li class="list-group-item"><strong>Reason:</strong> {{ form.reason }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  username: '',
  password: '',
  resident: false,
  gender: '',
  reason: '',
})

const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
}

function resetForm() {
  form.username = ''
  form.password = ''
  form.resident = false
  form.gender = ''
  form.reason = ''
  submitted.value = false
}
</script>