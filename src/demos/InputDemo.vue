<script setup lang="ts">
import { computed, ref } from 'vue'
import { ItField, ItFileInput, ItInput } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const name = ref('')
const files = ref<File[]>([])
const quantity = ref(3)
const code = ref('')
const readonlyValue = ref('acc_1042')

function onFilesChange(selected: File[]) {
  files.value = selected
}

const filesNote = computed(() =>
  files.value.length
    ? `Selected: ${files.value.map((file) => file.name).join(', ')}`
    : 'The change event carries the selected files as an array',
)

const textCode = `<ItField label="Name" html-for="name">
  <ItInput id="name" v-model="name" placeholder="Your name" />
</ItField>`

const emailCode = `<ItField label="Email" html-for="email">
  <ItInput
    id="email"
    type="email"
    autocomplete="email"
    placeholder="you@example.com"
  />
</ItField>`

const passwordCode = `<ItField label="Password" html-for="password">
  <ItInput
    id="password"
    type="password"
    autocomplete="new-password"
  />
</ItField>`

const searchCode = `<ItField label="Search" html-for="search">
  <ItInput id="search" type="search" placeholder="Search components" />
</ItField>`

const numberCode = `<ItField label="Quantity" html-for="quantity">
  <ItInput id="quantity" type="number" model-value="3" />
</ItField>`

const dateCode = `<ItField label="Start date" html-for="start-date">
  <ItInput id="start-date" type="date" />
</ItField>`

const boundCode = `<ItField
  label="Name"
  html-for="name"
  :hint="\`Current value: \${name || 'empty'}\`"
>
  <ItInput id="name" v-model="name" placeholder="Your name" />
</ItField>`

const numberBoundsCode = `<ItField label="Quantity" html-for="quantity" hint="From 1 to 10 in steps of 2" required>
  <ItInput
    id="quantity"
    v-model.number="quantity"
    type="number"
    :min="1"
    :max="10"
    :step="2"
    required
  />
</ItField>`

const textConstraintsCode = `<ItField label="Code" html-for="code" hint="3 to 6 uppercase letters">
  <ItInput
    id="code"
    v-model="code"
    pattern="[A-Z]{3,6}"
    :minlength="3"
    :maxlength="6"
    placeholder="ABC"
  />
</ItField>`

const readonlyCode = `<ItField label="Account id" html-for="account-id" hint="Assigned when the account is created.">
  <ItInput id="account-id" v-model="readonlyValue" readonly />
</ItField>`

const fileFieldCode = `<ItField label="Attachments" html-for="attachments" hint="JSON or CSV files">
  <ItFileInput
    id="attachments"
    label="Choose files"
    accept=".json,.csv"
    multiple
    @change="onChange"
  />
</ItField>`

const fileInvalidCode = `<ItField label="Attachment" html-for="attachment" error="Choose a JSON or CSV file.">
  <ItFileInput
    id="attachment"
    label="Choose a file"
    accept=".json,.csv"
    invalid
    describedby="attachment-error"
  />
</ItField>`
</script>

