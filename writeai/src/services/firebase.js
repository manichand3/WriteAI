// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAf6INp-ROU9LdwCeEIWKZ2hCuRmZOk6qI",
  authDomain: "writeai-49f9b.firebaseapp.com",
  projectId: "writeai-49f9b",
  storageBucket: "writeai-49f9b.firebasestorage.app",
  messagingSenderId: "783486886713",
  appId: "1:783486886713:web:c7e92c87c357c8cc743ee8",
  measurementId: "G-X8S2KQP771",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
