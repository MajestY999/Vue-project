<script setup>
import { computed, ref } from "vue";
import {
  invitations,
  monthNames,
  monthNamesGenitive,
} from "../data/product.js";
import "../styles/sidebar.css";

defineEmits(["notice"]);

const activeMonth = ref(11);
const activeDay = ref(14);

const calendarDays = computed(() => {
  const count = new Date(2023, activeMonth.value + 1, 0).getDate();
  const mondayFirstOffset =
    (new Date(2023, activeMonth.value, 1).getDay() + 6) % 7;
  return [
    ...Array(mondayFirstOffset).fill(null),
    ...Array.from({ length: count }, (_, index) => index + 1),
  ];
});

function changeMonth(offset) {
  activeMonth.value = (activeMonth.value + offset + 12) % 12;
  activeDay.value = null;
}
</script>

<template>
  <aside class="sidebar">
    <section class="calendar-panel">
      <div class="calendar-heading">
        <button
          class="calendar-arrow"
          aria-label="Предыдущий месяц"
          @click="changeMonth(-1)"
        >
          ‹
        </button>
        <h2>{{ monthNames[activeMonth] }} 2023</h2>
        <button
          class="calendar-arrow"
          aria-label="Следующий месяц"
          @click="changeMonth(1)"
        >
          ›
        </button>
      </div>
      <div class="calendar-grid calendar-weekdays">
        <span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span
        ><span>Пт</span><span>Сб</span><span>Вс</span>
      </div>
      <div class="calendar-grid">
        <button
          v-for="(day, index) in calendarDays"
          :key="`${activeMonth}-${index}`"
          class="calendar-day"
          :class="{
            'calendar-day-active': day === activeDay,
            'calendar-day-weekend': index % 7 > 4,
          }"
          :disabled="!day"
          @click="activeDay = day"
        >
          {{ day }}
        </button>
      </div>
    </section>

    <section class="side-section">
      <div class="side-title">
        <h2>Активные приглашения</h2>
        <span class="count-badge">{{ invitations.length }}</span>
      </div>
      <article
        v-for="invite in invitations"
        :key="invite.id"
        class="invite-card"
      >
        <div class="invite-topline">
          <span class="invite-indicator"></span
          ><strong>{{ invite.title }}</strong>
        </div>
        <p>
          {{ activeDay || 14 }} {{ monthNamesGenitive[activeMonth] }} ·
          {{ invite.time }}
        </p>
        <div class="invite-tags">
          <span>{{ invite.people }}</span
          ><span>{{ invite.place }}</span>
        </div>
        <div class="invite-actions">
          <button
            class="button button-primary"
            @click="$emit('notice', `Вы приняли приглашение «${invite.title}»`)"
          >
            Принять
          </button>
          <button
            class="button button-outline"
            @click="$emit('notice', `Приглашение «${invite.title}» отклонено`)"
          >
            Отклонить
          </button>
        </div>
      </article>
    </section>

    <button
      class="help-link"
      @click="
        $emit('notice', 'Команда поддержки ответит вам в ближайшее время.')
      "
    >
      <span class="help-icon">?</span> Нужна помощь?
    </button>
  </aside>
</template>