<template>
  <DemoBlock
    title="Input types"
    description="ItInput forwards the native type attribute, so mobile keyboards, date pickers and browser validation keep working. Pick the type that matches the value you expect."
  >
    <DemoExample label="Text" note="Names, labels and short free text" :code="textCode" fill>
      <div class="demo-form">
        <ItField label="Name" html-for="demo-input-name">
          <ItInput id="demo-input-name" v-model="name" placeholder="Your name" />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample label="Email" note="Adds an email keyboard on mobile" :code="emailCode" fill>
      <div class="demo-form">
        <ItField label="Email" html-for="demo-input-email">
          <ItInput id="demo-input-email" type="email" autocomplete="email" placeholder="you@example.com" />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample label="Password" note="Masks the value while typing" :code="passwordCode" fill>
      <div class="demo-form">
        <ItField label="Password" html-for="demo-input-password">
          <ItInput id="demo-input-password" type="password" autocomplete="new-password" />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample label="Search" note="Native search field with a clear control" :code="searchCode" fill>
      <div class="demo-form">
        <ItField label="Search" html-for="demo-input-search">
          <ItInput id="demo-input-search" type="search" placeholder="Search components" />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample label="Number" note="Numeric keypad and stepper on desktop" :code="numberCode" fill>
      <div class="demo-form">
        <ItField label="Quantity" html-for="demo-input-number">
          <ItInput id="demo-input-number" type="number" model-value="3" />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample label="Date" note="Opens the browser date picker" :code="dateCode" fill>
      <div class="demo-form">
        <ItField label="Start date" html-for="demo-input-date">
          <ItInput id="demo-input-date" type="date" />
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes, variants and states"
    description="Sizes follow the control height scale. The primary variant colours the border with the accent token to highlight a key field, while invalid switches the border to the danger token."
  >
    <DemoExample
      label="Small"
      note="Compact forms and toolbars"
      code='<ItInput size="sm" placeholder="Small" />'
      fill
    >
      <div class="demo-form">
        <ItInput size="sm" placeholder="Small" aria-label="Small input" />
      </div>
    </DemoExample>
    <DemoExample
      label="Medium"
      note="Default height"
      code='<ItInput size="md" placeholder="Medium" />'
      fill
    >
      <div class="demo-form">
        <ItInput size="md" placeholder="Medium" aria-label="Medium input" />
      </div>
    </DemoExample>
    <DemoExample
      label="Large"
      note="Touch screens and prominent fields"
      code='<ItInput size="lg" placeholder="Large" />'
      fill
    >
      <div class="demo-form">
        <ItInput size="lg" placeholder="Large" aria-label="Large input" />
      </div>
    </DemoExample>
    <DemoExample
      label="Primary"
      note="Highlights the key field of a form"
      code='<ItInput variant="primary" placeholder="Primary" />'
      fill
    >
      <div class="demo-form">
        <ItInput variant="primary" placeholder="Primary" aria-label="Primary input" />
      </div>
    </DemoExample>
    <DemoExample
      label="Invalid"
      note="Reflects a validation error"
      code='<ItInput invalid placeholder="Invalid" />'
      fill
    >
      <div class="demo-form">
        <ItInput invalid placeholder="Invalid" aria-label="Invalid input" />
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="The value is visible but cannot be edited"
      code='<ItInput disabled model-value="Disabled" />'
      fill
    >
      <div class="demo-form">
        <ItInput disabled model-value="Disabled" aria-label="Disabled input" />
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Constraints and readonly"
    description="ItInput forwards native constraint attributes: required, min, max, step, minlength, maxlength and pattern. They validate on blur or form submission rather than masking input, so lowercase letters stay typeable until the field turns invalid with the danger border. A readonly input keeps its text selectable while using the page background to read as non-editable."
  >
    <DemoExample
      label="Number bounds"
      note="Step 2 with a native required field"
      :code="numberBoundsCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Quantity"
          html-for="demo-input-quantity"
          hint="From 1 to 10 in steps of 2"
          required
        >
          <ItInput
            id="demo-input-quantity"
            v-model.number="quantity"
            type="number"
            :min="1"
            :max="10"
            :step="2"
            required
          />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Text constraints"
      note="Lowercase is typeable; pattern validates on blur and marks the field invalid"
      :code="textConstraintsCode"
      fill
    >
      <div class="demo-form">
        <ItField label="Code" html-for="demo-input-code" hint="3 to 6 uppercase letters">
          <ItInput
            id="demo-input-code"
            v-model="code"
            pattern="[A-Z]{3,6}"
            :minlength="3"
            :maxlength="6"
            placeholder="ABC"
          />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Readonly"
      note="Visible and copyable but not editable"
      :code="readonlyCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Account id"
          html-for="demo-input-readonly"
          hint="Assigned when the account is created."
        >
          <ItInput id="demo-input-readonly" v-model="readonlyValue" readonly />
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Two-way binding"
    description="v-model keeps the field value in sync with your state. The model accepts strings and numbers."
  >
    <DemoExample
      label="Bound input"
      note="The field hint shows the current value"
      :code="boundCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Name"
          html-for="demo-input-bound"
          :hint="`Current value: ${name || 'empty'}`"
        >
          <ItInput id="demo-input-bound" v-model="name" placeholder="Your name" />
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="File input"
    description="ItFileInput styles the native file picker with the input family tokens. The picker area keeps its browser text and language, without its own frame or background, and a divider reuses the border of the field. Set label for the accessible name, or wrap it in ItField with a matching id. Use accept to filter formats, multiple to allow several files, and listen to change to receive the selected File objects as an array."
  >
    <DemoExample
      label="Multiple files with accept"
      :note="filesNote"
      :code="fileFieldCode"
      fill
    >
      <div class="demo-form">
        <ItField label="Attachments" html-for="demo-file-attachments" hint="JSON or CSV files">
          <ItFileInput
            id="demo-file-attachments"
            label="Choose files"
            accept=".json,.csv"
            multiple
            @change="onFilesChange"
          />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Invalid field"
      note="Invalid switches the field border to the danger token"
      :code="fileInvalidCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Attachment"
          html-for="demo-file-invalid"
          error="Choose a JSON or CSV file."
        >
          <ItFileInput
            id="demo-file-invalid"
            label="Choose a file"
            accept=".json,.csv"
            invalid
            describedby="demo-file-invalid-error"
          />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Small"
      note="Compact rows and toolbars"
      code='<ItFileInput label="Choose a file" size="sm" />'
      fill
    >
      <div class="demo-form">
        <ItFileInput label="Choose a file" size="sm" />
      </div>
    </DemoExample>
    <DemoExample
      label="Medium"
      note="Default height"
      code='<ItFileInput label="Choose a file" size="md" />'
      fill
    >
      <div class="demo-form">
        <ItFileInput label="Choose a file" size="md" />
      </div>
    </DemoExample>
    <DemoExample
      label="Large"
      note="Touch screens and prominent fields"
      code='<ItFileInput label="Choose a file" size="lg" />'
      fill
    >
      <div class="demo-form">
        <ItFileInput label="Choose a file" size="lg" />
      </div>
    </DemoExample>
    <DemoExample
      label="Primary"
      note="Highlights the key field of a form"
      code='<ItFileInput label="Choose a file" variant="primary" />'
      fill
    >
      <div class="demo-form">
        <ItFileInput label="Choose a file" variant="primary" />
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="The picker cannot be opened"
      code='<ItFileInput label="Choose a file" disabled />'
      fill
    >
      <div class="demo-form">
        <ItFileInput label="Choose a file" disabled />
      </div>
    </DemoExample>
  </DemoBlock>
</template>
