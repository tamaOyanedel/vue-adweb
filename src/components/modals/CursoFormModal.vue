<script setup>
import { reactive, watch, ref, onMounted } from "vue";
import { Modal } from "bootstrap";

const props = defineProps({
  show: Boolean,
  modo: { type: String, default: "crear" },
  curso: { type: Object, default: () => ({}) },
});

const emit = defineEmits(["close", "submit"]);

const form = reactive({
  nombre: "",
  descripcion: "",
  duracion: "",
  imagen: "",
  cupos: 0,
  inscritos: 0,
  costo: 0,
  codigo: "",
});

watch(
  () => props.curso,
  (value) => {
    Object.assign(form, value);
  },
  { deep: true }
);

const modalRef = ref(null);
let modalInstance;

onMounted(() => {
  modalInstance = new Modal(modalRef.value, {
    backdrop: "static",
    keyboard: true,
  });
});

watch(
  () => props.show,
  (visible) => {
    if (visible) {
      modalInstance.show();
    } else {
      modalInstance.hide();
    }
  }
);

const submitForm = () => {
  emit("submit", { ...form });
};
</script>

<template>
  <div class="modal fade" tabindex="-1" ref="modalRef">
    <div class="modal-dialog modal-lg modal-dialog-centered">
      <div class="modal-content shadow-lg border-0">

        <!-- HEADER -->
        <div class="modal-header bg-primary text-white">
          <h5 class="modal-title">
            {{ modo === "crear" ? "Agregar Curso" : "Editar Curso" }}
          </h5>
          <button type="button" class="btn-close" @click="$emit('close')"></button>
        </div>

        <!-- BODY -->
        <div class="modal-body">
          <form @submit.prevent="submitForm">
            <div class="row g-3">

              <!-- Nombre -->
              <div class="col-md-6">
                <label class="form-label">Nombre del curso</label>
                <input
                  v-model="form.nombre"
                  type="text"
                  class="form-control"
                  required
                />
              </div>

              <!-- Código -->
              <div class="col-md-6">
                <label class="form-label">Código</label>
                <input
                  v-model="form.codigo"
                  type="text"
                  class="form-control"
                  required
                />
              </div>

              <!-- Descripción -->
              <div class="col-12">
                <label class="form-label">Descripción</label>
                <textarea
                  v-model="form.descripcion"
                  class="form-control"
                  rows="2"
                  required
                ></textarea>
              </div>

              <!-- Duración -->
              <div class="col-md-6">
                <label class="form-label">Duración</label>
                <input
                  v-model="form.duracion"
                  type="text"
                  class="form-control"
                  placeholder="Ej: 8 semanas"
                />
              </div>

              <!-- Imagen -->
              <div class="col-md-6">
                <label class="form-label">URL imagen del curso</label>
                <input
                  v-model="form.imagen"
                  type="url"
                  class="form-control"
                  placeholder="https://..."
                />
              </div>

              <!-- Cupos -->
              <div class="col-md-4">
                <label class="form-label">Cupos totales</label>
                <input
                  v-model.number="form.cupos"
                  type="number"
                  min="0"
                  class="form-control"
                  required
                />
              </div>

              <!-- Inscritos -->
              <div class="col-md-4">
                <label class="form-label">Inscritos</label>
                <input
                  v-model.number="form.inscritos"
                  type="number"
                  min="0"
                  class="form-control"
                  required
                />
              </div>

              <!-- Costo -->
              <div class="col-md-4">
                <label class="form-label">Costo</label>
                <div class="input-group">
                  <span class="input-group-text">$</span>
                  <input
                    v-model.number="form.costo"
                    type="number"
                    min="0"
                    class="form-control"
                    required
                  />
                </div>
              </div>

            </div>

            <!-- BOTONES -->
            <div class="d-flex justify-content-end mt-4">
              <button
                type="button"
                class="btn btn-secondary me-2"
                @click="$emit('close')"
              >
                Cancelar
              </button>

              <button class="btn btn-primary">
                {{ modo === "crear" ? "Agregar curso" : "Actualizar curso" }}
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-content {
  border-radius: 1rem;
}
</style>