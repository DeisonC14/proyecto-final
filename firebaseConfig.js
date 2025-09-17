// Import the functions you need from the SDKs you need
// import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAObNecOuJIrOnOfmwonBisASkHaxRtffE",
  authDomain: "administrador-f9f77.firebaseapp.com",
  projectId: "administrador-f9f77",
  storageBucket: "administrador-f9f77.firebasestorage.app",
  messagingSenderId: "1096724517829",
  appId: "1:1096724517829:web:2392cd5bc9718f5876f1ac",
  measurementId: "G-9YVGNNMXEG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const auth = getAuth(app);
export { auth };
export default app;
