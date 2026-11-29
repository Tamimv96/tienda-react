// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage, connectStorageEmulator } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAYKtbzFcdgQqdwrNMoUAqW0_t0HJxyWa0",
    authDomain: "tienda-react-90359.firebaseapp.com",
    projectId: "tienda-react-90359",
    storageBucket: "tienda-react-90359.firebasestorage.app",
    messagingSenderId: "961027608187",
    appId: "1:961027608187:web:9916191c1f3aed076f9cde"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

if (import.meta.env.DEV) {
    connectStorageEmulator(storage, "127.0.0.1", 9199);
}