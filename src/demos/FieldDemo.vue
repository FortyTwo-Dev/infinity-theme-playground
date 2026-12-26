<script setup lang="ts">
import { computed, ref } from 'vue'
import { ItField, ItInput } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const email = ref('')
const phone = ref('')
const emailError = computed(() =>
  email.value && !email.value.includes('@') ? 'Enter a valid email address.' : '',
)

const liveCode = `<ItField
  label="Email"
  html-for="email"
  :error="emailError"
  hint="We never share your address."
>
  <template #default="{ describedby, invalid }">
    <ItInput
      id="email"
      v-model="email"
      type="email"
      :invalid="invalid"
      :describedby="describedby"
    />
  </template>
</ItField>`

const errorCode = `<ItField label="Username" html-for="username" error="This field is required.">
  <template #default="{ describedby, invalid }">
    <ItInput id="username" :invalid="invalid" :describedby="describedby" />
  </template>
</ItField>`

const hintCode = `<ItField label="Username" html-for="username">
  <template #hint>
    <span class="it-small it-muted">Optional</span>
  </template>
  <ItInput id="username" placeholder="fortytwo" />
</ItField>`

const disabledCode = `<ItField
  label="Account id"
  html-for="account-id"
  hint="Assigned when the account is created."
>
  <template #default="{ describedby }">
    <ItInput id="account-id" disabled model-value="acc_1042" :describedby="describedby" />
  </template>
</ItField>`

const requiredCode = `<ItField
  label="Email"
  html-for="email"
  hint="We never share your address."
  required
>
  <template #default="{ describedby }">
    <ItInput
      id="email"
      type="email"
      placeholder="you@example.com"
      :describedby="describedby"
      required
    />
  </template>
</ItField>`

const optionalCode = `<ItField
  label="Phone"
  html-for="phone"
  hint="Used only for delivery updates."
  optional
>
  <template #default="{ describedby }">
    <ItInput
      id="phone"
      v-model="phone"
      type="tel"
      placeholder="+33 6 12 34 56 78"
      :describedby="describedby"
    />
  </template>
</ItField>`
</script>

<template>
  <DemoBlock
    title="Label, hint and error"
    description="ItField connects its label to the control, shows a hint below and swaps the hint with an error when the error prop is set. It generates hint and error ids and passes controlId, describedby, invalid and required to the scoped default slot."
  >
    <DemoExample
      label="Live validation"
      note="Type an address without @ to switch from the hint to the error"
      :code="liveCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Email"
          html-for="demo-field-email"
          :error="emailError"
          hint="We never share your address."
        >
          <template #default="{ describedby, invalid }">
            <ItInput
              id="demo-field-email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              :invalid="invalid"
              :describedby="describedby"
            />
          </template>
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Static error"
      note="The error text is announced with role=alert"
      :code="errorCode"
      fill
    >
      <div class="demo-form">
        <ItField label="Username" html-for="demo-field-invalid" error="This field is required.">
          <template #default="{ describedby, invalid }">
            <ItInput
              id="demo-field-invalid"
              :invalid="invalid"
              :describedby="describedby"
            />
          </template>
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Requirement markers"
    description="The required and optional props add a short marker beside the label without changing the label text. When both are true the Required marker wins. Pass required to the native control as well when the browser should validate it."
  >
    <DemoExample
      label="Required marker"
      note="Required sits beside the label; the input also carries required"
      :code="requiredCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Email"
          html-for="demo-field-required"
          hint="We never share your address."
          required
        >
          <template #default="{ describedby }">
            <ItInput
              id="demo-field-required"
              type="email"
              placeholder="you@example.com"
              :describedby="describedby"
              required
            />
          </template>
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Optional marker"
      note="Optional uses the muted text colour"
      :code="optionalCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Phone"
          html-for="demo-field-optional"
          hint="Used only for delivery updates."
          optional
        >
          <template #default="{ describedby }">
            <ItInput
              id="demo-field-optional"
              v-model="phone"
              type="tel"
              placeholder="+33 6 12 34 56 78"
              :describedby="describedby"
            />
          </template>
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Hint slot and disabled field"
    description="The hint slot sits beside the label for short metadata such as an optional marker. A disabled field keeps its label and hint visible while the control cannot be edited."
  >
    <DemoExample
      label="Hint slot"
      note="Short metadata beside the label"
      :code="hintCode"
      fill
    >
      <div class="demo-form">
        <ItField label="Username" html-for="demo-field-username">
          <template #hint>
            <span class="it-small it-muted">Optional</span>
          </template>
          <ItInput id="demo-field-username" placeholder="fortytwo" />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled field"
      note="The control keeps its place in the layout"
      :code="disabledCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Account id"
          html-for="demo-field-disabled"
          hint="Assigned when the account is created."
        >
          <template #default="{ describedby }">
            <ItInput
              id="demo-field-disabled"
              disabled
              model-value="acc_1042"
              :describedby="describedby"
            />
          </template>
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>
</template>
