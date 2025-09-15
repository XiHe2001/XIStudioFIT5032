// src/firebase.js
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyDnpTd4wSN-TfCjk1ESj7pdFK6MnXhW_Fk",
  authDomain: "jameshe-d5566.firebaseapp.com",
  projectId: "jameshe-d5566",
  storageBucket: "jameshe-d5566.firebasestorage.app",
  messagingSenderId: "348197534097",
  appId: "1:348197534097:web:d7558ba14088da9cf08230",
  measurementId: "G-1HGF38TVTL"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export { app }