<script setup lang="ts">
import CodeBlock from './CodeBlock.vue'
import type { CustomizationTopic } from '@/customization'

defineProps<{ topic: CustomizationTopic }>()
</script>

<template>
  <article class="docs-page">
    <header class="docs-page-header">
      <p class="docs-breadcrumb">Customization / {{ topic.label }}</p>
      <h1 class="it-h2">{{ topic.title }}</h1>
      <p class="it-lead docs-summary">{{ topic.summary }}</p>
    </header>

    <section v-for="section in topic.sections" :key="section.title" class="docs-section">
      <h2 class="it-h4">{{ section.title }}</h2>
      <p
        v-for="(paragraph, index) in section.paragraphs"
        :key="index"
        class="docs-prose-text"
      >
        {{ paragraph }}
      </p>
      <div v-if="section.code" class="docs-code">
        <CodeBlock :code="section.code" :lang="section.lang" />
      </div>
    </section>
  </article>
</template>
