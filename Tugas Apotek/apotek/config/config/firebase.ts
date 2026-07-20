// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCOBDxJXGHggHABMJg3kVBeuS0miuATbsE",
  authDomain: "db-obat.firebaseapp.com",
  projectId: "db-obat",
  storageBucket: "db-obat.firebasestorage.app",
  messagingSenderId: "995523499534",
  appId: "1:995523499534:web:cc5265485fdda89cd1ce5f",
  measurementId: "G-XSMWEGDNBT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
