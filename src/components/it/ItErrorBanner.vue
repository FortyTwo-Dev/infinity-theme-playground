<script setup lang="ts">
import { ItButton } from '@infinitylib/infinity-theme-vue'

interface Props {
  message: string
  retryLabel?: string
}

withDefaults(defineProps<Props>(), { retryLabel: 'Retry' })

const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="it-error-banner" role="alert">
    <p class="it-error-banner-message">{{ message }}</p>
    <ItButton variant="secondary" size="sm" @click="emit('retry')">
      {{ retryLabel }}
    </ItButton>
  </div>
</template>
