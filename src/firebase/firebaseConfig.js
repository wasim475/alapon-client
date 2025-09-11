// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBqHzxZcvonCw3qH3nCMaMkNZh_-yHJ-o0",
  authDomain: "alapon-d8b76.firebaseapp.com",
  projectId: "alapon-d8b76",
  storageBucket: "alapon-d8b76.firebasestorage.app",
  messagingSenderId: "664398536667",
  appId: "1:664398536667:web:653ce5ba5cb9dc109191fe",
  measurementId: "G-Y48J0ZJ8G2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;