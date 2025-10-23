// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAZoVNanMSh3jpIJc2ZR1XXxmEeUure7kM",
  authDomain: "warm-paws-932c4.firebaseapp.com",
  projectId: "warm-paws-932c4",
  storageBucket: "warm-paws-932c4.firebasestorage.app",
  messagingSenderId: "432271691497",
  appId: "1:432271691497:web:c25a471ec5b545ca6a6a78",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
export default auth;
