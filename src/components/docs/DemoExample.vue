<script setup lang="ts">
import CodeBlock from './CodeBlock.vue'

interface Props {
  label: string
  note?: string
  code?: string
  lang?: string
  /** Stretch the preview content to the full width (forms, cards, blocks). */
  fill?: boolean
}

withDefaults(defineProps<Props>(), { lang: 'vue', fill: false })
</script>

<template>
  <article class="demo-example" :class="{ 'demo-example-fill': fill }">
    <header class="demo-example-header">
      <h3 class="demo-example-label">{{ label }}</h3>
      <p v-if="note" class="demo-example-note">{{ note }}</p>
    </header>
    <div class="demo-example-preview">
      <slot />
    </div>
    <CodeBlock v-if="code" class="demo-example-code" :code="code" :lang="lang" />
  </article>
</template>
