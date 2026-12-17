<script setup>
import { computed, ref } from "vue";
import PersonCard from "../components/PersonCard.vue";
import { people } from "../data/product.js";
import "../styles/people.css";

defineEmits(["create", "invite", "details"]);

const searchQuery = ref("");
const selectedFilter = ref("По интересам");

const visiblePeople = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase("ru");
  const matches = people.filter((person) =>
    `${person.name} ${person.role} ${person.interests}`
      .toLocaleLowerCase("ru")
      .includes(query),
  );
  if (selectedFilter.value === "По имени") {
    return matches.sort((first, second) =>
      first.name.localeCompare(second.name, "ru"),
    );
  }
  if (selectedFilter.value === "По активности") {
    return matches.sort((first, second) => second.activity - first.activity);
  }
  return matches;
});
</script>

<template>
  <section class="people-page" aria-label="Коллеги">
    <div class="toolbar">
      <label class="search-box">
        <span class="sr-only">Поиск людей</span>
        <input v-model="searchQuery" type="search" placeholder="Поиск людей" />
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle
            cx="8.5"
            cy="8.5"
            r="5.5"
            stroke="currentColor"
            stroke-width="1.7"
          />
          <path
            d="m13 13 4 4"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          />
        </svg>
      </label>
      <select
        v-model="selectedFilter"
        class="filter-select"
        aria-label="Сортировка"
      >
        <option>По интересам</option>
        <option>По имени</option>
        <option>По активности</option>
      </select>
      <button
        class="button button-small button-create"
        @click="$emit('create')"
      >
        <span class="plus">+</span> Создать
      </button>
    </div>

    <div class="people-grid">
      <PersonCard
        v-for="person in visiblePeople"
        :key="person.id"
        :person="person"
        @invite="$emit('invite', $event)"
        @details="$emit('details', $event)"
      />
      <p v-if="visiblePeople.length === 0" class="empty-state">
        По вашему запросу никого не найдено.
      </p>
    </div>
  </section>
</template>
