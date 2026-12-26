<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const tableCode = `<table>
  <thead>
    <tr>
      <th>Token</th>
      <th>Role</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>--it-bg</td>
      <td>Page background</td>
    </tr>
    <tr>
      <td>--it-surface</td>
      <td>Raised surfaces</td>
    </tr>
    <tr>
      <td>--it-border</td>
      <td>Borders and separators</td>
    </tr>
  </tbody>
</table>`
</script>

<template>
  <DemoBlock
    title="Table"
    description="Native tables collapse their borders and style header cells with the surface token. Cells use compact padding and align text to the start edge."
  >
    <DemoExample
      label="Token reference"
      note="Header row on the surface colour with bottom borders on every row"
      :code="tableCode"
      lang="html"
      fill
    >
      <table>
        <thead>
          <tr>
            <th>Token</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>--it-bg</td>
            <td>Page background</td>
          </tr>
          <tr>
            <td>--it-surface</td>
            <td>Raised surfaces</td>
          </tr>
          <tr>
            <td>--it-border</td>
            <td>Borders and separators</td>
          </tr>
        </tbody>
      </table>
    </DemoExample>
  </DemoBlock>
</template>
