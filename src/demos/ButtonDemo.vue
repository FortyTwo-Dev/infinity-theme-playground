<script setup lang="ts">
import { ref } from 'vue'
import { ItButton } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const clicks = ref(0)
</script>

<template>
  <DemoBlock
    title="Variants"
    description="Choose a variant from the weight of the action in the page. Primary is the main action, secondary supports it, ghost stays discreet, danger marks a destructive action and link looks like inline navigation."
  >
    <DemoExample
      label="Primary"
      note="The main action on a screen"
      code='<ItButton>Primary</ItButton>'
    >
      <ItButton>Primary</ItButton>
    </DemoExample>
    <DemoExample
      label="Secondary"
      note="Supporting actions next to a primary button"
      code='<ItButton variant="secondary">Secondary</ItButton>'
    >
      <ItButton variant="secondary">Secondary</ItButton>
    </DemoExample>
    <DemoExample
      label="Ghost"
      note="Low emphasis actions in toolbars and headers"
      code='<ItButton variant="ghost">Ghost</ItButton>'
    >
      <ItButton variant="ghost">Ghost</ItButton>
    </DemoExample>
    <DemoExample
      label="Danger"
      note="Destructive actions such as deletion"
      code='<ItButton variant="danger">Danger</ItButton>'
    >
      <ItButton variant="danger">Danger</ItButton>
    </DemoExample>
    <DemoExample
      label="Link"
      note="Inline navigation or a text only action"
      code='<ItButton variant="link">Link</ItButton>'
    >
      <ItButton variant="link">Link</ItButton>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes"
    description="The three heights map to the control height tokens. Small fits compact rows and toolbars, medium is the default and large is easier to hit on touch screens."
  >
    <DemoExample label="Small" note="Compact rows and toolbars" code='<ItButton size="sm">Small</ItButton>'>
      <ItButton size="sm">Small</ItButton>
    </DemoExample>
    <DemoExample label="Medium" note="Default height for most actions" code='<ItButton size="md">Medium</ItButton>'>
      <ItButton size="md">Medium</ItButton>
    </DemoExample>
    <DemoExample label="Large" note="Calls to action and touch targets" code='<ItButton size="lg">Large</ItButton>'>
      <ItButton size="lg">Large</ItButton>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="States and width"
    description="Disabled removes the button from the tab order. Loading also disables it and sets aria-busy so assistive technology announces the pending action. Block stretches the button to the available width."
  >
    <DemoExample
      label="Disabled"
      note="The action is not available right now"
      code='<ItButton disabled>Disabled</ItButton>'
    >
      <ItButton disabled>Disabled</ItButton>
    </DemoExample>
    <DemoExample
      label="Loading"
      note="Disables the button and sets aria-busy"
      code='<ItButton loading>Loading</ItButton>'
    >
      <ItButton loading>Loading</ItButton>
    </DemoExample>
    <DemoExample
      label="Block"
      note="Fills the available width"
      code='<ItButton block>Block</ItButton>'
      fill
    >
      <ItButton block>Block</ItButton>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Click event"
    description="ItButton forwards the native click event with its MouseEvent. Use it for counters, toggles or any custom handler."
  >
    <DemoExample
      label="Counter"
      note="Each click emits one event and updates the label"
      code='<ItButton @click="clicks++">Clicks: {{ clicks }}</ItButton>'
    >
      <ItButton @click="clicks++">Clicks: {{ clicks }}</ItButton>
    </DemoExample>
  </DemoBlock>
</template>
