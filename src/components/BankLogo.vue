<script setup>
defineProps({
  compact: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <div class="d-inline-flex align-items-center gap-2">
    <svg
      :width="compact ? 28 : 36"
      :height="compact ? 28 : 36"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="8"
        fill="#0B1F3A"
        stroke="#C9A227"
        stroke-width="2"
      />
      <path d="M20 8L31 13.5V15.5H9V13.5L20 8Z" fill="#C9A227" />
      <rect x="11.5" y="17.5" width="3" height="10.5" rx="1" fill="#FFFFFF" />
      <rect x="18.5" y="17.5" width="3" height="10.5" rx="1" fill="#FFFFFF" />
      <rect x="25.5" y="17.5" width="3" height="10.5" rx="1" fill="#FFFFFF" />
      <rect x="9" y="29.5" width="22" height="2.5" rx="1" fill="#C9A227" />
    </svg>
    <div class="lh-sm">
      <span class="d-block fw-bold text-white" :class="compact ? 'fs-6' : 'fs-5'">
        Banco Universitario
      </span>
      <span
        v-if="!compact"
        class="d-block text-uppercase"
        style="font-size: 0.68rem; letter-spacing: 0.14em; color: #e5c76b"
      >
        Solidez y Futuro
      </span>
    </div>
  </div>
</template>
