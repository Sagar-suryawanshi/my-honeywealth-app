// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBWDxQzqWdYIHqPOoWnjyG4MnqvDVg0DsY",
  authDomain: "my-honeywealth-app.firebaseapp.com",
  projectId: "my-honeywealth-app",
  storageBucket: "my-honeywealth-app.firebasestorage.app",
  messagingSenderId: "913413460205",
  appId: "1:913413460205:web:01651859be1d72b8977ce4",
  measurementId: "G-LB28BBHPPD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };