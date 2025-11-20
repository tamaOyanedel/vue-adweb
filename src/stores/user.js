import { defineStore } from 'pinia'
import { ref } from 'vue'
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth'
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from '@/fireBaseConfig'
import router from '@/router'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const registerUser = async (email, password) => {
    loading.value = true;
    error.value = null;

    try {
      // 1. Crear usuario en Firebase Authentication
      const cred = await createUserWithEmailAndPassword(auth, email, password);

      // 2. Crear documento en Firestore con su rol
      await setDoc(doc(db, "usuarios", cred.user.email), {
        email: cred.user.email,
        isAdmin: false, // Por defecto NO es admin
      });

      // 3. Setear usuario local
      user.value = {
        email: cred.user.email,
        isAdmin: false,
      };

      router.push("/");
    } catch (err) {
      console.log("REGISTER ERROR:", err.code, err.message);
      error.value = traducirMensajeFirebase(err.code);
    } finally {
      loading.value = false;
    }
  };

  const loginUser = async (email, password) => {
    loading.value = true;
    error.value = null;

    try {
      // 1. Autenticación Firebase
      const cred = await signInWithEmailAndPassword(auth, email, password);

      // 2. Buscar rol del usuario
      const userRef = doc(db, "usuarios", cred.user.email);
      const snap = await getDoc(userRef);

      const esAdmin = snap.exists() && snap.data().isAdmin === true;

      // 3. Actualizar estado
      user.value = {
        email: cred.user.email,
        isAdmin: esAdmin,
      };

      console.log("🔐 LOGIN OK. Usuario guardado:", user.value)
      // 4. Redirección según rol
      router.push(esAdmin ? "/admin" : "/");
    } catch (err) {
      console.log("LOGIN ERROR:", err.code, err.message);
      error.value = traducirMensajeFirebase(err.code);
    } finally {
      loading.value = false;
    }
  };

  const logoutUser = async () => {
    await signOut(auth);
    user.value = null;
    router.push("/login");
  };

  const initAuthListener = () => {
    onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Buscar rol en Firestore
        const refUser = doc(db, "usuarios", firebaseUser.email);
        const snap = await getDoc(refUser);

        user.value = {
          email: firebaseUser.email,
          isAdmin: snap.exists() && snap.data().isAdmin === true,
        };
      } else {
        user.value = null;
      }
    });
  };

  const traducirMensajeFirebase = (code) => {
    switch (code) {
      case "auth/email-already-in-use":
        return "Este correo ya está registrado.";
      case "auth/invalid-email":
        return "El correo no es válido.";
      case "auth/weak-password":
        return "La contraseña debe tener al menos 6 caracteres.";
      case "auth/user-not-found":
        return "El usuario no existe.";
      case "auth/wrong-password":
        return "Contraseña incorrecta.";
      case "auth/invalid-login-credentials":
        return "Correo o contraseña incorrectos.";
      default:
        return "Ha ocurrido un error. Intenta nuevamente.";
    }
  };

  return {
    user,
    loading,
    error,
    registerUser,
    loginUser,
    logoutUser,
    initAuthListener,
  };
});