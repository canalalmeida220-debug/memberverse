import { initializeApp, getApps, getApp, type FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

// INSTRUÇÕES PARA O USUÁRIO:
// 1. Vá para o console do Firebase (https://console.firebase.google.com/).
// 2. Navegue até a seção de Autenticação.
// 3. Na aba "Sign-in method", ative o provedor "Email/Password".

const firebaseConfig: FirebaseOptions = {
  projectId: "memberverse-egy0b",
  appId: "1:453739677515:web:ca1f39d3d7576fe8a40ace",
  storageBucket: "memberverse-egy0b.firebasestorage.app",
  apiKey: "AIzaSyDDEB0KhfZkydgUf0vzY_JQN4pvB7xdST4",
  authDomain: "memberverse-egy0b.firebaseapp.com",
  messagingSenderId: "453739677515",
};

// Inicializa o Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
