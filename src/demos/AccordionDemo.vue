<script setup lang="ts">
import { ref } from 'vue'
import { ItAccordion, type AccordionItem } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const shippingItems: AccordionItem[] = [
  {
    id: 'shipping',
    summary: 'Shipping',
    content: 'Orders leave the warehouse within two business days. Tracking arrives by email.',
  },
  {
    id: 'returns',
    summary: 'Returns',
    content: 'Unused items can be returned within 30 days of delivery.',
  },
  {
    id: 'warranty',
    summary: 'Warranty',
    content: 'Every product is covered for two years against manufacturing defects.',
  },
]

const billingItems: AccordionItem[] = [
  { id: 'billing', summary: 'Billing address' },
  { id: 'payment', summary: 'Payment method' },
]

const singleOpen = ref<string[]>(['shipping'])
const plusOpen = ref<string[]>(['shipping'])
const rightOpen = ref<string[]>(['returns'])
const multipleOpen = ref<string[]>(['shipping', 'returns'])
const slotOpen = ref<string[]>([])

const singleCode = `<ItAccordion v-model="open" :items="items" />`

const plusCode = `<ItAccordion v-model="open" :items="items" icon="plus" />`

const rightCode = `<ItAccordion
  v-model="open"
  :items="items"
  icon="plus"
  icon-placement="end"
/>`

const multipleCode = `<ItAccordion v-model="open" :items="items" multiple />`

const slotCode = `<ItAccordion v-model="open" :items="items">
  <template #billing>
    <p>Invoices are sent to the address on file.</p>
    <p><a class="it-link-accent" href="#">Update billing address</a></p>
  </template>
  <template #payment>
    <p>Cards are charged when the order ships.</p>
  </template>
</ItAccordion>`
</script>

<template>
  <DemoBlock
    title="Single open panel"
    description="ItAccordion composes ItDisclosure items inside one frame. By default only one panel stays open: opening another panel closes the current one. The v-model is the array of open item ids."
  >
    <DemoExample
      label="Frequently asked questions"
      note="The first panel starts open; opening another closes it"
      :code="singleCode"
      fill
    >
      <ItAccordion v-model="singleOpen" :items="shippingItems" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Icons and placement"
    description="The icon and iconPlacement props are forwarded to every disclosure in the accordion. Use plus for a plus that turns into a cross, and icon-placement end to align the icon at the far end of each summary."
  >
    <DemoExample
      label="Plus and cross icons"
      note="Closed panels show a plus and the open panel shows a cross"
      :code="plusCode"
      fill
    >
      <ItAccordion v-model="plusOpen" :items="shippingItems" icon="plus" />
    </DemoExample>
    <DemoExample
      label="Icons on the right"
      note="The open panel starts on Returns while the icons sit at the end"
      :code="rightCode"
      fill
    >
      <ItAccordion
        v-model="rightOpen"
        :items="shippingItems"
        icon="plus"
        icon-placement="end"
      />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Multiple open panels"
    description="Set multiple to let several panels stay open at the same time. The open id array then grows and shrinks as each panel toggles."
  >
    <DemoExample
      label="Product details"
      note="Two panels start open and stay open together"
      :code="multipleCode"
      fill
    >
      <ItAccordion v-model="multipleOpen" :items="shippingItems" multiple />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Content slots"
    description="Each item renders a named slot matching its id, so rich content stays in the consumer's markup. The optional content string on the item is the fallback when no slot is provided."
  >
    <DemoExample
      label="Billing and payment"
      note="Named slots carry a paragraph, a link and plain text"
      :code="slotCode"
      fill
    >
      <ItAccordion v-model="slotOpen" :items="billingItems">
        <template #billing>
          <p>Invoices are sent to the address on file.</p>
          <p><a class="it-link-accent" href="#" @click.prevent>Update billing address</a></p>
        </template>
        <template #payment>
          <p>Cards are charged when the order ships.</p>
        </template>
      </ItAccordion>
    </DemoExample>
  </DemoBlock>
</template>
