import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDxKu5kVI7wRRNKxo8tK9FtTqx0SCcppXk",
  authDomain: "gnadvisors-c664d.firebaseapp.com",
  projectId: "gnadvisors-c664d",
  storageBucket: "gnadvisors-c664d.firebasestorage.app",
  messagingSenderId: "195225732151",
  appId: "1:195225732151:web:c3b31a6b6971b7d5a26bb2",
  measurementId: "G-JCFXQJZ170",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
