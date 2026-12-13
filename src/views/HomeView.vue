<script setup>
import { ref } from 'vue';
import ActionInfoModal from '@/components/ActionInfoModal.vue';
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import HeroSection from '@/components/HeroSection.vue';

const isModalOpen = ref(false);
const selectedAction = ref('register');

function handleOpenModal(actionType) {
  selectedAction.value = actionType;
  isModalOpen.value = true;
}
</script>

<template>
  <div id="top" class="d-flex flex-column min-vh-100">
    <AppHeader />
    <main class="flex-grow-1">
      <HeroSection @open-modal="handleOpenModal" />
    </main>
    <AppFooter />
    <ActionInfoModal v-model="isModalOpen" :action-type="selectedAction" />
  </div>
</template>
