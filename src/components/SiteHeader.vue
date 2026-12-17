<script setup>
import { ref } from "vue";
import { currentProfile, navigationTabs } from "../data/product.js";
import heroRoom from "../assets/reference/hero-room.png";
import "../styles/header.css";

defineProps({
  activeTab: {
    type: String,
    required: true,
  },
});

defineEmits(["navigate"]);

const isProfileOpen = ref(false);
</script>

<template>
  <header
    class="hero"
    aria-label="Сервис бронирования ресурсов"
    :style="{ backgroundImage: `url(${heroRoom})` }"
  >
    <div class="hero-shade"></div>
    <div class="brand-lockup" aria-label="СБР — Сервис бронирования ресурсов">
      <svg
        class="brand-mark"
        viewBox="0 0 84 84"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M47 13H13v58h58V44"
          stroke="currentColor"
          stroke-width="8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="m31 53 5 1 36-36-6-6-36 36 1 5Z"
          fill="currentColor"
          stroke="currentColor"
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="m61 12 7-7 12 12-7 7"
          fill="currentColor"
          stroke="currentColor"
          stroke-width="4"
          stroke-linejoin="round"
        />
      </svg>
      <span class="brand-name">СБР</span>
      <h1>Сервис бронирования<br />ресурсов</h1>
    </div>

    <div class="hero-actions">
      <button class="button button-light" @click="isProfileOpen = true">
        Вход
      </button>
      <button
        class="button button-light button-register"
        @click="isProfileOpen = true"
      >
        Регистрация
      </button>
    </div>

    <p class="hero-description">
      Работайте вместе, создавайте больше.<br class="desktop-break" />
      Находите пространство, оборудование и людей для своих идей.
    </p>

    <nav class="main-nav" aria-label="Основная навигация">
      <button
        class="nav-logo"
        aria-label="На главную"
        @click="$emit('navigate', 'Люди')"
      >
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 4H4v20h20V14M11 17l2 .5L25 5.5 22.5 3 10.5 15l.5 2Z"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <path d="m21 3 2-2 4 4-2 2" fill="currentColor" />
        </svg>
      </button>
      <div class="nav-links">
        <button
          v-for="tab in navigationTabs"
          :key="tab"
          class="nav-link"
          :class="{ 'nav-link-active': activeTab === tab }"
          @click="$emit('navigate', tab)"
        >
          {{ tab }}
        </button>
      </div>
      <button
        class="avatar-button"
        aria-label="Профиль"
        @click="$emit('navigate', 'Профиль')"
      >
        <img :src="currentProfile.avatar" alt="" />
      </button>
    </nav>

    <div v-if="isProfileOpen" class="profile-popover">
      <strong>Добро пожаловать!</strong>
      <span>Войдите, чтобы управлять бронированиями</span>
      <button class="button button-primary" @click="isProfileOpen = false">
        Войти в аккаунт
      </button>
    </div>
  </header>
</template>
