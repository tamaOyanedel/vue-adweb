import { defineStore } from 'pinia'
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  getFirestore,
  query,
  orderBy
} from 'firebase/firestore'
import { db } from '@/fireBaseConfig'

export const useDatabaseStore = defineStore('database', {
  state: () => ({
    cursos: [],
    cargando: false,
    error: null,
    unsubscribe: null // guarda la suscripción para poder detenerla si es necesario
  }),

  actions: {
    // Escucha en tiempo real la colección de cursos
    async obtenerCursos() {
      try {
        this.cargando = true
        const q = query(collection(db, 'cursos'), orderBy('nombre', 'asc'))

        // si ya hay una suscripción previa, la detenemos
        if (this.unsubscribe) {
          this.unsubscribe()
        }

        this.unsubscribe = onSnapshot(
          q,
          (snapshot) => {
            this.cursos = snapshot.docs.map((doc) => ({
              id: doc.id,
              ...doc.data()
            }))
            this.cargando = false
          },
          (error) => {
            console.error('Error al obtener cursos:', error)
            this.error = error
            this.cargando = false
          }
        )
      } catch (e) {
        console.error('Error al conectar con Firestore:', e)
        this.error = e
        this.cargando = false
      }
    },

    // Agregar un nuevo curso
    async agregarCurso(curso) {
      try {
        this.cargando = true
        await addDoc(collection(db, 'cursos'), {
          nombre: curso.nombre,
          descripcion: curso.descripcion,
          duracion: curso.duracion,
          fechaCreacion: new Date()
        })
        this.cargando = false
      } catch (e) {
        console.error('Error al agregar curso:', e)
        this.error = e
        this.cargando = false
      }
    },

    // Actualizar un curso existente
    async actualizarCurso(id, curso) {
      try {
        this.cargando = true
        const ref = doc(db, 'cursos', id)
        await updateDoc(ref, {
          nombre: curso.nombre,
          descripcion: curso.descripcion,
          duracion: curso.duracion
        })
        this.cargando = false
      } catch (e) {
        console.error('Error al actualizar curso:', e)
        this.error = e
        this.cargando = false
      }
    },

    // Eliminar un curso
    async eliminarCurso(id) {
      try {
        this.cargando = true
        const ref = doc(db, 'cursos', id)
        await deleteDoc(ref)
        this.cargando = false
      } catch (e) {
        console.error('Error al eliminar curso:', e)
        this.error = e
        this.cargando = false
      }
    },

    // Detiene la escucha en tiempo real (opcional al desmontar componente)
    detenerEscucha() {
      if (this.unsubscribe) {
        this.unsubscribe()
        this.unsubscribe = null
      }
    }
  }
})
