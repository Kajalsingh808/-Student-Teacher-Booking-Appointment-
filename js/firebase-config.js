import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyDrBfwIMlHmwN-GVDPtcuQtz1z6FALMdX8",
    authDomain: "student-teacher-13494.firebaseapp.com",
    projectId: "student-teacher-13494",
    storageBucket: "student-teacher-13494.firebasestorage.app",
    messagingSenderId: "372857656907",
    appId: "1:372857656907:web:1286e0d1c9e057d62f5fce",
    measurementId: "G-MS6LSH31F9"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);