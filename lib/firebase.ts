import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAF02iHtPh5zgdXZx2D4n_E7ewVnbPZCDk",
  authDomain: "netsom-6fedc.firebaseapp.com",
  projectId: "netsom-6fedc",
  storageBucket: "netsom-6fedc.firebasestorage.app",
  messagingSenderId: "518118657047",
  appId: "1:518118657047:web:c684edd65d423f590f6052",
  measurementId: "G-599QKRDJ17"
};

// Hubi haddii app-ku hore u jiray si aan loogu celcelin
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
export default app;