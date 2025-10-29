<script setup>
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const isAdmin = computed(() => userStore.user?.isAdmin === true)
const logout = () => userStore.logoutUser()
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
    <div class="container">
      <RouterLink class="navbar-brand fw-bold" to="/">Adweb Online</RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto align-items-center">
          <!-- Home -->
          <li v-if="userStore.user" class="nav-item">
            <RouterLink class="nav-link" to="/">Inicio</RouterLink>
          </li>

          <!-- Solo Admin -->
          <li v-if="isAdmin" class="nav-item">
            <RouterLink class="nav-link" to="/admin">Panel Admin</RouterLink>
          </li>

          <!-- Usuario conectado -->
          <li v-if="userStore.user" class="nav-item mx-2 text-light small">
            <i class="bi bi-person-circle me-1"></i>
            {{ userStore.user.email }}
          </li>

          <!-- Botón Logout/Login -->
          <li class="nav-item">
            <button
              v-if="userStore.user"
              class="btn btn-outline-light btn-sm ms-2"
              @click="logout"
            >
              Cerrar sesión
            </button>
            <RouterLink
              v-else
              to="/login"
              class="btn btn-outline-light btn-sm ms-2"
            >
              Iniciar sesión
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar .nav-link.router-link-active {
  color: #0d6efd;
  font-weight: bold;
}
</style>