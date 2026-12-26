<script setup lang="ts">
import { computed, ref } from 'vue'
import { ItChoice, ItChoiceGroup } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const plan = ref('pro')
const clearablePlan = ref<string | undefined>('pro')
const clearableNote = computed(() => `Selected: ${clearablePlan.value ?? 'none'}`)
const billing = ref('yearly')
const size = ref('m')
const grid = ref('2x2')
const locked = ref('standard')

const groupCode = `<ItChoiceGroup v-model="plan" name="plan" label="Plan">
  <ItChoice value="standard" label="Standard" />
  <ItChoice value="pro" label="Pro" />
  <ItChoice value="enterprise" label="Enterprise" />
</ItChoiceGroup>`

const defaultCode = `<ItChoiceGroup name="plan" label="Plan">
  <ItChoice value="standard" label="Standard" />
  <ItChoice value="pro" label="Pro" />
  <ItChoice value="enterprise" label="Enterprise" />
</ItChoiceGroup>`

const clearableCode = `<ItChoiceGroup
  v-model="clearablePlan"
  name="plan"
  label="Clearable plan"
  clearable
>
  <ItChoice value="standard" label="Standard" />
  <ItChoice value="pro" label="Pro" />
  <ItChoice value="enterprise" label="Enterprise" />
</ItChoiceGroup>`

const columnsCode = `<ItChoiceGroup v-model="billing" name="billing" label="Billing period" :columns="2">
  <ItChoice value="monthly" label="Monthly" />
  <ItChoice value="quarterly" label="Quarterly" />
  <ItChoice value="yearly" label="Yearly" />
  <ItChoice value="lifetime" label="Lifetime (disabled)" disabled />
</ItChoiceGroup>`

const sizeCode = `<ItChoiceGroup v-model="size" name="size" label="Size" :columns="4">
  <ItChoice value="xs" label="XS" />
  <ItChoice value="s" label="S" />
  <ItChoice value="m" label="M" />
  <ItChoice value="l" label="L" />
  <ItChoice value="xl" label="XL" />
</ItChoiceGroup>`

const gridCode = `<ItChoiceGroup
  v-model="grid"
  name="grid"
  label="Grid size"
  :columns="3"
  :rows="2"
>
  <ItChoice value="1x1" label="1 x 1" />
  <ItChoice value="1x2" label="1 x 2" />
  <ItChoice value="2x1" label="2 x 1" />
  <ItChoice value="2x2" label="2 x 2" />
  <ItChoice value="3x1" label="3 x 1" />
  <ItChoice value="3x2" label="3 x 2" />
</ItChoiceGroup>`

const disabledCode = `<ItChoiceGroup v-model="locked" name="locked" label="Locked plan" disabled>
  <ItChoice value="standard" label="Standard" />
  <ItChoice value="pro" label="Pro" />
</ItChoiceGroup>`
</script>

<template>
  <DemoBlock
    title="Choice group"
    description="ItChoiceGroup renders a radiogroup and shares its name and string v-model with the ItChoice children. Each ItChoice wraps a hidden native radio in a choice label, so keyboard and form behaviour stay native. By default one enabled choice is selected and the selection cannot be cleared; clearable allows clicking the selected choice again to deselect it."
  >
    <DemoExample
      label="Single column"
      :note="`Selected: ${plan}`"
      :code="groupCode"
      fill
    >
      <ItChoiceGroup v-model="plan" name="demo-choice-plan" label="Plan">
        <ItChoice value="standard" label="Standard" />
        <ItChoice value="pro" label="Pro" />
        <ItChoice value="enterprise" label="Enterprise" />
      </ItChoiceGroup>
    </DemoExample>
    <DemoExample
      label="Default selection"
      note="Without a v-model value, the first enabled choice is selected"
      :code="defaultCode"
      fill
    >
      <ItChoiceGroup name="demo-choice-default" label="Default plan">
        <ItChoice value="standard" label="Standard" />
        <ItChoice value="pro" label="Pro" />
        <ItChoice value="enterprise" label="Enterprise" />
      </ItChoiceGroup>
    </DemoExample>
    <DemoExample
      label="Clearable"
      :note="clearableNote"
      :code="clearableCode"
      fill
    >
      <ItChoiceGroup
        v-model="clearablePlan"
        name="demo-choice-clearable"
        label="Clearable plan"
        clearable
      >
        <ItChoice value="standard" label="Standard" />
        <ItChoice value="pro" label="Pro" />
        <ItChoice value="enterprise" label="Enterprise" />
      </ItChoiceGroup>
    </DemoExample>
    <DemoExample
      label="Two columns"
      note="columns 2 uses the two-column choice grid and one option is disabled"
      :code="columnsCode"
      fill
    >
      <ItChoiceGroup
        v-model="billing"
        name="demo-choice-billing"
        label="Billing period"
        :columns="2"
      >
        <ItChoice value="monthly" label="Monthly" />
        <ItChoice value="quarterly" label="Quarterly" />
        <ItChoice value="yearly" label="Yearly" />
        <ItChoice value="lifetime" label="Lifetime (disabled)" disabled />
      </ItChoiceGroup>
    </DemoExample>
    <DemoExample
      label="Four columns"
      note="columns 4 fits short labels in a compact row grid"
      :code="sizeCode"
      fill
    >
      <ItChoiceGroup v-model="size" name="demo-choice-size" label="Size" :columns="4">
        <ItChoice value="xs" label="XS" />
        <ItChoice value="s" label="S" />
        <ItChoice value="m" label="M" />
        <ItChoice value="l" label="L" />
        <ItChoice value="xl" label="XL" />
      </ItChoiceGroup>
    </DemoExample>
    <DemoExample
      label="Three columns and two rows"
      note="columns 3 with rows 2 forms a 3 by 2 grid"
      :code="gridCode"
      fill
    >
      <ItChoiceGroup
        v-model="grid"
        name="demo-choice-grid"
        label="Grid size"
        :columns="3"
        :rows="2"
      >
        <ItChoice value="1x1" label="1 x 1" />
        <ItChoice value="1x2" label="1 x 2" />
        <ItChoice value="2x1" label="2 x 1" />
        <ItChoice value="2x2" label="2 x 2" />
        <ItChoice value="3x1" label="3 x 1" />
        <ItChoice value="3x2" label="3 x 2" />
      </ItChoiceGroup>
    </DemoExample>
    <DemoExample
      label="Disabled group"
      note="The group disabled flag locks every choice"
      :code="disabledCode"
      fill
    >
      <ItChoiceGroup
        v-model="locked"
        name="demo-choice-locked"
        label="Locked plan"
        disabled
      >
        <ItChoice value="standard" label="Standard" />
        <ItChoice value="pro" label="Pro" />
      </ItChoiceGroup>
    </DemoExample>
  </DemoBlock>
</template>
