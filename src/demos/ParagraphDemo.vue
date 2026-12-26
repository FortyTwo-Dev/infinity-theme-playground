<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const paragraphCode = `<p>Infinity Theme styles bare HTML elements with tokens, so a paragraph inherits the active theme without a class.</p>`

const leadCode = `<p class="it-lead">A lead paragraph introduces the page with larger muted text.</p>`

const stackCode = `<p>First paragraph of a section.</p>
<p>Second paragraph of the same section.</p>`
</script>

<template>
  <DemoBlock
    title="Paragraph"
    description="Paragraphs use relaxed line height. Both p and the it-p class share the style. They carry no vertical margin, so the surrounding layout spaces blocks with gap or padding."
  >
    <DemoExample
      label="Default paragraph"
      note="Bare p styled by the theme"
      :code="paragraphCode"
      lang="html"
      fill
    >
      <p>
        Infinity Theme styles bare HTML elements with tokens, so a paragraph inherits the active
        theme without a class.
      </p>
    </DemoExample>
    <DemoExample
      label="Lead paragraph"
      note="it-lead adds larger muted text for introductions"
      :code="leadCode"
      lang="html"
      fill
    >
      <p class="it-lead">A lead paragraph introduces the page with larger muted text.</p>
    </DemoExample>
    <DemoExample
      label="Two paragraphs"
      note="The surrounding layout owns the space between blocks"
      :code="stackCode"
      lang="html"
      fill
    >
      <p>First paragraph of a section.</p>
      <p>Second paragraph of the same section.</p>
    </DemoExample>
  </DemoBlock>
</template>
