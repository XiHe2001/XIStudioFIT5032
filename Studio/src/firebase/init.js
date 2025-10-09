import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFunctions } from "firebase/functions";

const firebaseConfig = {
  apiKey: "AIzaSyDBD5PBMVMtTxNfMBTsm-r0mz-I2ZOS3uI",
  authDomain: "fit5032-studio-8d745.firebaseapp.com",
  projectId: "fit5032-studio-8d745",
  storageBucket: "fit5032-studio-8d745.firebasestorage.app",
  messagingSenderId: "614141914653",
  appId: "1:614141914653:web:4d45224852544dae1460f4"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
const functions = getFunctions(app);

export { app, db, auth, storage, functions };
export default db;