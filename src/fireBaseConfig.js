import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyCo4FzunUqYECCpim3Hy30m6B7SZkWJLWY",
    authDomain: "vue-adweb.firebaseapp.com",
    projectId: "vue-adweb",
    storageBucket: "vue-adweb.firebasestorage.app",
    messagingSenderId: "1011977119969",
    appId: "1:1011977119969:web:51dd17e54aa78861e82fa0"
  };

// Inicializa Firebase
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

// Exporta instancias listas para importar
export { app, auth, db }