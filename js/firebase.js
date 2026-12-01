
// Firebase App
import {
    initializeApp,
    getApps,
    getApp
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";

// Firebase Firestore
import {
    getFirestore,
    collection,
    doc,
    addDoc,
    setDoc,
    getDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    serverTimestamp,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyBzafQ_E2f6sXZ271SnijZWg28mG5d5BTk",
    authDomain: "campusfix-fd485.firebaseapp.com",
    projectId: "campusfix-fd485",
    storageBucket: "campusfix-fd485.firebasestorage.app",
    messagingSenderId: "719013027775",
    appId: "1:719013027775:web:5e9ac8d12d0eb5576c4b0a"
};

// Initialize Firebase only once
const app = getApps().length
    ? getApp()
    : initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Export Firebase functions
export {
    app,
    db,
    collection,
    doc,
    addDoc,
    setDoc,
    getDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    serverTimestamp,
    onSnapshot
};
