import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  query,
  getDocs,
  collection,
  where,
  addDoc,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDM6ztTWDoE4pOdYg58Ma3CuD-rLMbonP4",
  authDomain: "test-220dd.firebaseapp.com",
  projectId: "test-220dd",
  storageBucket: "test-220dd.firebasestorage.app",
  messagingSenderId: "438237246366",
  appId: "1:438237246366:web:b8c71f2232408bbf6d5c8f",
  measurementId: "G-5Q7Z49TQV1",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);

export const loginWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);
export const commentscollection = collection(db, "comments");
export const addComment = async (text, user) => {
  await addDoc(commentscollection, {
    text,
    user: user.displayName,
    uid: user.uid,
    createdAt: new Date().getTime(),
  });
};

export const fetchComments = async () => {
  const snapshot = await getDocs(commentscollection);
  return snapshot.docs.map((doc) => doc.data());
};

/*
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

*/
