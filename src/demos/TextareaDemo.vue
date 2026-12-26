<script setup lang="ts">
import { ref } from 'vue'
import { ItField, ItTextarea } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const message = ref('')
const limited = ref('')

const counterCode = `<ItField
  label="Message"
  html-for="message"
  :hint="\`\${message.length} characters\`"
>
  <ItTextarea
    id="message"
    v-model="message"
    :rows="4"
    placeholder="Write a message"
  />
</ItField>`

const limitedCode = `<ItTextarea
  v-model="limited"
  :maxlength="80"
  counter
  :rows="3"
  placeholder="Write a short note"
/>`

const maxOnlyCode = `<ItTextarea
  :maxlength="40"
  :rows="2"
  placeholder="40 characters maximum"
/>`

const errorCode = `<ItField label="Message" html-for="message" error="The message is too short.">
  <ItTextarea
    id="message"
    invalid
    describedby="message-error"
  />
</ItField>`
</script>

<template>
  <DemoBlock
    title="Rows and hint"
    description="rows sets the initial height and the field hint can show a live character count while the user types. Use the error prop to report a validation message under the field."
  >
    <DemoExample
      label="Message with counter"
      note="The hint updates with every keystroke"
      :code="counterCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Message"
          html-for="demo-textarea-message"
          :hint="`${message.length} characters`"
        >
          <ItTextarea
            id="demo-textarea-message"
            v-model="message"
            :rows="4"
            placeholder="Write a message"
          />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Validation error"
      note="The error replaces the hint"
      :code="errorCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Message"
          html-for="demo-textarea-invalid"
          error="The message is too short."
        >
          <ItTextarea
            id="demo-textarea-invalid"
            invalid
            describedby="demo-textarea-invalid-error"
          />
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Length and counter"
    description="maxlength forwards the native attribute. The counter prop is optional and adds a live character counter below the textarea; with maxlength it shows length over maximum and switches to the danger colour at the limit."
  >
    <DemoExample
      label="Counter with maxlength"
      note="Shows 0 / 80 and turns danger at 80 characters"
      :code="limitedCode"
      fill
    >
      <div class="demo-form">
        <ItTextarea
          v-model="limited"
          :maxlength="80"
          counter
          :rows="3"
          placeholder="Write a short note"
        />
      </div>
    </DemoExample>
    <DemoExample
      label="Maxlength only"
      note="Native limit without the counter element"
      :code="maxOnlyCode"
      fill
    >
      <div class="demo-form">
        <ItTextarea :maxlength="40" :rows="2" placeholder="40 characters maximum" aria-label="Maximum 40 characters" />
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes, variants and states"
    description="Textarea shares the input control tokens, so heights, padding, primary border and disabled colours behave like ItInput."
  >
    <DemoExample
      label="Small"
      note="Compact notes"
      code='<ItTextarea size="sm" :rows="2" placeholder="Small" />'
      fill
    >
      <div class="demo-form">
        <ItTextarea size="sm" :rows="2" placeholder="Small" aria-label="Small textarea" />
      </div>
    </DemoExample>
    <DemoExample
      label="Large"
      note="More room for long text"
      code='<ItTextarea size="lg" :rows="2" placeholder="Large" />'
      fill
    >
      <div class="demo-form">
        <ItTextarea size="lg" :rows="2" placeholder="Large" aria-label="Large textarea" />
      </div>
    </DemoExample>
    <DemoExample
      label="Primary"
      note="Highlights a key field"
      code='<ItTextarea variant="primary" :rows="2" placeholder="Primary" />'
      fill
    >
      <div class="demo-form">
        <ItTextarea variant="primary" :rows="2" placeholder="Primary" aria-label="Primary textarea" />
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="Read-only content that stays visible"
      code='<ItTextarea disabled :rows="2" model-value="Disabled" />'
      fill
    >
      <div class="demo-form">
        <ItTextarea disabled :rows="2" model-value="Disabled" aria-label="Disabled textarea" />
      </div>
    </DemoExample>
  </DemoBlock>
</template>
