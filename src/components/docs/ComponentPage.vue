<script setup lang="ts">
import { computed } from 'vue'
import { familyLabel, type CatalogEntry } from '@/catalog'

const props = defineProps<{ entry: CatalogEntry }>()

const sourceLabel = computed(() => (props.entry.source === 'lib' ? 'Lib' : 'App'))
const location = computed(() => {
  if (props.entry.location) return props.entry.location
  return props.entry.source === 'lib'
    ? '@infinitylib/infinity-theme-vue'
    : 'src/components/it'
})
</script>

<template>
  <article class="docs-page">
    <header class="docs-page-header">
      <p class="docs-breadcrumb">
        <template v-if="entry.source === 'app'">Infinity Theme Layout / </template>
        {{ familyLabel(entry.family) }} / {{ entry.name }}
      </p>
      <div class="docs-title-row">
        <h1 class="it-h2">{{ entry.name }}</h1>
        <span
          class="it-badge it-badge-sm"
          :class="entry.source === 'lib' ? 'it-badge-primary' : 'it-badge-neutral it-badge-soft'"
        >
          {{ sourceLabel }}
        </span>
      </div>
      <p class="it-lead docs-summary">{{ entry.summary }}</p>
      <p class="docs-component-name">
        <span>Component</span>
        <code>{{ entry.tag }}</code>
        <span>in {{ location }}</span>
      </p>
    </header>

    <component :is="entry.demo" />
  </article>
</template>
