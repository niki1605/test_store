// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC_bxuW-3sjbVr7QZYekS8MH6WMC8Q9dvg",
  authDomain: "rucotvore-3701b.firebaseapp.com",
  projectId: "rucotvore-3701b",
  storageBucket: "rucotvore-3701b.firebasestorage.app",
  messagingSenderId: "1067210460411",
  appId: "1:1067210460411:web:0197cf43e835853478345e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

