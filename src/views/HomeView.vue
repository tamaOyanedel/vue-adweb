<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { useDatabaseStore } from '@/stores/database'
import { useUserStore } from '@/stores/user'

const dbStore = useDatabaseStore()
const userStore = useUserStore()

onMounted(() => {
  if (userStore.user) {
    dbStore.obtenerCursos()
  }
})

onBeforeUnmount(() => {
  dbStore.detenerEscucha()
})
</script>

<template>
  <div class="container py-4">
    <h2 class="text-center mb-4">Nuestros Cursos</h2>

    <div v-if="dbStore.cargando" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
    </div>

    <div v-else-if="!dbStore.cursos.length" class="alert alert-info text-center">
      No hay cursos disponibles por el momento.
    </div>

    <div class="row g-4">
      <div v-for="curso in dbStore.cursos" :key="curso.id" class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">{{ curso.nombre }}</h5>
            <p class="card-text text-muted">{{ curso.descripcion }}</p>
            <p class="card-text">
              <small class="text-secondary">Duración: {{ curso.duracion }}</small>
            </p>
          </div>
          <div class="card-footer bg-transparent border-0">
            <button class="btn btn-outline-primary w-100">Ver detalles</button>
          </div>
        </div>
      </div>
    </div>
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