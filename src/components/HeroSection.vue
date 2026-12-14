<script setup>
import { BButton, BContainer } from 'bootstrap-vue-next';
import AboutBlock from '@/components/AboutBlock.vue';
import ServicesBlock from '@/components/ServicesBlock.vue';
import { heroContent } from '@/data/bankContent';

defineEmits(['open-modal']);
</script>

<template>
  <section class="bu-hero-bg py-5">
    <BContainer class="py-md-4">
      <!-- Upper Hero: Value Proposition & Action Buttons -->
      <div class="mx-auto text-center pb-5 border-bottom border-primary border-opacity-10" style="max-width: 48rem">
        <span class="bu-badge-pill d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill small fw-semibold mb-4">
          <span class="bu-badge-dot rounded-circle d-inline-block"></span>
          {{ heroContent.badge }}
        </span>

        <h1 class="display-5 fw-bold mb-4">
          {{ heroContent.title }}
        </h1>

        <p class="lead text-body-secondary mb-4">
          {{ heroContent.subtitle }}
        </p>

        <div class="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 pt-2">
          <BButton
            size="lg"
            variant="primary"
            class="bu-btn-primary px-4 py-3 w-100 w-sm-auto d-inline-flex align-items-center justify-content-center gap-2"
            @click="$emit('open-modal', 'register')"
          >
            <i class="bi bi-person-plus-fill" aria-hidden="true"></i>
            <span>{{ heroContent.registerButton }}</span>
          </BButton>

          <BButton
            size="lg"
            variant="outline-primary"
            class="bu-btn-outline-primary px-4 py-3 w-100 w-sm-auto d-inline-flex align-items-center justify-content-center gap-2"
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
