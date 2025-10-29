<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'

const email = ref('')
const password = ref('')
const userStore = useUserStore()

const register = () => {
  userStore.registerUser(email.value, password.value)
}
</script>

<template>
  <div class="container d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow p-4" style="max-width: 420px; width: 100%">
      <h3 class="text-center mb-3 fw-bold text-success">Crear cuenta</h3>

      <div v-if="userStore.error" class="alert alert-danger text-center py-2">
        {{ userStore.error }}
      </div>

      <form @submit.prevent="register">
        <div class="mb-3">
          <label for="email" class="form-label fw-bold">Correo electrónico</label>
          <input
            type="email"
            id="email"
            class="form-control"
            v-model="email"
            placeholder="ejemplo@correo.com"
            required
          />
        </div>

        <div class="mb-3">
          <label for="password" class="form-label fw-bold">Contraseña</label>
          <input
            type="password"
            id="password"
            class="form-control"
            v-model="password"
            placeholder="********"
            required
          />
        </div>

        <button
          type="submit"
          class="btn btn-success w-100 fw-bold"
          :disabled="userStore.loading"
        >
          <span v-if="userStore.loading" class="spinner-border spinner-border-sm me-2"></span>
          Registrarse
        </button>
      </form>

      <p class="text-center mt-3 mb-0">
        ¿Ya tienes cuenta?
        <RouterLink to="/login" class="text-decoration-none">Inicia sesión</RouterLink>
      </p>
    </div>
  </div>
</template>