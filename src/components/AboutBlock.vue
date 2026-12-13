<script setup>
import { BCard, BCol, BRow } from 'bootstrap-vue-next';
import { aboutPillars } from '@/data/bankContent';
</script>

<template>
  <div id="about-us" class="pt-5 bu-anchor-section">
    <div class="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-2 mb-4">
      <div>
        <span class="text-uppercase fw-bold small" style="letter-spacing: 0.12em; color: #e5c76b">
          Sobre nosotros
        </span>
        <h2 class="h2 fw-bold text-white mt-1 mb-0">Identidad y propósito institucional</h2>
      </div>
      <div class="bu-gold-divider"></div>
    </div>

    <BRow class="g-4">
      <BCol v-for="pillar in aboutPillars" :key="pillar.id" cols="12" md="4">
        <BCard class="bu-about-card h-100 shadow-lg" body-class="p-4">
          <div class="bu-about-icon rounded-3 d-inline-flex align-items-center justify-content-center mb-3">
            <i :class="['bi', pillar.icon, 'fs-5']" aria-hidden="true"></i>
          </div>
          <h3 class="h5 fw-bold text-primary mb-2">{{ pillar.title }}</h3>
          <p v-if="pillar.description" class="text-secondary-emphasis small lh-lg mb-0">
            {{ pillar.description }}
          </p>
          <ul v-else class="list-unstyled small text-secondary-emphasis lh-lg mb-0 d-grid gap-2">
            <li v-for="item in pillar.items" :key="item" class="d-flex align-items-start gap-2">
              <span class="fw-bold" style="color: #c9a227">•</span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </BCard>
      </BCol>
    </BRow>
  </div>
</template>
