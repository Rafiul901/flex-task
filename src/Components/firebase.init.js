// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_xjg_5aw_yfIqx12vrP3TAoVpKi6ptD4",
  authDomain: "flextask-4148d.firebaseapp.com",
  projectId: "flextask-4148d",
  storageBucket: "flextask-4148d.appspot.com",  // ✅ Fixed typo in domain name
  messagingSenderId: "1091217184726",
  appId: "1:1091217184726:web:bf77dba52ae9ffdc62b677"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
