// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAxMsuPgE4C4mfRdgovA9-DTwP7Soz9e1c",
  authDomain: "shop-cdb43.firebaseapp.com",
  projectId: "shop-cdb43",
  storageBucket: "shop-cdb43.firebasestorage.app",
  messagingSenderId: "600471021161",
  appId: "1:600471021161:web:2bf1d4d6d6e8d422b364f8",
  measurementId: "G-B39YJ8NC75"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;