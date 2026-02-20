import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // Ye line missing thi

const firebaseConfig = {
  apiKey: "AIzaSyDjWTkx-NnI1i5SQC4yXZOOmyWpC3MbrVQ",
  authDomain: "agriculture-project-f351a.firebaseapp.com",
  projectId: "agriculture-project-f351a",
  storageBucket: "agriculture-project-f351a.firebasestorage.app",
  messagingSenderId: "925657019358",
  appId: "1:925657019358:web:2afb309bf9e3a7779da34f",
  measurementId: "G-2F4MWVCEW3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exports
export const db = getFirestore(app);
export const auth = getAuth(app); 