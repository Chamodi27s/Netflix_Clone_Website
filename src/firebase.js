import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBr4AzPOil-0ZvYUeV75ZemvxnRBYC0hqc",
  authDomain: "netflix-clone-7044f.firebaseapp.com",
  projectId: "netflix-clone-7044f",
  storageBucket: "netflix-clone-7044f.firebasestorage.app",
  messagingSenderId: "11097181993",
  appId: "1:11097181993:web:7658ee4f9ee85415bd3138"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.log(error);
    toast.error(error.code.split("/")[1].split('-').join(" "));
  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    toast.error(error.code.split("/")[1].split('-').join(" "));
  }
};

// ✅ Fixed: make logout async + handle errors
const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.log("Logout error:", error);
    alert(error.message);
  }
};

export { auth, db, signup, login, logout };
