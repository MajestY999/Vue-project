<script setup>
import "../styles/booking.css";

defineProps({
  message: {
    type: String,
    default: "",
  },
});

defineEmits(["close"]);
</script>

<template>
  <div v-if="message" class="toast" role="status">
    <span>{{ message }}</span>
    <button aria-label="Закрыть уведомление" @click="$emit('close')">×</button>
  </div>
</template>
