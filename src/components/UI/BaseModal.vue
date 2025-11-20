<script setup>
import { ref, watch, onMounted } from "vue";
import { Modal } from "bootstrap";

const props = defineProps({
  id: { type: String, default: "base-modal" },
  title: { type: String, default: "Confirmar acción" },
  message: { type: String, default: "" },
  confirmText: { type: String, default: "Aceptar" },
  cancelText: { type: String, default: "Cancelar" },
  show: { type: Boolean, default: false },
});

const emit = defineEmits(["confirm", "cancel"]);

const modalRef = ref(null);
let modalInstance = null;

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
  <div
    class="modal fade"
    :id="id"
    tabindex="-1"
    aria-hidden="true"
    ref="modalRef"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow border-0">

        <!-- HEADER -->
        <div class="modal-header bg-primary text-white">
          <h5 class="modal-title">{{ title }}</h5>
          <button
            type="button"
            class="btn-close"
            @click="$emit('cancel')"
          ></button>
        </div>

        <!-- BODY -->
        <div class="modal-body">
          <p class="mb-0">{{ message }}</p>
        </div>

        <!-- FOOTER -->
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-secondary"
            @click="$emit('cancel')"
          >
            {{ cancelText }}
          </button>

          <button
            type="button"
            class="btn btn-primary"
            @click="$emit('confirm')"
          >
            {{ confirmText }}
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
.modal-body {
  font-size: 1rem;
}
</style>