<script setup>
import { reactive, onMounted, onBeforeUnmount, ref } from 'vue';
import { useDatabaseStore } from '@/stores/database';
import { useUserStore } from '@/stores/user';
import { useModalStore } from '@/stores/modal';
import CursoFormModal from '@/components/modals/CursoFormModal.vue';
import router from '@/router';

// Stores
const dbStore = useDatabaseStore();
const userStore = useUserStore();
const modalStore = useModalStore();

// Estados para modales
const showModalCrear = ref(false);
const showModalEditar = ref(false);

// Objeto reactivo del curso actual
const cursoEditando = reactive({
  id: null,
  nombre: "",
  descripcion: "",
  duracion: "",
  imagen: "",
  cupos: 0,
  inscritos: 0,
  costo: 0,
  codigo: "",
});

onMounted(() => {
  // Si no es admin, lo sacamos
  if (!userStore.user?.isAdmin) {
    router.push("/");
    return;
  }
  dbStore.obtenerCursos();
});

onBeforeUnmount(() => {
  dbStore.detenerEscucha();
});


const abrirModalCrear = () => {
  Object.assign(cursoEditando, {
    id: null,
    nombre: "",
    descripcion: "",
    duracion: "",
    imagen: "",
    cupos: 0,
    inscritos: 0,
    costo: 0,
    codigo: "",
  });
  showModalCrear.value = true;
};

const abrirModalEditar = (curso) => {
  Object.assign(cursoEditando, curso);
  showModalEditar.value = true;
};

const cerrarModales = () => {
  showModalCrear.value = false;
  showModalEditar.value = false;
};

const crearCurso = async (curso) => {
  await dbStore.agregarCurso(curso);

  cerrarModales();

  modalStore.openModal({
    title: "¡Curso agregado!",
    message: "El curso fue creado correctamente.",
  });
};

const actualizarCurso = async (curso) => {
  await dbStore.actualizarCurso(cursoEditando.id, curso);

  cerrarModales();

  modalStore.openModal({
    title: "Curso actualizado",
    message: "Los cambios fueron guardados correctamente.",
  });
};

const eliminarCurso = async (id, nombre) => {
  const ok = await modalStore.openModal({
    title: "Eliminar curso",
    message: `¿Estás seguro de eliminar el curso "${nombre}"? Esta acción no se puede deshacer.`,
    confirmText: "Sí, borrar",
    cancelText: "Cancelar",
  });

  if (!ok) return;

  await dbStore.eliminarCurso(id);

  modalStore.openModal({
    title: "Curso eliminado",
    message: "El curso fue eliminado correctamente.",
  });
};
</script>

<template>
  <div class="container py-4">

    <h2 class="text-center mb-4">Panel de Administración</h2>

    <!-- BOTÓN AGREGAR -->
    <div class="d-flex justify-content-end mb-3">
      <button class="btn btn-primary" @click="abrirModalCrear">
        + Agregar curso
      </button>
    </div>

    <!-- ALERTA DE ERROR -->
    <div v-if="dbStore.error" class="alert alert-danger text-center">
      {{ dbStore.error }}
    </div>

    <!-- TABLA DE CURSOS -->
    <div class="card shadow-sm">
      <div class="card-body">
        <h5 class="card-title mb-3">
          Listado de cursos ({{ dbStore.cursos.length }})
        </h5>

        <div class="table-responsive">
          <table class="table table-striped align-middle">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Código</th>
                <th>Cupos</th>
                <th>Inscritos</th>
                <th>Duración</th>
                <th>Costo</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="curso in dbStore.cursos" :key="curso.id">
                <td>{{ curso.nombre }}</td>
                <td>{{ curso.codigo }}</td>
                <td>{{ curso.cupos }}</td>
                <td>{{ curso.inscritos }}</td>
                <td>{{ curso.duracion }}</td>
                <td>
                  ${{ Number(curso.costo).toLocaleString('es-CL') }}
                </td>

                <td>
                  <!-- BOTÓN EDITAR -->
                  <button
                    class="btn btn-sm btn-outline-primary me-2"
                    @click="abrirModalEditar(curso)"
                  >
                    Editar
                  </button>

                  <!-- BOTÓN ELIMINAR -->
                  <button
                    class="btn btn-sm btn-outline-danger"
                    @click="eliminarCurso(curso.id, curso.nombre)"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>

              <tr v-if="!dbStore.cursos.length && !dbStore.cargando">
                <td colspan="7" class="text-center text-muted p-3">
                  No hay cursos registrados.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- LOADING -->
        <div v-if="dbStore.cargando" class="text-center my-3">
          <div class="spinner-border text-primary"></div>
        </div>
      </div>
    </div>

    <!-- MODAL: CREAR CURSO -->
    <CursoFormModal
      :show="showModalCrear"
      modo="crear"
      :curso="cursoEditando"
      @close="cerrarModales"
      @submit="crearCurso"
    />

    <!-- MODAL: EDITAR CURSO -->
    <CursoFormModal
      :show="showModalEditar"
      modo="editar"
      :curso="cursoEditando"
      @close="cerrarModales"
      @submit="actualizarCurso"
    />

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