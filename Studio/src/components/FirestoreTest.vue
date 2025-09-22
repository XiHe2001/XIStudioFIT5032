<template>
    <div>
      <h2>Firestore Test</h2>
      <button @click="addUser">Add User (Xi He)</button>
      <button @click="getUsers">Get Users</button>
  
      <ul>
        <li v-for="u in users" :key="u.id">
          {{ u.first }} {{ u.last }} - Birthday: {{ u.birthday }}
        </li>
      </ul>
    </div>
  </template>
  
  <script setup>
  import { ref } from "vue";
  import db from "@/firebase/init";
  import { collection, addDoc, getDocs } from "firebase/firestore";
  
  const users = ref([]);
  
  async function addUser() {
    try {
      await addDoc(collection(db, "users"), {
        first: "Xi",
        last: "He",
        birthday: 2001
      });
      alert("User added!");
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  }
  
  async function getUsers() {
    users.value = [];
    const querySnapshot = await getDocs(collection(db, "users"));
    querySnapshot.forEach((doc) => {
      users.value.push({ id: doc.id, ...doc.data() });
    });
  }
  </script>