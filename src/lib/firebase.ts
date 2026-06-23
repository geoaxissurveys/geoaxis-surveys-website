import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBGvEizC2RGgcEGeFe0QpGEwdCFUQZtuos",
  authDomain: "gen-lang-client-0473938509.firebaseapp.com",
  projectId: "gen-lang-client-0473938509",
  storageBucket: "gen-lang-client-0473938509.firebasestorage.app",
  messagingSenderId: "893472955209",
  appId: "1:893472955209:web:8fb8d3ce6205ea14269898"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, "ai-studio-0ccb7467-5d20-4e89-8be5-f19fd65cdbd8");
export const storage = getStorage(app);
