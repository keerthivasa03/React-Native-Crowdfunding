import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  EmailAuthProvider,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyApMA6bGXPIXGDVEik4hkK6LzgblPNFwYc",
  authDomain: "logincf-dbf09.firebaseapp.com",
  databaseURL: "https://logincf-dbf09-default-rtdb.firebaseio.com",
  projectId: "logincf-dbf09",
  storageBucket: "logincf-dbf09.appspot.com",
  messagingSenderId: "478032992517",
  appId: "1:478032992517:web:e7e6b02069a033c665bf6c",
  measurementId: "G-6EFFB2X1PP",
};

let app, auth;
if (!getApps().length) {
  try {
    app = initializeApp(firebaseConfig);
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (error) {
    console.error("Error initializing Firebase:", error);
    throw new Error("Failed to initialize Firebase.");
  }
} else {
  app = getApp();
  auth = getAuth(app);
}

const db = getFirestore(app);
const provider = new EmailAuthProvider();
const storage = getStorage(app);
export { app, auth, provider, db, storage };
