<script setup lang="ts">
import { ref } from 'vue'
import { ItField, ItOption, ItSelect } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const fruit = ref('apple')

const boundCode = `<ItField
  label="Fruit"
  html-for="fruit"
  :hint="\`Selected value: \${fruit}\`"
>
  <ItSelect id="fruit" v-model="fruit">
    <ItOption value="apple" text="Apple" />
    <ItOption value="banana" text="Banana" />
    <ItOption value="cherry" text="Cherry" />
  </ItSelect>
</ItField>`

const invalidCode = `<ItField label="Fruit" html-for="fruit" error="Choose an option from the list.">
  <ItSelect id="fruit" v-model="fruit" invalid describedby="fruit-error">
    <ItOption value="apple" text="Apple" />
    <ItOption value="pear" text="Pear" />
  </ItSelect>
</ItField>`
</script>

<template>
  <DemoBlock
    title="Options and validation"
    description="ItSelect renders a native select and ItOption fills the list with value and text pairs, or with its default slot for richer content. Bind the selected value with v-model and pair it with ItField to show a label and an error."
  >
    <DemoExample
      label="Bound select"
      note="The field hint shows the selected value"
      :code="boundCode"
      fill
    >
      <div class="demo-form">
        <ItField label="Fruit" html-for="demo-select-fruit" :hint="`Selected value: ${fruit}`">
          <ItSelect id="demo-select-fruit" v-model="fruit">
            <ItOption value="apple" text="Apple" />
            <ItOption value="banana" text="Banana" />
            <ItOption value="cherry" text="Cherry" />
          </ItSelect>
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Invalid"
      note="Marks the select border with the danger token"
      :code="invalidCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Fruit"
          html-for="demo-select-invalid"
          error="Choose an option from the list."
        >
          <ItSelect
            id="demo-select-invalid"
            v-model="fruit"
            invalid
            describedby="demo-select-invalid-error"
          >
            <ItOption value="apple" text="Apple" />
            <ItOption value="pear" text="Pear" />
          </ItSelect>
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes, variants and states"
    description="Sizes adjust height and padding through the shared input tokens. The primary variant adds the accent border and disabled uses the disabled colour ramp."
  >
    <DemoExample
      label="Small"
      note="Compact rows"
      code='<ItSelect size="sm">...</ItSelect>'
      fill
    >
      <div class="demo-form">
        <ItSelect size="sm" model-value="apple" aria-label="Small select">
          <ItOption value="apple" text="Apple (small)" />
        </ItSelect>
      </div>
    </DemoExample>
    <DemoExample
      label="Large"
      note="Touch screens"
      code='<ItSelect size="lg">...</ItSelect>'
      fill
    >
      <div class="demo-form">
        <ItSelect size="lg" model-value="apple" aria-label="Large select">
          <ItOption value="apple" text="Apple (large)" />
        </ItSelect>
      </div>
    </DemoExample>
    <DemoExample
      label="Primary"
      note="Highlights a key choice"
      code='<ItSelect variant="primary">...</ItSelect>'
      fill
    >
      <div class="demo-form">
        <ItSelect variant="primary" model-value="apple" aria-label="Primary select">
          <ItOption value="apple" text="Apple (primary)" />
        </ItSelect>
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="The chosen value stays readable"
      code='<ItSelect disabled model-value="apple">...</ItSelect>'
      fill
    >
      <div class="demo-form">
        <ItSelect disabled model-value="apple" aria-label="Disabled select">
          <ItOption value="apple" text="Apple (disabled)" />
        </ItSelect>
      </div>
    </DemoExample>
  </DemoBlock>
</template>
