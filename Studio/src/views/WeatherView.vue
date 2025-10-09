<template>
  <div class="center">
    <h1>WEATHER APP</h1>

    <div style="margin:12px 0;">
      <input
        v-model="city"
        type="text"
        placeholder="Enter city, e.g. Clayton, AU"
      />
      <button class="btn" @click="searchByCity">Search</button>
      <button class="btn" style="margin-left:6px" @click="fetchCurrentLocationWeather">
        Use My Location
      </button>
    </div>

    <main v-if="weatherData">
      <h2>{{ weatherData.name }}, {{ weatherData.sys.country }}</h2>
      <div v-if="iconUrl">
        <img :src="iconUrl" alt="Weather Icon" width="80" height="80" />
      </div>
      <p v-if="temperature !== null" style="font-size:20px;font-weight:600">
        {{ temperature }} °C
      </p>
      <p>{{ weatherData.weather[0].description }}</p>
    </main>

    <p v-if="error" style="color:#dc2626;margin-top:12px">{{ error }}</p>
  </div>
</template>

<script>
import axios from "axios";

const apikey = "6200505eb9ea00abb1dc4301167f9e57";

export default {
  name: "WeatherView",
  data() {
    return {
      city: "",
      weatherData: null,
      error: ""
    };
  },
  computed: {
    temperature() {
      return this.weatherData ? Math.round(this.weatherData.main.temp) : null;
    },
    iconUrl() {
      return this.weatherData
        ? `https://openweathermap.org/img/w/${this.weatherData.weather[0].icon}.png`
        : null;
    }
  },
  methods: {
    async searchByCity() {
      this.error = "";
      if (!this.city) {
        this.error = "Please enter a city name";
        return;
      }
      try {
        const { data } = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          { params: { q: this.city, appid: apikey, units: "metric" } }
        );
        this.weatherData = data;
      } catch (e) {
        this.error = "Failed to fetch weather by city";
        console.error(e);
      }
    },
    async fetchCurrentLocationWeather() {
      this.error = "";
      if (!navigator.geolocation) {
        this.error = "Geolocation not supported";
        return;
      }
      navigator.geolocation.getCurrentPosition(
        async ({ coords }) => {
          try {
            const { data } = await axios.get(
              "https://api.openweathermap.org/data/2.5/weather",
              {
                params: {
                  lat: coords.latitude,
                  lon: coords.longitude,
                  appid: apikey,
                  units: "metric"
                }
              }
            );
            this.weatherData = data;
          } catch (e) {
            this.error = "Failed to fetch weather by location";
            console.error(e);
          }
        },
        () => {
          this.error = "Location permission denied";
        }
      );
    }
  },
  mounted() {
    this.fetchCurrentLocationWeather();
  }
};
</script>

<style scoped>
.center { text-align: center; }
.btn { padding: 8px 12px; border-radius: 8px; border: 1px solid #ddd; background: #fafafa; cursor: pointer; }
input[type="text"] { padding: 8px 10px; border: 1px solid #ccc; border-radius: 8px; width: 260px; }
</style>