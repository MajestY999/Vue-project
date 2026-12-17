<script setup>
import { ref } from "vue";
import { timeSlots } from "../data/product.js";

defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["book", "notice"]);
const selectedTimes = ref(["10:00", "11:00"]);

function toggleTime(time) {
  selectedTimes.value = selectedTimes.value.includes(time)
    ? selectedTimes.value.filter((selected) => selected !== time)
    : [...selectedTimes.value, time];
}
</script>

<template>
  <article class="resource-card">
    <img class="resource-image" :src="product.image" :alt="product.name" />
    <div class="resource-bottom">
      <div class="time-slots" aria-label="Свободное время">
        <button
          v-for="time in timeSlots"
          :key="time"
          class="time-slot"
          :class="{ 'time-slot-selected': selectedTimes.includes(time) }"
          @click="toggleTime(time)"
        >
          {{ time.replace(":", ".") }}–{{
            `${String(Number(time.slice(0, 2)) + 1).padStart(2, "0")}:00`.replace(
              ":",
              ".",
            )
          }}
        </button>
      </div>
      <div class="resource-actions">
        <button class="button button-primary" @click="emit('book', product)">
          Забронировать
        </button>
        <button
          class="button button-outline"
          @click="emit('notice', `${product.name} · ${product.type}`)"
        >
          Подробнее
        </button>
      </div>
    </div>
  </article>
</template>
