// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, Analytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFBTqM2oebxKhxX8jJSg8MKI9c1lNcBLY",
  authDomain: "amiquiz.firebaseapp.com",
  projectId: "amiquiz",
  storageBucket: "amiquiz.appspot.com",
  messagingSenderId: "480899019191",
  appId: "1:480899019191:web:8f24a8e14dfad172d87832",
  measurementId: "G-ML6WWQ4GV8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
let analytics: Analytics | null = null;

if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { auth, db, analytics }; 