<script setup>
import { computed } from 'vue';
import { BButton, BModal } from 'bootstrap-vue-next';
import { modalMessages } from '@/data/bankContent';

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  actionType: {
    type: String,
    default: 'register',
  },
});

const emit = defineEmits(['update:modelValue']);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const currentContent = computed(() => {
  return modalMessages[props.actionType] ?? modalMessages.register;
});
</script>

<template>
  <BModal
    v-model="isOpen"
    :title="currentContent.title"
    centered
    header-bg-variant="primary"
    header-text-variant="white"
    header-close-class="btn-close-white"
    no-footer
  >
    <p class="text-secondary-emphasis small lh-lg mb-3">
      {{ currentContent.body }}
    </p>
    <div class="bu-modal-highlight p-3 rounded-3 border small fw-medium text-primary mb-4">
      {{ currentContent.highlight }}
    </div>
    <div class="d-flex justify-content-end">
      <BButton variant="primary" @click="isOpen = false">
        Entendido
      </BButton>
    </div>
  </BModal>
</template>
