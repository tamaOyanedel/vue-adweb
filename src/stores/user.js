import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth'
import { auth } from '@/fireBaseConfig'
import router from '@/router'

// 🔐 Usuario administrador predefinido
const adminEmail = 'admin@adweb.cl'
const adminPassword = 'Admin1234!' // puedes cambiarla o moverla a .env

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const registerUser = async (email, password) => {
    loading.value = true
    error.value = null
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      router.push('/')
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const loginUser = async (email, password) => {
    loading.value = true
    error.value = null
    try {
      // 🧩 Si coincide con el admin local
      if (email === adminEmail && password === adminPassword) {
        user.value = { email: adminEmail, isAdmin: true }
        router.push('/admin')
        return
      }

      // 🔑 Autenticación normal Firebase
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      user.value = {
        email: userCredential.user.email,
        isAdmin: false
      }

      router.push('/')
    } catch (err) {
      error.value = 'Correo o contraseña incorrectos'
    } finally {
      loading.value = false
    }
  }

  const logoutUser = async () => {
    await signOut(auth)
    user.value = null
    router.push('/login')
  }

  const initAuthListener = () => {
    onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        user.value = {
          email: firebaseUser.email,
          isAdmin: firebaseUser.email === adminEmail
        }
      } else {
        user.value = null
      }
    })
  }

  return {
    user,
    loading,
    error,
    loginUser,
    registerUser,
    logoutUser,
    initAuthListener,
  }
})