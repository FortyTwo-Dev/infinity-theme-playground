<script setup lang="ts">
interface Props {
  /** Accessible name of the footer navigation landmark. */
  label?: string
}

withDefaults(defineProps<Props>(), { label: 'Footer navigation' })
</script>

<template>
  <footer class="it-footer">
    <div class="it-footer-inner">
      <div v-if="$slots.credit" class="it-footer-credit">
        <slot name="credit" />
      </div>
      <nav v-if="$slots.default" class="it-footer-nav" :aria-label="label">
        <slot />
      </nav>
    </div>
  </footer>
</template>
