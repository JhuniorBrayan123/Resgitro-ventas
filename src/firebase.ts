import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBrMxnSi3DooKZpfO8Ls0ntoKzMK8zwHi4",
    authDomain: "registro-ventas-4fec8.firebaseapp.com",
    projectId: "registro-ventas-4fec8",
    storageBucket: "registro-ventas-4fec8.firebasestorage.app",
    messagingSenderId: "702613601914",
    appId: "1:702613601914:web:52e26b82cb9991e4a905c3",
    measurementId: "G-6LLB86157V"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
