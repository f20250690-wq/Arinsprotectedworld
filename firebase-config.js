// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDxf6Gt9TJEGSlUfczDr8YLFp7ceNPBvpk",
  authDomain: "ourlittleworld-34a47.firebaseapp.com",
  projectId: "ourlittleworld-34a47",
  storageBucket: "ourlittleworld-34a47.firebasestorage.app",
  messagingSenderId: "200331108717",
  appId: "1:200331108717:web:eac3d3fe8ab8de8c0efa64",
  measurementId: "G-YS7T6DC8G1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);