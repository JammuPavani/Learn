// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDwIyFcVh66pT0RKyOnTBxrmRi92pBZKPg",
  authDomain: "aluna-95dd6.firebaseapp.com",
  projectId: "aluna-95dd6",
  storageBucket: "aluna-95dd6.firebasestorage.app",
  messagingSenderId: "989337955703",
  appId: "1:989337955703:web:469b0a214f9c37b2c5c572",
  measurementId: "G-L8VYJ6F1PT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);