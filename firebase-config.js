// firebase-config.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyDxfG9t9TJEGSlUfczDr8YLFp7ceNPBvpk",
  authDomain: "ourlittleworld-34a47.firebaseapp.com",
  projectId: "ourlittleworld-34a47",
  storageBucket: "ourlittleworld-34a47.firebasestorage.app",
  messagingSenderId: "200331108717",
  appId: "1:200331108717:web:eac3d3fe8ab8de8c0efa64",
  measurementId: "G-YS7T6DC8G1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
