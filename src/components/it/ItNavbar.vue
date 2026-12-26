<script setup lang="ts">
interface Props {
  /** Keeps the bar at the top of the viewport while the page scrolls. */
  sticky?: boolean
  /** Accessible name of the navigation landmark when the default slot is used. */
  label?: string
}

withDefaults(defineProps<Props>(), { sticky: false, label: 'Main navigation' })
</script>

<template>
  <header class="it-navbar" :class="{ 'it-navbar-sticky': sticky }">
    <div class="it-navbar-inner">
      <div v-if="$slots.start" class="it-navbar-start">
        <slot name="start" />
      </div>
      <nav v-if="$slots.default" class="it-navbar-nav" :aria-label="label">
        <slot />
      </nav>
      <div v-if="$slots.end" class="it-navbar-end">
        <slot name="end" />
      </div>
    </div>
  </header>
</template>
