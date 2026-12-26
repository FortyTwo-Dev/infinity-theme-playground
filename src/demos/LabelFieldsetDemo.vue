<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const labelCode = `<label>Email address</label>`

const fieldsetCode = `<fieldset>
  <legend>Notifications</legend>
  <p>Choose which updates arrive by email.</p>
</fieldset>`

const plainCode = `<fieldset class="it-fieldset-plain">
  <legend>Delivery</legend>
  <p>Orders leave the warehouse within two business days.</p>
</fieldset>`
</script>

<template>
  <DemoBlock
    title="Label and fieldset"
    description="Labels use medium weight. A fieldset draws a border and padding around its legend, and it-fieldset-plain removes that frame when a group needs structure without a box."
  >
    <DemoExample
      label="Label"
      note="Medium weight text for a form control"
      :code="labelCode"
      lang="html"
      fill
    >
      <label>Email address</label>
    </DemoExample>
    <DemoExample
      label="Bordered fieldset"
      note="Border, radius and padding from theme tokens"
      :code="fieldsetCode"
      lang="html"
      fill
    >
      <fieldset>
        <legend>Notifications</legend>
        <p>Choose which updates arrive by email.</p>
      </fieldset>
    </DemoExample>
    <DemoExample
      label="Plain fieldset"
      note="it-fieldset-plain removes the border, padding and legend inset"
      :code="plainCode"
      lang="html"
      fill
    >
      <fieldset class="it-fieldset-plain">
        <legend>Delivery</legend>
        <p>Orders leave the warehouse within two business days.</p>
      </fieldset>
    </DemoExample>
  </DemoBlock>
</template>
