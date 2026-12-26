<script setup lang="ts">
import { computed, ref } from 'vue'
import { ItPinInput } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const code = ref('')
const pin = ref('12')
const invalidCode = ref('123')
const lockedCode = ref('1234')
const primaryPin = ref('')

const codeNote = computed(() => `Entered ${code.value.length} of 6`)

const codeExample = `<ItPinInput v-model="code" label="Verification code" />`

const pinExample = `<ItPinInput v-model="pin" label="Four digit PIN" :length="4" />`

const invalidExample = `<ItPinInput
  v-model="code"
  label="Verification code"
  invalid
  describedby="code-error"
/>`

const disabledExample = `<ItPinInput
  v-model="lockedCode"
  label="Locked code"
  disabled
/>`

const primaryExample = `<ItPinInput
  v-model="code"
  label="PIN"
  size="sm"
  variant="primary"
/>`
</script>

<template>
  <DemoBlock
    title="PIN and OTP"
    description="ItPinInput renders a row of single-character inputs on a role=group. Typing fills cells from the current position and moves focus forward, paste distributes the characters, Backspace and Delete clear cells, and Arrow keys, Home and End move focus. The first cell carries autocomplete=one-time-code by default."
  >
    <DemoExample label="Verification code" :note="codeNote" :code="codeExample" fill>
      <div class="demo-form">
        <ItPinInput v-model="code" label="Verification code" />
      </div>
    </DemoExample>
    <DemoExample
      label="Four digit PIN"
      note="A shorter length renders four cells and labels each one out of four"
      :code="pinExample"
      fill
    >
      <div class="demo-form">
        <ItPinInput v-model="pin" label="Four digit PIN" :length="4" />
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="Every cell keeps its value but cannot be edited"
      :code="disabledExample"
      fill
    >
      <div class="demo-form">
        <ItPinInput v-model="lockedCode" label="Locked code" disabled />
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Validation, sizes and variants"
    description="invalid adds the input invalid class and aria-invalid on every cell; size and variant reuse the shared input family classes."
  >
    <DemoExample
      label="Invalid"
      note="Each cell carries aria-invalid and the danger border"
      :code="invalidExample"
      fill
    >
      <div class="demo-form">
        <ItPinInput
          v-model="invalidCode"
          label="Verification code"
          invalid
          describedby="demo-pin-error"
        />
      </div>
    </DemoExample>
    <DemoExample
      label="Small primary"
      note="Compact square cells with the accent border"
      :code="primaryExample"
      fill
    >
      <div class="demo-form">
        <ItPinInput
          v-model="primaryPin"
          label="PIN"
          size="sm"
          variant="primary"
        />
      </div>
    </DemoExample>
  </DemoBlock>
</template>
