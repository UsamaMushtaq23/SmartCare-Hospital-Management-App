import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCNO71r7C_NN_Tk_ll86IUX_NRutc701OA",
  authDomain: "smartcare-e2e4c.firebaseapp.com",
  projectId: "smartcare-e2e4c",
  storageBucket: "smartcare-e2e4c.firebasestorage.app",
  messagingSenderId: "873112780868",
  appId: "1:873112780868:web:187f59a3608e9e6994fc11",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);