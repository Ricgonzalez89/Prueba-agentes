<script setup>
import { BCard, BCol, BRow } from 'bootstrap-vue-next';
import { bankServices } from '@/data/bankContent';
</script>

<template>
  <div id="services" class="pt-5 bu-anchor-section">
    <div class="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-2 mb-4">
      <div>
        <span class="text-uppercase fw-bold small" style="letter-spacing: 0.12em; color: #e5c76b">
          Servicios
        </span>
        <h2 class="h2 fw-bold text-white mt-1 mb-0">Soluciones diseñadas para tu vida académica</h2>
      </div>
      <div class="bu-gold-divider"></div>
    </div>

    <BRow class="g-4">
      <BCol v-for="service in bankServices" :key="service.code" cols="12" sm="6" lg="4">
        <BCard class="bu-service-card h-100 text-white" body-class="p-4">
          <div class="d-flex align-items-center gap-2 fw-bold small mb-2" style="color: #e5c76b">
            <span class="bu-service-index rounded-2 d-inline-flex align-items-center justify-content-center">
              {{ service.code }}
            </span>
            <i :class="['bi', service.icon]" aria-hidden="true"></i>
            <span>{{ service.title }}</span>
          </div>
          <p class="small text-light opacity-75 lh-lg mb-0">
            {{ service.description }}
          </p>
        </BCard>
      </BCol>
    </BRow>
  </div>
</template>
