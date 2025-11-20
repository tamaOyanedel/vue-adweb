<script setup>
import Navbar from '@/components/UI/Navbar.vue';
import BaseModal from '@/components/UI/BaseModal.vue';
import { useModalStore } from '@/stores/modal';

const modalStore = useModalStore();
</script>

<template>
  <Navbar />

  <BaseModal
    id="modal-global"
    :show="modalStore.show"
    :title="modalStore.title"
    :message="modalStore.message"
    :confirmText="modalStore.confirmText"
    :cancelText="modalStore.cancelText"
    @confirm="modalStore.confirm"
    @cancel="modalStore.cancel"
  />

  <div class="container my-4">
    <RouterView />
  </div>
</template>