<script setup>
import { BButton, BContainer } from 'bootstrap-vue-next';
import AboutBlock from '@/components/AboutBlock.vue';
import ServicesBlock from '@/components/ServicesBlock.vue';
import { heroContent } from '@/data/bankContent';

defineEmits(['open-modal']);
</script>

<template>
  <section class="bu-hero-bg text-white py-5">
    <BContainer class="py-md-4">
      <!-- Upper Hero: Value Proposition & Action Buttons -->
      <div class="mx-auto text-center pb-5 border-bottom border-white border-opacity-25" style="max-width: 48rem">
        <span class="bu-badge-pill d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill small fw-semibold mb-4">
          <span class="rounded-circle d-inline-block" style="width: 8px; height: 8px; background-color: #c9a227"></span>
          {{ heroContent.badge }}
        </span>

        <h1 class="display-5 fw-bold text-white mb-4">
          {{ heroContent.title }}
        </h1>

        <p class="lead text-light opacity-75 mb-4">
          {{ heroContent.subtitle }}
        </p>

        <div class="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 pt-2">
          <BButton
            size="lg"
            class="bu-btn-gold px-4 py-3 w-100 w-sm-auto d-inline-flex align-items-center justify-content-center gap-2"
            @click="$emit('open-modal', 'register')"
          >
            <i class="bi bi-person-plus-fill" aria-hidden="true"></i>
            <span>{{ heroContent.registerButton }}</span>
          </BButton>

          <BButton
            size="lg"
            variant="outline-light"
            class="bu-btn-outline-light px-4 py-3 w-100 w-sm-auto d-inline-flex align-items-center justify-content-center gap-2"
            @click="$emit('open-modal', 'online-banking')"
          >
            <i class="bi bi-shield-lock" aria-hidden="true"></i>
            <span>{{ heroContent.onlineBankingButton }}</span>
          </BButton>
        </div>
      </div>

      <!-- Lower Hero: About Us (Mission, Vision, Objectives) & Services -->
      <AboutBlock />
      <ServicesBlock />
    </BContainer>
  </section>
</template>
