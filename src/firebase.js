import { initializeApp } from "firebase/app"; 
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDRkue542lea2_dGydGVHeYy6SJfcKFbt4",
  authDomain: "crypto-price-tracking-d2c20.firebaseapp.com",
  projectId: "crypto-price-tracking-d2c20",
  storageBucket: "crypto-price-tracking-d2c20.firebasestorage.app",
  messagingSenderId: "908187307876",
  appId: "1:908187307876:web:cc26e45128a42cb006b471",
  measurementId: "G-KVGH67B7WG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig); 
export const auth = getAuth(app); 
const analytics = getAnalytics(app);
