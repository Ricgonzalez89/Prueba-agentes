<script setup>
import { ref } from 'vue';
import {
  BCollapse,
  BNavbar,
  BNavbarBrand,
  BNavbarNav,
  BNavbarToggle,
  BNavItem,
} from 'bootstrap-vue-next';
import BankLogo from '@/components/BankLogo.vue';
import { navigationLinks } from '@/data/bankContent';

const isNavOpen = ref(false);

function closeNav() {
  isNavOpen.value = false;
}
</script>

<template>
  <BNavbar
    data-bs-theme="dark"
    toggleable="md"
    sticky="top"
    class="bu-header navbar-dark py-2"
  >
    <div class="container">
      <BNavbarBrand to="/#top" class="py-0">
        <BankLogo />
      </BNavbarBrand>

      <BNavbarToggle
        target="main-navbar-collapse"
        aria-label="Abrir menú de navegación"
      />

      <BCollapse id="main-navbar-collapse" v-model="isNavOpen" is-nav>
        <BNavbarNav class="ms-auto align-items-md-center gap-md-3 pt-3 pt-md-0">
          <BNavItem
            v-for="link in navigationLinks"
            :key="link.hash"
            :to="{ path: '/', hash: link.hash }"
            :link-class="
              link.isCta
                ? 'bu-nav-cta px-3 py-2 text-center fw-semibold'
                : 'bu-nav-link fw-medium'
            "
            @click="closeNav"
          >
            {{ link.label }}
          </BNavItem>
        </BNavbarNav>
      </BCollapse>
    </div>
  </BNavbar>
</template>
