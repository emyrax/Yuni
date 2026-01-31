// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {initializeAuth,getReactNativePersistence} from "firebase/auth"
import {ReactNativeAsyncStorage} from "@react-native-async-storage/async-storage"
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDIcHVeiuZw11XPP9yVx9dmIxJDB_Cj4YM",
  authDomain: "university-9cbb0.firebaseapp.com",
  projectId: "university-9cbb0",
  storageBucket: "university-9cbb0.firebasestorage.app",
  messagingSenderId: "820823831814",
  appId: "1:820823831814:web:51da50d51b509746085a87",
  measurementId: "G-YPRT6DRD21"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//getReactNativePersistence(AsyncStorage)
export const auth = initializeAuth(app,{
  persistence:getReactNativePersistence(ReactNativeAsyncStorage),
})

const analytics = getAnalytics(app)
export const db =getFirestore(app);