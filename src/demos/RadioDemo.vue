<script setup lang="ts">
import { ref } from 'vue'
import { ItRadio } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const plan = ref('standard')
const fixed = ref('standard')

const groupCode = `<ItRadio v-model="plan" name="plan" value="standard" label="Standard" />
<ItRadio v-model="plan" name="plan" value="pro" label="Pro" />
<ItRadio
  v-model="plan"
  name="plan"
  value="enterprise"
  label="Enterprise (disabled)"
  disabled
/>`

const disabledCode = `<ItRadio v-model="fixed" name="region" value="eu" label="Europe" disabled />
<ItRadio v-model="fixed" name="region" value="us" label="United States" disabled />`
</script>

<template>
  <DemoBlock
    title="Radio group"
    description="Group radio buttons by giving them the same name and bind the selected value with v-model. Each option wraps its input in a label, which gives a larger click target."
  >
    <DemoExample
      label="Interactive group"
      note="Selecting an option updates the shared v-model"
      :code="groupCode"
      fill
    >
      <fieldset class="demo-fieldset">
        <legend class="it-label">Plan</legend>
        <ItRadio v-model="plan" name="demo-plan" value="standard" label="Standard" />
        <ItRadio v-model="plan" name="demo-plan" value="pro" label="Pro" />
        <ItRadio
          v-model="plan"
          name="demo-plan"
          value="enterprise"
          label="Enterprise (disabled)"
          disabled
        />
      </fieldset>
    </DemoExample>
    <DemoExample
      label="Disabled group"
      note="A fixed choice with every option locked"
      :code="disabledCode"
      fill
    >
      <fieldset class="demo-fieldset">
        <legend class="it-label">Region</legend>
        <ItRadio v-model="fixed" name="demo-region" value="eu" label="Europe" disabled />
        <ItRadio v-model="fixed" name="demo-region" value="us" label="United States" disabled />
      </fieldset>
    </DemoExample>
  </DemoBlock>
</template>

<style scoped>
.demo-fieldset {
  display: grid;
  gap: var(--it-space-2);
  margin: 0;
  padding: 0;
  border: 0;
}

.demo-fieldset legend {
  margin-block-end: var(--it-space-1);
  padding: 0;
}
</style>
