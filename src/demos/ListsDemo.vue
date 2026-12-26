<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const unorderedCode = `<ul>
  <li>Tokens</li>
  <li>Components</li>
  <li>Layout</li>
</ul>`

const orderedCode = `<ol>
  <li>Install the packages</li>
  <li>Import the stylesheet</li>
  <li>Scope the page with it-theme</li>
</ol>`
</script>

<template>
  <DemoBlock
    title="Lists"
    description="Unordered and ordered lists reset their outer margin and keep a comfortable inline start padding for native markers."
  >
    <DemoExample
      label="Unordered list"
      note="Native disc markers with theme spacing"
      :code="unorderedCode"
      lang="html"
      fill
    >
      <ul>
        <li>Tokens</li>
        <li>Components</li>
        <li>Layout</li>
      </ul>
    </DemoExample>
    <DemoExample
      label="Ordered list"
      note="Native numbering for sequential steps"
      :code="orderedCode"
      lang="html"
      fill
    >
      <ol>
        <li>Install the packages</li>
        <li>Import the stylesheet</li>
        <li>Scope the page with it-theme</li>
      </ol>
    </DemoExample>
  </DemoBlock>
</template>
