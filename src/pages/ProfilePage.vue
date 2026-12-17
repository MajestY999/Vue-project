<script setup>
import { currentProfile } from "../data/product.js";
import "../styles/profile.css";

defineEmits(["create", "notice"]);
</script>

<template>
  <section class="profile-page" aria-label="Профиль пользователя">
    <div class="profile-card">
      <img :src="currentProfile.avatar" :alt="currentProfile.name" />
      <div>
        <p class="profile-kicker">Личный кабинет</p>
        <h2>{{ currentProfile.name }}</h2>
        <p>{{ currentProfile.role }}</p>
        <button
          class="button button-primary"
          @click="$emit('notice', 'Данные профиля обновлены.')"
        >
          Редактировать профиль
        </button>
      </div>
    </div>
    <div class="profile-summary">
      <article><strong>2</strong><span>Активных бронирования</span></article>
      <article><strong>4</strong><span>Созданных мероприятия</span></article>
    </div>
    <button class="button button-primary profile-create" @click="$emit('create')">
      Создать мероприятие
    </button>
  </section>
</template>
