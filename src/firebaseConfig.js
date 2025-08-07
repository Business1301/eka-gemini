// src/firebaseConfig.js

// Import the functions you need from the Firebase SDKs
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // <-- IMPORTANT: We need this for the database

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDh-KAVDPL9DgGUW7D6xysA2q47q1hnMRk",
  authDomain: "eka-energy.firebaseapp.com",
  projectId: "eka-energy",
  storageBucket: "eka-energy.firebasestorage.app",
  messagingSenderId: "156764428836",
  appId: "1:156764428836:web:08c083e9ad2a9dfcdb56b1",
  measurementId: "G-Z7JDFB8C2D" // This is for Google Analytics, optional for core functionality
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Export db so you can use it in other parts of your app
export { db };

// If you want to use Analytics later, you would uncomment and use this:
// import { getAnalytics } from "firebase/analytics";
// const analytics = getAnalytics(app);