<script setup lang="ts">
import { LContainer } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const smallCode = `<LContainer size="sm" padding="md">...</LContainer>`
const largeCode = `<LContainer size="lg" padding="md">...</LContainer>`
const fluidCode = `<LContainer fluid padding="md">...</LContainer>`
</script>

<template>
  <DemoBlock
    title="Centered container"
    description="LContainer centers content and caps its width with size. Use fluid to remove the cap for full-width layouts, and padding to add a gutter inside the container. The dashed outline shows the box the container occupies."
  >
    <DemoExample
      label="Small"
      note="size=sm caps the width at 24rem"
      :code="smallCode"
      fill
    >
      <LContainer size="sm" padding="md" class="demo-container-box">
        Content
      </LContainer>
    </DemoExample>
    <DemoExample
      label="Large"
      note="size=lg caps the width at 32rem"
      :code="largeCode"
      fill
    >
      <LContainer size="lg" padding="md" class="demo-container-box">
        Content
      </LContainer>
    </DemoExample>
    <DemoExample
      label="Fluid"
      note="fluid removes the cap and fills the parent"
      :code="fluidCode"
      fill
    >
      <LContainer fluid padding="md" class="demo-container-box">
        Content
      </LContainer>
    </DemoExample>
  </DemoBlock>
</template>

<style scoped>
.demo-container-box {
  border: var(--it-border-width) dashed var(--it-border);
  border-radius: var(--it-radius);
  background-color: var(--it-surface);
  font-size: var(--it-font-size-2);
  text-align: center;
}
</style>
