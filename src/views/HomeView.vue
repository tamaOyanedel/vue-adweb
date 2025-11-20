<script setup>
import { onMounted, onBeforeUnmount, computed, reactive, ref } from 'vue'
import { useDatabaseStore } from '@/stores/database'
import { useUserStore } from '@/stores/user'
import { useModalStore } from '@/stores/modal'
import CursoDetalleModal from '@/components/modals/CursoDetalleModal.vue'

// Stores
const dbStore = useDatabaseStore()
const userStore = useUserStore()
const modalStore = useModalStore()


// Modal de detalles
const showModalDetalle = ref(false)
const cursoSeleccionado = reactive({})

// Filtros
const search = ref("");
const filtroEstado = ref("todos");

const estadoCurso = (curso) => {
  if (curso.inscritos >= curso.cupos) return "Lleno";
  if (curso.inscritos >= curso.cupos - 2) return "Pronto a llenarse";
  return "Disponible";
};

const cursosFiltrados = computed(() => {
  return dbStore.cursos
    .filter((curso) => {
      // Buscar por nombre
      if (!curso.nombre.toLowerCase().includes(search.value.toLowerCase())) {
        return false;
      }

      // Filtro por estado
      const estado = estadoCurso(curso);
      if (filtroEstado.value === "disponible" && estado !== "Disponible") return false;
      if (filtroEstado.value === "pronto" && estado !== "Pronto a llenarse") return false;
      if (filtroEstado.value === "lleno" && estado !== "Lleno") return false;

      return true;
    });
});

const verDetalles = (curso) => {
  Object.assign(cursoSeleccionado, curso);
  showModalDetalle.value = true;
};

const cerrarModal = () => {
  showModalDetalle.value = false;
};

const inscribirUsuario = async (curso) => {
  console.log("📌 inscribirUsuario() ejecutado con:", curso)

  // Validar cupos
  if (curso.inscritos >= curso.cupos) {
    alert("Este curso está lleno.")
    return
  }

  const confirmar = confirm(
    `¿Deseas inscribirte en el curso "${curso.nombre}"?`
  )

  if (!confirmar) return

  await dbStore.actualizarCurso(curso.id, {
    ...curso,
    inscritos: curso.inscritos + 1,
  })

  alert("¡Inscripción exitosa!")

  cerrarModal()
}

onMounted(() => {
  if (userStore.user) dbStore.obtenerCursos();
});

onBeforeUnmount(() => {
  dbStore.detenerEscucha();
});
</script>

<template>
  <div class="container py-4">

    <h2 class="text-center mb-4">Nuestros Cursos</h2>

    <!-- BUSCADOR + FILTROS -->
    <div class="row mb-4">
      <div class="col-md-6 mb-2">
        <input
          v-model="search"
          type="text"
          class="form-control"
          placeholder="Buscar cursos por nombre..."
        />
      </div>

      <div class="col-md-6 mb-2">
        <select v-model="filtroEstado" class="form-select">
          <option value="todos">Todos los cursos</option>
          <option value="disponible">Disponibles</option>
          <option value="pronto">Pronto a llenarse</option>
          <option value="lleno">Llenos</option>
        </select>
      </div>
    </div>

    <!-- LOADING -->
    <div v-if="dbStore.cargando" class="text-center my-5">
      <div class="spinner-border text-primary" role="status"></div>
    </div>

    <!-- SIN CURSOS -->
    <div v-else-if="!cursosFiltrados.length" class="alert alert-info text-center">
      No se encontraron cursos con los filtros aplicados.
    </div>

    <!-- LISTADO DE CURSOS -->
    <div class="row g-4">
      <div
        v-for="curso in cursosFiltrados"
        :key="curso.id"
        class="col-md-4"
      >
        <div class="card h-100 shadow-sm">

          <!-- Estado del curso -->
          <span
            class="badge position-absolute m-2"
            :class="{
              'bg-success': estadoCurso(curso) === 'Disponible',
              'bg-warning text-dark': estadoCurso(curso) === 'Pronto a llenarse',
              'bg-danger': estadoCurso(curso) === 'Lleno'
            }"
          >
            {{ estadoCurso(curso) }}
          </span>

          <!-- Imagen -->
          <img
            v-if="curso.imagen"
            :src="curso.imagen"
            class="card-img-top"
            :alt="curso.nombre"
            style="object-fit: cover; height: 180px;"
          />

          <div class="card-body">
            <h5 class="card-title">{{ curso.nombre }}</h5>
            <p class="card-text text-muted">{{ curso.descripcion }}</p>

            <p class="card-text mb-1">
              <small class="text-secondary">Duración: {{ curso.duracion }}</small>
            </p>

            <p class="card-text mb-0">
              <small class="text-secondary">
                Cupos: {{ curso.inscritos }}/{{ curso.cupos }}
              </small>
            </p>
          </div>

          <div class="card-footer bg-transparent border-0">
            <button class="btn btn-outline-primary w-100" @click="verDetalles(curso)">
              Ver detalles
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- MODAL DETALLES -->
    <CursoDetalleModal
      :show="showModalDetalle"
      :curso="cursoSeleccionado"
      @close="cerrarModal"
      @inscribir="inscribirUsuario"
    />

  </div>
</template>

<style scoped>
.card {
  border-radius: 1rem;
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-5px);
}
</style>