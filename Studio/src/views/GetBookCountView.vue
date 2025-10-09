<template>
  <section>
    <h1>Book Counter</h1>
    <p>
      <button class="btn" @click="getCount" :disabled="loading">
        {{ loading ? 'Loading…' : 'Get Count from Cloud Function' }}
      </button>
    </p>
    <div v-if="error" style="color:#dc2626">{{ error }}</div>
    <div v-if="jsondata">
      <h3>Response JSON</h3>
      <pre>{{ jsondata }}</pre>
    </div>
  </section>
</template>

<script>
import axios from "axios"

export default {
  name: "GetBookCountView",
  data() {
    return {
      jsondata: null,
      loading: false,
      error: ""
    }
  },
  methods: {
    async getCount() {
      this.loading = true; this.error = ""; this.jsondata = null
      try {
        // const url = 'https://<region>-<project>.cloudfunctions.net/countBooks'
        const url = 'YOUR_FUNCTION_URL'
        const { data } = await axios.get(url)
        this.jsondata = JSON.stringify(data, null, 2)
      } catch (e) {
        this.error = "Failed to fetch book count"
        console.error(e)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>