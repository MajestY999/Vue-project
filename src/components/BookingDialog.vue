<script setup>
import { ref } from "vue";
import { people, timeSlots } from "../data/product.js";
import "../styles/booking.css";

const props = defineProps({
  mode: {
    type: String,
    default: "booking",
  },
});

const emit = defineEmits(["close", "submit"]);
const eventName = ref("");
const description = ref("");
const selectedTimes = ref(["10:00", "11:00"]);
const selectedPeople = ref([people[0].id, people[1].id]);
const errorMessage = ref("");

const isNewEvent = props.mode === "event";

function toggleSelection(list, item) {
  return list.includes(item)
    ? list.filter((selected) => selected !== item)
    : [...list, item];
}

function submit() {
  if (!eventName.value.trim()) {
    errorMessage.value = "Введите название мероприятия, чтобы продолжить.";
    return;
  }
  if (!selectedTimes.value.length) {
    errorMessage.value = "Выберите хотя бы один временной слот.";
    return;
  }
  emit("submit", eventName.value.trim());
}
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <section
      class="dialog"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="isNewEvent ? 'new-event-title' : 'booking-title'"
    >
      <button class="dialog-close" aria-label="Закрыть" @click="emit('close')">
        ×
      </button>
      <p class="dialog-kicker">
        {{ isNewEvent ? "СБР · Новое мероприятие" : "СБР · Бронирование" }}
      </p>
      <h2 :id="isNewEvent ? 'new-event-title' : 'booking-title'">
        {{ isNewEvent ? "Новое мероприятие" : "Бронирование" }}
      </h2>
      <label class="field-label" for="event-name">
        {{ isNewEvent ? "Название" : "Мероприятие" }}
      </label>
      <input
        id="event-name"
        v-model="eventName"
        class="dialog-input"
        :placeholder="
          isNewEvent ? 'Введите название мероприятия' : 'Выберите мероприятие'
        "
      />
      <p class="field-label time-label">Выберите время мероприятия</p>
      <div class="dialog-time-grid">
        <button
          v-for="time in timeSlots"
          :key="time"
          class="dialog-time"
          :class="{ 'dialog-time-active': selectedTimes.includes(time) }"
          @click="
            selectedTimes = toggleSelection(selectedTimes, time);
            errorMessage = '';
          "
        >
          {{ time }} –
          {{ `${String(Number(time.slice(0, 2)) + 1).padStart(2, "0")}:00` }}
        </button>
      </div>
      <p class="field-label people-label">Ответственные лица</p>
      <div class="people-chips">
        <button
          v-for="person in people.slice(0, 2)"
          :key="person.id"
          class="person-chip"
          :class="{ 'person-chip-muted': !selectedPeople.includes(person.id) }"
          @click="selectedPeople = toggleSelection(selectedPeople, person.id)"
        >
          {{ person.name }} <span>×</span>
        </button>
        <button
          class="add-person"
          aria-label="Добавить ответственного"
          @click="errorMessage = 'Выберите сотрудника из списка пользователей.'"
        >
          +
        </button>
      </div>
      <label class="field-label description-label" for="event-description">
        Дополнительная информация
      </label>
      <textarea
        id="event-description"
        v-model="description"
        class="dialog-input dialog-textarea"
        placeholder="Добавить комментарий"
      ></textarea>
      <p v-if="errorMessage" class="form-notice">{{ errorMessage }}</p>
      <div class="dialog-actions">
        <button class="button button-primary button-submit" @click="submit">
          Забронировать
        </button>
        <button
          class="button button-outline button-cancel"
          @click="emit('close')"
        >
          Отмена
        </button>
      </div>
    </section>
  </div>
</template>
