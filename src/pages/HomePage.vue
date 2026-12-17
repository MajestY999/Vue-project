<script setup>
import { ref } from "vue";
import BookingDialog from "../components/BookingDialog.vue";
import CalendarSidebar from "../components/CalendarSidebar.vue";
import PeoplePage from "./PeoplePage.vue";
import ProfilePage from "./ProfilePage.vue";
import ResourcesPage from "./ResourcesPage.vue";
import SiteHeader from "../components/SiteHeader.vue";
import ToastMessage from "../components/ToastMessage.vue";

const activeTab = ref("Люди");
const bookingMode = ref("booking");
const isBookingOpen = ref(false);
const notice = ref("");

function openBooking(mode = "booking") {
  bookingMode.value = mode;
  isBookingOpen.value = true;
}

function submitBooking(eventName) {
  isBookingOpen.value = false;
  notice.value = `Заявка «${eventName}» отправлена на согласование.`;
}
</script>

<template>
  <main class="app-shell">
    <SiteHeader :active-tab="activeTab" @navigate="activeTab = $event" />

    <section class="workspace" aria-label="Ресурсы и бронирования">
      <div class="main-column">
        <PeoplePage
          v-if="activeTab === 'Люди'"
          @create="openBooking('event')"
          @invite="notice = `Приглашение отправлено: ${$event}`"
          @details="notice = $event"
        />
        <ResourcesPage
          v-else-if="activeTab === 'Аппаратура' || activeTab === 'Пространство'"
          :category="activeTab"
          @book="openBooking('booking')"
          @notice="notice = $event"
        />
        <ProfilePage
          v-else
          @create="openBooking('event')"
          @notice="notice = $event"
        />

        <div class="bottom-note">
          <span class="online-dot"></span>
          Пространство для новых идей
          <span class="bottom-note-right"
            >СБР <span aria-hidden="true">·</span> 2026</span
          >
        </div>
      </div>

      <CalendarSidebar class="sidebar" @notice="notice = $event" />
    </section>

    <BookingDialog
      v-if="isBookingOpen"
      :mode="bookingMode"
      @close="isBookingOpen = false"
      @submit="submitBooking"
    />
    <ToastMessage :message="notice" @close="notice = ''" />
  </main>
</template>
