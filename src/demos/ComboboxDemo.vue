<script setup lang="ts">
import { computed, ref } from 'vue'
import { ItCombobox, ItField } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const fruits = [
  'Apple',
  'Apricot',
  'Banana',
  'Blueberry',
  'Cherry',
  'Grape',
  'Lemon',
  'Mango',
  'Orange',
  'Peach',
  'Pear',
  'Pineapple',
  'Strawberry',
]

const fruit = ref('')
const emptyFruit = ref('')
const invalidFruit = ref('Apricot')
const primaryFruit = ref('Mango')
const largeFruit = ref('')

const hint = computed(() => `Selected value: ${fruit.value || 'none'}`)

const boundCode = `<ItField label="Fruit" html-for="fruit" :hint="\`Selected value: \${fruit || 'none'}\`">
  <ItCombobox
    id="fruit"
    v-model="fruit"
    :options="fruits"
    placeholder="Search a fruit"
    empty-text="No matching fruit"
  />
</ItField>`

const emptyCode = `<ItCombobox
  v-model="fruit"
  :options="fruits"
  label="Fruit"
  placeholder="Type to filter"
  empty-text="No matching fruit"
/>`

const invalidCode = `<ItField label="Fruit" html-for="fruit" error="Choose a fruit from the list.">
  <ItCombobox
    id="fruit"
    v-model="fruit"
    :options="fruits"
    invalid
    describedby="fruit-error"
  />
</ItField>`

const primaryCode = `<ItCombobox
  v-model="fruit"
  :options="fruits"
  label="Fruit"
  size="sm"
  variant="primary"
/>`

const largeCode = `<ItCombobox
  v-model="fruit"
  :options="fruits"
  label="Fruit"
  size="lg"
  placeholder="Search a fruit"
/>`
</script>

<template>
  <DemoBlock
    title="Filtering and selection"
    description="ItCombobox wraps a text input with role=combobox and a filtered listbox. Type to filter, move with ArrowDown and ArrowUp, select with Enter or a click, and close with Escape, which restores the value from before the edit. Reopening keeps the filter for free text and shows all options with the selected one active for an exact match. The option slot customises option content and the empty slot replaces empty text. The input keeps the shared input family classes, while the popup uses the listbox contract."
  >
    <DemoExample
      label="Label and hint"
      :note="hint"
      :code="boundCode"
      fill
    >
      <div class="demo-form">
        <ItField label="Fruit" html-for="demo-combobox-fruit" :hint="hint">
          <ItCombobox
            id="demo-combobox-fruit"
            v-model="fruit"
            :options="fruits"
            placeholder="Search a fruit"
            empty-text="No matching fruit"
          />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Empty state"
      note="Type a query with no match to show empty-text"
      :code="emptyCode"
      fill
    >
      <div class="demo-form">
        <ItCombobox
          v-model="emptyFruit"
          :options="fruits"
          label="Fruit"
          placeholder="Type to filter"
          empty-text="No matching fruit"
        />
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Validation, sizes and variants"
    description="invalid adds the input invalid class and aria-invalid; size and variant map to the same input classes as ItInput."
  >
    <DemoExample
      label="Invalid"
      note="The field error is linked through describedby"
      :code="invalidCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Fruit"
          html-for="demo-combobox-invalid"
          error="Choose a fruit from the list."
        >
          <ItCombobox
            id="demo-combobox-invalid"
            v-model="invalidFruit"
            :options="fruits"
            invalid
            describedby="demo-combobox-invalid-error"
          />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Small primary"
      note="Compact height with the accent border"
      :code="primaryCode"
      fill
    >
      <div class="demo-form">
        <ItCombobox
          v-model="primaryFruit"
          :options="fruits"
          label="Fruit"
          size="sm"
          variant="primary"
        />
      </div>
    </DemoExample>
    <DemoExample
      label="Large"
      note="Touch friendly height and padding"
      :code="largeCode"
      fill
    >
      <div class="demo-form">
        <ItCombobox
          v-model="largeFruit"
          :options="fruits"
          label="Fruit"
          size="lg"
          placeholder="Search a fruit"
        />
      </div>
    </DemoExample>
  </DemoBlock>
</template>
