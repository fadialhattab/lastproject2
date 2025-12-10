import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
} from "firebase/auth";
const firebaseConfig = {
    apiKey: "AIzaSyCrDDB5NOl7gBbexJN0bU2VazFIOp9sEyw",
    authDomain: "lastproject1-b6ce0.firebaseapp.com",
    projectId: "lastproject1-b6ce0",
    storageBucket: "lastproject1-b6ce0.firebasestorage.app",
    messagingSenderId: "780279473394",
    appId: "1:780279473394:web:2dac7aa303d5a5078a5c6b"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const loginWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);
