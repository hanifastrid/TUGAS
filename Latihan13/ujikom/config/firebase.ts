// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBBxkGA-pzSo8YhkQwrKLRUKsVaFB-AEzk",
  authDomain: "ujikom-e7773.firebaseapp.com",
  projectId: "ujikom-e7773",
  storageBucket: "ujikom-e7773.firebasestorage.app",
  messagingSenderId: "816125069617",
  appId: "1:816125069617:web:0b6f3c1dc1d4f6784e0810",
  measurementId: "G-0N5C1W7G0X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);