<script setup>
import { computed, ref } from "vue";
import ResourceCard from "../components/ResourceCard.vue";
import { products } from "../data/product.js";
import "../styles/resources.css";

const props = defineProps({
  category: {
    type: String,
    required: true,
  },
});

defineEmits(["book", "notice"]);

const searchQuery = ref("");
const selectedFilter = ref("По свободному времени");

const visibleProducts = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase("ru");
  const matches = products.filter(
    (product) =>
      product.type === props.category &&
      `${product.name} ${product.capacity ?? ""}`
        .toLocaleLowerCase("ru")
        .includes(query),
  );
  if (selectedFilter.value === "По названию") {
    return matches.sort((first, second) =>
      first.name.localeCompare(second.name, "ru"),
    );
  }
  return matches;
});
</script>

<template>
  <section class="resources-page" aria-label="Ресурсы">
    <div class="toolbar">
      <label class="search-box">
        <span class="sr-only">Поиск ресурсов</span>
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Поиск ресурсов"
        />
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
        aria-label="Фильтр ресурсов"
      >
        <option>По свободному времени</option>
        <option>По названию</option>
      </select>
      <button
        class="button button-small button-create"
        @click="$emit('book')"
      >
        <span class="plus">+</span> Создать
      </button>
    </div>

    <div class="resource-grid">
      <ResourceCard
        v-for="product in visibleProducts"
        :key="product.id"
        :product="product"
        @book="$emit('book', $event)"
        @notice="$emit('notice', $event)"
      />
      <p v-if="visibleProducts.length === 0" class="empty-state">
        По вашему запросу ничего не найдено.
      </p>
    </div>
  </section>
</template>
