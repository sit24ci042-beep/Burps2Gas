// Import Firebase
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// 🔥 Your Firebase config (from your screenshot)
const firebaseConfig = {
  apiKey: "AIzaSyBr4vUaEbWBZmIb05coWPjTCVT_BNew7mk",
  authDomain: "burps2gas-8e888.firebaseapp.com",
  databaseURL: "https://burps2gas-8e888-default-rtdb.firebaseio.com/",
  projectId: "burps2gas-8e888",
  storageBucket: "burps2gas-8e888.appspot.com",
  messagingSenderId: "315077534342",
  appId: "1:315077534342:web:55860672714df7b918e707"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔹 Get Realtime Database
export const db = getDatabase(app);