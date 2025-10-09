// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCA4KJWSjUTk6NSVVaT_uVkRbhnbTLufg0",
  authDomain: "week7-8624d.firebaseapp.com",
  projectId: "week7-8624d",
  storageBucket: "week7-8624d.firebasestorage.app",
  messagingSenderId: "135597302133",
  appId: "1:135597302133:web:4bca311625d995a531b33c",
  measurementId: "G-J00LDNW17Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);