// Firebase Configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-storage.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQ3_ClbKbYnThANLqP-oBTIYUON60XGYY",
  authDomain: "junniorspizza.firebaseapp.com",
  projectId: "junniorspizza",
  storageBucket: "junniorspizza.firebasestorage.app",
  messagingSenderId: "167730192944",
  appId: "1:167730192944:web:3369dee3cc77f52226c3f5",
  measurementId: "G-2XG6JNBJN6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const realtimeDb = getDatabase(app);
