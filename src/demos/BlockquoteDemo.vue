<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const quoteCode = `<blockquote>
  Design is not just what it looks like and feels like. Design is how it works.
</blockquote>`
</script>

<template>
  <DemoBlock
    title="Blockquote"
    description="A blockquote sits on an accent rule at the inline start edge and uses muted text. It carries no vertical margin, so the layout spaces it like any other block."
  >
    <DemoExample
      label="Quotation"
      note="Accent border and muted text from semantic tokens"
      :code="quoteCode"
      lang="html"
      fill
    >
      <blockquote>
        Design is not just what it looks like and feels like. Design is how it works.
      </blockquote>
    </DemoExample>
  </DemoBlock>
</template>
