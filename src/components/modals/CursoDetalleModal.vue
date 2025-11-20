<script setup>
import { onMounted, ref, watch } from "vue";
import { Modal } from "bootstrap";

const props = defineProps({
  show: { type: Boolean, default: false },
  curso: { type: Object, default: () => ({}) },
});

const emit = defineEmits(["close", "inscribir"]);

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
    if (visible) modalInstance.show();
    else modalInstance.hide();
  }
);
</script>

<template>
  <div class="modal fade" tabindex="-1" ref="modalRef">
    <div class="modal-dialog modal-lg modal-dialog-centered">
      <div class="modal-content shadow border-0">
        <!-- HEADER -->
        <div class="modal-header bg-primary text-white">
          <h5 class="modal-title">
            {{ curso?.nombre || "Curso" }}
          </h5>
          <button type="button" class="btn-close" @click="$emit('close')"></button>
        </div>

        <!-- BODY -->
        <div class="modal-body">
          <div class="row">

            <!-- Imagen -->
            <div class="col-md-5 mb-3 text-center">
              <img
                v-if="curso?.imagen"
                :src="curso.imagen"
                class="img-fluid rounded shadow-sm"
                :alt="curso.nombre"
                style="max-height: 240px; object-fit: cover;"
              />
              <div v-else class="bg-light p-5 rounded text-muted small">
                Sin imagen disponible
              </div>
            </div>

            <!-- Información principal -->
            <div class="col-md-7">
              <h5 class="fw-bold">{{ curso?.nombre }}</h5>

              <p class="text-muted">{{ curso?.descripcion }}</p>

              <ul class="list-group small">
                <li class="list-group-item">
                  <strong>Código:</strong> {{ curso?.codigo }}
                </li>

                <li class="list-group-item">
                  <strong>Duración:</strong> {{ curso?.duracion }}
                </li>

                <li class="list-group-item">
                  <strong>Cupos:</strong>
                  {{ curso?.inscritos }} / {{ curso?.cupos }}
                </li>

                <li class="list-group-item">
                  <strong>Costo:</strong>
                  <span class="text-success fw-bold">
                    ${{ Number(curso?.costo).toLocaleString("es-CL") }}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- FOOTER -->
        <div class="modal-footer d-flex justify-content-between">

          <!-- BOTÓN INSCRIBIR -->
          <button
            v-if="curso?.inscritos < curso?.cupos"
            class="btn btn-success px-4"
            @click="$emit('inscribir', curso)"
          >
            Quiero inscribirme
          </button>

          <button
            v-else
            class="btn btn-secondary"
            disabled
          >
            Curso lleno
          </button>

          <!-- Cerrar -->
          <button class="btn btn-outline-secondary" @click="$emit('close')">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-content {
  border-radius: 1rem;
}
.list-group-item {
  border-left: 0;
  border-right: 0;
}

.img-fluid {
  transition: transform 0.25s ease;
}
.img-fluid:hover {
  transform: scale(1.03);
}
</style>