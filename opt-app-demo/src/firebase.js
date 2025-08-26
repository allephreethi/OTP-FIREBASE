// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";   // ✅ use modular import

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBp44dY9L_u94mdNPDIX29HX7z14lEyvTc",
  authDomain: "otp-app-demo-24ea6.firebaseapp.com",
  projectId: "otp-app-demo-24ea6",
  storageBucket: "otp-app-demo-24ea6.appspot.com",   
  messagingSenderId: "404139093111",
  appId: "1:404139093111:web:d78be7298493dc9a38aa72"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);   // ✅ export auth for use in App.js
export default app;
