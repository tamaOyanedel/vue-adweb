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
    unsubscribe: null
  }),

  getters: {
    totalCursos: (state) => state.cursos.length
  },

  actions: {
    async obtenerCursos() {
      console.log("📡 database.js → obtenerCursos() ejecutándose…")
      try {
        this.cargando = true
        const q = query(collection(db, 'cursos'), orderBy('nombre', 'asc'))

        if (this.unsubscribe) {
          this.unsubscribe()
        }

        this.unsubscribe = onSnapshot(
          q,
          (snapshot) => {
            this.cursos = snapshot.docs.map((docSnap) => {
              const data = docSnap.data();

              return {
                id: docSnap.id,
                ...data,
                imagen: data.imagen ?? data.img ?? '',
                costo: data.costo ?? data.precio ?? 0,
                cupos: data.cupos ?? 0,
                inscritos: data.inscritos ?? 0,
                codigo: data.codigo ?? '',
                estado: data.estado ?? false
              };
            });
            this.cargando = false
          },
          (error) => {
            console.error('Error al obtener cursos:', error)
            this.error = error
            this.cargando = false
          },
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
          imagen: curso.imagen,
          cupos: curso.cupos,
          inscritos: curso.inscritos,
          costo: curso.costo,
          codigo: curso.codigo,
          fechaCreacion: new Date()
        })
        this.cargando = false;
      } catch (e) {
        console.error('Error al agregar el curso:', e)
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
          duracion: curso.duracion,
          imagen: curso.imagen,
          cupos: curso.cupos,
          inscritos: curso.inscritos,
          costo: curso.costo,
          codigo: curso.codigo
        })
        this.cargando = false
      } catch (e) {
        console.error('Error al actualizar el curso:', e)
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
        console.error('Error al eliminar el curso:', e)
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
