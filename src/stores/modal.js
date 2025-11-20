import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useModalStore = defineStore('modal', () => {
  const show = ref(false)
  const title = ref("")
  const message = ref("")
  const confirmText = ref("Aceptar")
  const cancelText = ref("Cancelar")

  let resolver = null

  const openModal = (options) => {
    title.value = options.title || ""
    message.value = options.message || ""
    confirmText.value = options.confirmText || "Aceptar"
    cancelText.value = options.cancelText || "Cancelar"

    show.value = true

    return new Promise((resolve) => {
      resolver = resolve
    })
  }

  const confirm = () => {
    show.value = false
    if (resolver) resolver(true)
  }

  const cancel = () => {
    show.value = false
    if (resolver) resolver(false)
  }

  return { show, title, message, confirmText, cancelText, openModal, confirm, cancel }
})
