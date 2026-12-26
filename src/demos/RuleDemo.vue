<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const ruleCode = `<hr />`
</script>

<template>
  <DemoBlock
    title="Rule"
    description="A horizontal rule uses the border token and carries no vertical margin, so the surrounding layout decides the space around it."
  >
    <DemoExample
      label="Separator"
      note="Full width border token with no default margin"
      :code="ruleCode"
      lang="html"
      fill
    >
      <hr />
    </DemoExample>
  </DemoBlock>
</template>
