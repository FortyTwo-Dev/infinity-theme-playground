<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const strongCode = `<p>Use <strong>strong</strong> for importance and <em>emphasis</em> for stress.</p>`

const smallCode = `<p>Updated <small>2 minutes ago</small>. <mark>Breaking change</mark> in version 2.</p>`
</script>

<template>
  <DemoBlock
    title="Inline text"
    description="Strong, emphasis, small and mark are styled directly on their native elements, so inline semantics carry their own visual weight inside paragraphs and links."
  >
    <DemoExample
      label="Strong and emphasis"
      note="Semibold and italic weight from the theme scale"
      :code="strongCode"
      lang="html"
      fill
    >
      <p>
        Use <strong>strong</strong> for importance and <em>emphasis</em> for stress.
      </p>
    </DemoExample>
    <DemoExample
      label="Small and highlight"
      note="Small uses the secondary size; mark pairs warning with its foreground"
      :code="smallCode"
      lang="html"
      fill
    >
      <p>
        Updated <small>2 minutes ago</small>. <mark>Breaking change</mark> in version 2.
      </p>
    </DemoExample>
  </DemoBlock>
</template>
