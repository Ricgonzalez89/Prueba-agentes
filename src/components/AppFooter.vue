<script setup>
import { BCol, BContainer, BRow } from 'bootstrap-vue-next';
import BankLogo from '@/components/BankLogo.vue';
import { contactInfo } from '@/data/bankContent';
</script>

<template>
  <footer id="contact" class="bu-footer text-light py-5 bu-anchor-section">
    <BContainer>
      <BRow class="g-4 pb-4 border-bottom border-white border-opacity-10">
        <BCol cols="12" md="4">
          <div class="mb-3">
            <BankLogo compact />
          </div>
          <p class="small text-light opacity-75 lh-lg mb-0">
            {{ contactInfo.brandDescription }}
          </p>
        </BCol>

        <BCol cols="12" md="4">
          <h3 class="h6 text-uppercase fw-bold mb-3" style="color: #e5c76b">
            Contacto
          </h3>
          <ul class="list-unstyled d-grid gap-2 small mb-0">
            <li class="d-flex align-items-center gap-2">
              <i class="bi bi-telephone-fill" style="color: #c9a227" aria-hidden="true"></i>
              <a :href="contactInfo.phoneHref" class="text-light text-decoration-none">
                {{ contactInfo.phone }}
              </a>
            </li>
            <li class="d-flex align-items-center gap-2">
              <i class="bi bi-envelope-fill" style="color: #c9a227" aria-hidden="true"></i>
              <a :href="contactInfo.emailHref" class="text-light text-decoration-none">
                {{ contactInfo.email }}
              </a>
            </li>
          </ul>
        </BCol>

        <BCol cols="12" md="4">
          <h3 class="h6 text-uppercase fw-bold mb-3" style="color: #e5c76b">
            Redes sociales
          </h3>
          <p class="small text-light opacity-75 mb-3">
            {{ contactInfo.socialNote }}
          </p>
          <div class="d-flex align-items-center gap-2">
            <a
              v-for="social in contactInfo.socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.ariaLabel"
              class="bu-social-link rounded-3 d-inline-flex align-items-center justify-content-center text-decoration-none"
            >
              <i :class="['bi', social.icon]" aria-hidden="true"></i>
            </a>
          </div>
        </BCol>
      </BRow>

      <div class="pt-4 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 small text-light opacity-50">
        <span>© 2026 Banco Universitario. Todos los derechos reservados.</span>
        <span>Sitio informativo estático — Datos de contacto referenciales</span>
      </div>
    </BContainer>
  </footer>
</template>
