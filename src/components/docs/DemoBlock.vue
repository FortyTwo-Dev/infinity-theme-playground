<script setup lang="ts">
interface Props {
  title: string
  description?: string
}

defineProps<Props>()
</script>

<template>
  <section class="demo-block">
    <header class="demo-block-header">
      <h2 class="it-h4">{{ title }}</h2>
      <p v-if="description" class="demo-block-description">{{ description }}</p>
    </header>
    <div class="demo-examples">
      <slot />
    </div>
  </section>
</template>
