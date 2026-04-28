import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCSXGEefI5uKoa3Ql5GJ3Q1UjhemPxapuY",
  authDomain: "geomath-app.firebaseapp.com",
  databaseURL: "https://geomath-app-default-rtdb.firebaseio.com/",
  projectId: "geomath-app",
  storageBucket: "geomath-app.appspot.com",
  messagingSenderId: "951765692118",
  appId: "1:951765692118:web:2b719ecc28bb051d8f2377"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Ekspor modul Firebase agar bisa digunakan di file lain
export const auth = getAuth(app);
export const db = getDatabase(app);
