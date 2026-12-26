<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const scaleCode = `<h1>Infinity Theme</h1>
<h2>Components</h2>
<h3>Form controls</h3>
<h4>Field options</h4>
<h5>Helper text</h5>
<h6>Metadata</h6>`

const classCode = `<h2 class="it-h4">Section title</h2>`
</script>

<template>
  <DemoBlock
    title="Heading scale"
    description="Headings from h1 to h6 use the theme type scale, semibold weight and tight line height. They carry no vertical margin, so the surrounding layout owns the spacing."
  >
    <DemoExample
      label="Native headings"
      note="Six levels from display title to metadata label"
      :code="scaleCode"
      lang="html"
      fill
    >
      <h1>Infinity Theme</h1>
      <h2>Components</h2>
      <h3>Form controls</h3>
      <h4>Field options</h4>
      <h5>Helper text</h5>
      <h6>Metadata</h6>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Class helpers"
    description="The it-h1 to it-h6 classes apply the same scale to any element, or change the visual size of a heading while keeping its outline level."
  >
    <DemoExample
      label="Visual size override"
      note="An h2 that renders at the h4 scale"
      :code="classCode"
      lang="html"
      fill
    >
      <h2 class="it-h4">Section title</h2>
    </DemoExample>
  </DemoBlock>
</template>
