import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // ✅ Import Firestore

// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDADncSXMvi1Pqvq8ibavYurNG2YndtUfg",
  authDomain: "finalyearproject-a6e0a.firebaseapp.com",
  projectId: "finalyearproject-a6e0a",
  storageBucket: "finalyearproject-a6e0a.firebasestorage.app",
  messagingSenderId: "457255030485",
  appId: "1:457255030485:web:2b232b2c560291947fdc5c",
  measurementId: "G-0ZXJ30VQZ6",
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firestore Database
export const db = getFirestore(app);

// ✅ Initialize Firebase Authentication
export const auth = getAuth(app);

// ✅ Google Authentication Provider
export const googleProvider = new GoogleAuthProvider();

// ✅ Optional: OTP Helpers for Phone Login
export const setupRecaptcha = (auth) => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      "recaptcha-container",
      {
        size: "invisible",
        callback: () => {
          console.log("reCAPTCHA verified");
        },
      }
    );
  }
};

export const sendOtp = async (auth, phoneNumber) => {
  setupRecaptcha(auth);
  return signInWithPhoneNumber(auth, phoneNumber, window.recaptchaVerifier);
};
