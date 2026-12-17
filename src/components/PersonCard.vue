<script setup>
defineProps({
  person: {
    type: Object,
    required: true,
  },
});

defineEmits(["invite", "details"]);
</script>

<template>
  <article class="person-card">
    <img class="person-photo" :src="person.image" :alt="person.name" />
    <div class="person-info">
      <h2>{{ person.name }}</h2>
      <p class="person-role">{{ person.role }}</p>
      <p class="person-interests">{{ person.interests }}</p>
      <div class="person-actions">
        <button
          class="button button-primary"
          @click="$emit('invite', person.name)"
        >
          Пригласить
        </button>
        <button
          class="button button-outline"
          @click="$emit('details', `${person.name} · ${person.role}`)"
        >
          Подробнее
        </button>
      </div>
    </div>
    <span class="photo-tag">{{ person.badge }}</span>
  </article>
</template>
