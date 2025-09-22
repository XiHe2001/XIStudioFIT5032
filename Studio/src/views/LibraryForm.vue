<template>
  <section class="page">
    <div class="card">
      <h1>W5. Library Registration Form</h1>

      <form class="form" @submit.prevent="submit">
        <div class="field">
          <label for="username">Username</label>
          <input id="username" v-model.trim="form.username" type="text" placeholder="Your name" />
        </div>

        <div class="field">
          <label for="gender">Gender</label>
          <select id="gender" v-model="form.gender">
            <option value="">Select…</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
            <option>Prefer not to say</option>
          </select>
        </div>

        <div class="field">
          <label for="pwd">Password</label>
          <input id="pwd" v-model="form.password" type="password" />
        </div>

        <div class="field">
          <label for="cpwd">Confirm password</label>
          <input id="cpwd" v-model="form.confirm" type="password" />
        </div>

        <div class="field checkbox">
          <label>
            <input type="checkbox" v-model="form.auResident" />
            Australian Resident?
          </label>
        </div>

        <div class="field span-2">
          <label for="reason">Reason for joining</label>
          <textarea id="reason" v-model.trim="form.reason" rows="4"></textarea>
        </div>

        <div class="field">
          <label for="suburb">Suburb</label>
          <input id="suburb" v-model.trim="form.suburb" type="text" />
        </div>

        <div class="actions span-2">
          <button type="submit">Submit</button>
          <button type="button" class="secondary" @click="clear">Clear</button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  username: '',
  gender: '',
  password: '',
  confirm: '',
  auResident: false,
  reason: '',
  suburb: '',
})

function submit () {
  alert('Submitted ✅')
}

function clear () {
  Object.keys(form).forEach(k => (form[k] = typeof form[k] === 'boolean' ? false : ''))
}
</script>

<style scoped>
.page{
  background:#f7eff3;
  min-height:calc(100vh - 56px);
  padding:24px 12px;
  display:flex;
  justify-content:center;
}

.card{
  width:100%;
  max-width:980px;
  background:#fff;
  border-radius:12px;
  box-shadow:0 8px 20px rgba(0,0,0,.06);
  padding:28px;
}

h1{
  margin:0 0 18px;
  font-size:28px;
  line-height:1.25;
}

.form{
  display:grid;
  grid-template-columns:1fr;
  gap:16px 20px; 
}
@media (min-width: 900px){
  .form{
    grid-template-columns:1fr 1fr; 
  }
}

.field{
  display:flex;
  flex-direction:column;
  gap:8px;
}
.field.checkbox{
  flex-direction:row;
  align-items:center;
}
.span-2{
  grid-column:1 / -1; 
}


input, select, textarea{
  width:100%;
  padding:10px 12px;
  border:1px solid #d9d9d9;
  border-radius:8px;
  font-size:14px;
  outline:none;
  transition:border-color .15s, box-shadow .15s;
}
input:focus, select:focus, textarea:focus{
  border-color:#7c3aed;
  box-shadow:0 0 0 3px rgba(124,58,237,.15);
}


.actions{
  display:flex;
  gap:12px;
  justify-content:flex-start;
  margin-top:8px;
}
button{
  padding:10px 16px;
  border:none;
  border-radius:10px;
  background:#7c3aed;
  color:#fff;
  font-weight:600;
  cursor:pointer;
}
button.secondary{
  background:#e5e7eb;
  color:#111827;
}
button:disabled{ opacity:.6; cursor:not-allowed; }
</style>