<script setup lang="ts">
import { ref } from 'vue'
import { ItField, ItSwitch } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const notifications = ref(false)
const updates = ref(true)
const small = ref(true)
const medium = ref(true)
const large = ref(true)
const focusMode = ref(false)

const fieldCode = `<ItField label="Focus mode" html-for="focus-mode" hint="Hide notifications while working.">
  <ItSwitch id="focus-mode" v-model="focusMode" />
</ItField>`
</script>

<template>
  <DemoBlock
    title="Switch states"
    description="ItSwitch styles a native checkbox as a toggle with role=switch. It keeps the native input for keyboard and forms, and binds a boolean v-model."
  >
    <DemoExample
      label="Off"
      note="The ref starts false"
      code='<ItSwitch id="notifications" v-model="notifications" label="Email notifications" />'
    >
      <ItSwitch id="demo-switch-notifications" v-model="notifications" label="Email notifications" />
    </DemoExample>
    <DemoExample
      label="On"
      note="The ref starts true"
      code='<ItSwitch id="updates" v-model="updates" label="Product updates" />'
    >
      <ItSwitch id="demo-switch-updates" v-model="updates" label="Product updates" />
    </DemoExample>
    <DemoExample
      label="Disabled off"
      note="Clicking the label does nothing"
      code='<ItSwitch label="Notifications paused" disabled />'
    >
      <ItSwitch label="Notifications paused" disabled />
    </DemoExample>
    <DemoExample
      label="Disabled on"
      note="Keeps its checked state"
      code='<ItSwitch :model-value="true" label="Locked on" disabled />'
    >
      <ItSwitch :model-value="true" label="Locked on" disabled />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes"
    description="Three track sizes scale the track, the thumb and its offset together; medium is the default."
  >
    <DemoExample
      label="Small"
      note="Compact rows and toolbars"
      code='<ItSwitch v-model="small" size="sm" label="Small" />'
    >
      <ItSwitch v-model="small" size="sm" label="Small" />
    </DemoExample>
    <DemoExample
      label="Medium"
      note="Default size"
      code='<ItSwitch v-model="medium" size="md" label="Medium" />'
    >
      <ItSwitch v-model="medium" size="md" label="Medium" />
    </DemoExample>
    <DemoExample
      label="Large"
      note="Touch screens and prominent settings"
      code='<ItSwitch v-model="large" size="lg" label="Large" />'
    >
      <ItSwitch v-model="large" size="lg" label="Large" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Inside a field"
    description="Wrap ItSwitch in ItField with a matching html-for to get a visible field label and hint while the field names the control. Omit the switch label prop in that case."
  >
    <DemoExample
      label="Field label"
      note="The field label names the switch"
      :code="fieldCode"
      fill
    >
      <div class="demo-form">
        <ItField label="Focus mode" html-for="demo-switch-focus" hint="Hide notifications while working.">
          <ItSwitch id="demo-switch-focus" v-model="focusMode" />
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>
</template>
