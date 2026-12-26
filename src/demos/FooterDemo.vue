<script setup lang="ts">
import { ItFooter } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const fullCode = `<ItFooter label="Footer links">
  <template #credit>© 2026 Acme</template>
  <a href="#" class="it-link-accent it-small">GitHub</a>
  <a href="#" class="it-link-accent it-small">Privacy</a>
</ItFooter>`

const linksOnlyCode = `<ItFooter label="Compact footer links">
  <a href="#" class="it-link-accent it-small">Status</a>
  <a href="#" class="it-link-accent it-small">Contact</a>
</ItFooter>`
</script>

<template>
  <DemoBlock
    title="Footer"
    description="ItFooter places a credit line and navigation links in a row that wraps on small screens. Both the credit and the default links slot are optional, so the footer works with either one alone."
  >
    <DemoExample
      label="Credit and links"
      note="The links wrap under the credit on narrow screens"
      :code="fullCode"
      fill
    >
      <ItFooter label="Demo footer links">
        <template #credit>© 2026 Acme</template>
        <a class="it-link-accent it-small" href="#" @click.prevent>GitHub</a>
        <a class="it-link-accent it-small" href="#" @click.prevent>Privacy</a>
      </ItFooter>
    </DemoExample>
    <DemoExample
      label="Links only"
      note="Omit the credit slot for a compact footer"
      :code="linksOnlyCode"
      fill
    >
      <ItFooter label="Compact footer links">
        <a class="it-link-accent it-small" href="#" @click.prevent>Status</a>
        <a class="it-link-accent it-small" href="#" @click.prevent>Contact</a>
      </ItFooter>
    </DemoExample>
  </DemoBlock>
</template>
