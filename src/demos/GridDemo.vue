<script setup lang="ts">
import { LGrid } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const responsiveCode = `<LGrid cols="1 md:3" gap="md">
  <div>Cell 1</div>
  <div>Cell 2</div>
  <div>Cell 3</div>
</LGrid>`

const autoFitCode = `<LGrid cols="auto-fit" gap="sm">
  <div>Cell 1</div>
  <div>Cell 2</div>
  <div>Cell 3</div>
  <div>Cell 4</div>
</LGrid>`

const twelveCode = `<LGrid cols="12" gap="lg">
  <div style="grid-column: span 4">4 columns</div>
  <div style="grid-column: span 8">8 columns</div>
</LGrid>`
</script>

<template>
  <DemoBlock
    title="Responsive columns"
    description="cols accepts a fixed count, auto-fit, auto-fill or breakpoint pairs such as 1 md:3. Breakpoints map to 48rem for md and 64rem for lg, so the same markup adapts to the viewport."
  >
    <DemoExample
      label="One column, three on medium"
      note="cols=1 md:3, gap=md"
      :code="responsiveCode"
      fill
    >
      <LGrid cols="1 md:3" gap="md">
        <div v-for="cell in 6" :key="cell" class="demo-cell">Cell {{ cell }}</div>
      </LGrid>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Automatic columns and gaps"
    description="auto-fit fits as many columns as the width allows and stretches them to fill the row. gap uses the shared spacing scale: none, xs, sm, md, lg and xl."
  >
    <DemoExample
      label="Auto-fit columns"
      note="The row reflows without media queries"
      :code="autoFitCode"
      fill
    >
      <LGrid cols="auto-fit" gap="sm">
        <div v-for="cell in 4" :key="cell" class="demo-cell">auto-fit {{ cell }}</div>
      </LGrid>
    </DemoExample>
    <DemoExample
      label="Explicit twelve"
      note="cols=12, gap=lg for finer control"
      :code="twelveCode"
      fill
    >
      <LGrid cols="12" gap="lg">
        <div class="demo-cell" style="grid-column: span 4">4 columns</div>
        <div class="demo-cell" style="grid-column: span 8">8 columns</div>
      </LGrid>
    </DemoExample>
  </DemoBlock>
</template>
