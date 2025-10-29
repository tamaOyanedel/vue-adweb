<script setup>
import { reactive, onMounted, onBeforeUnmount, ref } from 'vue'
import { useDatabaseStore } from '@/stores/database'
import { useUserStore } from '@/stores/user'
import router from '@/router'

const dbStore = useDatabaseStore()
const userStore = useUserStore()

const curso = reactive({
  nombre: '',
  descripcion: '',
  duracion: '',
})
const editando = ref(false)
const idEditando = ref(null)

onMounted(() => {
  // Si no es admin, redirige al Home
  if (!userStore.user?.isAdmin) {
    router.push('/')
  } else {
    dbStore.obtenerCursos()
  }
})

onBeforeUnmount(() => {
  dbStore.detenerEscucha()
})

const guardarCurso = async () => {
  if (editando.value) {
    await dbStore.actualizarCurso(idEditando.value, curso)
  } else {
    await dbStore.agregarCurso(curso)
  }
  limpiarFormulario()
}

const editarCurso = (cursoData) => {
  curso.nombre = cursoData.nombre
  curso.descripcion = cursoData.descripcion
  curso.duracion = cursoData.duracion
  idEditando.value = cursoData.id
  editando.value = true
}

const eliminarCurso = async (id) => {
  if (confirm('¿Seguro que deseas eliminar este curso?')) {
    await dbStore.eliminarCurso(id)
  }
}

const cancelarEdicion = () => limpiarFormulario()

const limpiarFormulario = () => {
  curso.nombre = ''
  curso.descripcion = ''
  curso.duracion = ''
  idEditando.value = null
  editando.value = false
}
</script>

<template>
  <div class="container py-4">
    <h2 class="text-center mb-4">Panel de Administración</h2>

    <!-- Alerta -->
    <div v-if="dbStore.error" class="alert alert-danger">
      {{ dbStore.error }}
    </div>

    <!-- Formulario de curso -->
    <div class="card mb-4">
      <div class="card-body">
        <h5 class="card-title">{{ editando ? 'Editar curso' : 'Agregar nuevo curso' }}</h5>

        <form @submit.prevent="guardarCurso">
          <div class="mb-3">
            <label class="form-label">Nombre del curso</label>
            <input v-model="curso.nombre" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Descripción</label>
            <textarea v-model="curso.descripcion" class="form-control" rows="2" required></textarea>
          </div>

          <div class="mb-3">
            <label class="form-label">Duración</label>
            <input v-model="curso.duracion" type="text" class="form-control" required />
          </div>

          <div class="d-flex justify-content-between">
            <button type="submit" class="btn btn-primary">
              {{ editando ? 'Actualizar' : 'Agregar' }}
            </button>
            <button
              v-if="editando"
              type="button"
              class="btn btn-secondary"
              @click="cancelarEdicion"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Tabla de cursos -->
    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Duración</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="curso in dbStore.cursos" :key="curso.id">
            <td>{{ curso.nombre }}</td>
            <td>{{ curso.descripcion }}</td>
            <td>{{ curso.duracion }}</td>
            <td>
              <button
                class="btn btn-sm btn-outline-primary me-2"
                @click="editarCurso(curso)"
              >
                Editar
              </button>
              <button
                class="btn btn-sm btn-outline-danger"
                @click="eliminarCurso(curso.id)"
              >
                Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="dbStore.cargando" class="text-center my-4">
      <div class="spinner-border text-primary" role="status"></div>
    </div>
  </div>
</template>

<style scoped>
.table th,
.table td {
  vertical-align: middle;
}
.card {
  border-radius: 1rem;
}
</style>