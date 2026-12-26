<script setup lang="ts">
import { ref } from 'vue'
import { ItDisclosure } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const shipping = ref(false)
const returns = ref(true)
const plusOpen = ref(false)
const rightPlusOpen = ref(false)
const rightChevronOpen = ref(false)
const details = ref(false)

const shippingCode = `<ItDisclosure v-model="shippingOpen" summary="Shipping options">
  <p>Orders leave the warehouse within two business days.</p>
</ItDisclosure>`

const returnsCode = `<ItDisclosure v-model="returnsOpen" summary="Returns policy">
  <p>Unused items can be returned within 30 days of delivery.</p>
</ItDisclosure>`

const plusCode = `<ItDisclosure v-model="plusOpen" summary="Payment options" icon="plus">
  <p>Cards are charged when the order ships.</p>
</ItDisclosure>`

const rightPlusCode = `<ItDisclosure
  v-model="rightPlusOpen"
  summary="Delivery estimate"
  icon="plus"
  icon-placement="end"
>
  <p>Deliveries arrive within two to four business days.</p>
</ItDisclosure>`

const rightChevronCode = `<ItDisclosure
  v-model="rightChevronOpen"
  summary="Packaging"
  icon="chevron"
  icon-placement="end"
>
  <p>Orders ship in recycled cardboard without plastic filler.</p>
</ItDisclosure>`

const detailsCode = `<ItDisclosure v-model="detailsOpen" summary="Order details">
  <p>Orders leave the warehouse within two business days.</p>
  <ul>
    <li>Tracking arrives by email.</li>
    <li>Signature is required on delivery.</li>
  </ul>
</ItDisclosure>`
</script>

<template>
  <DemoBlock
    title="Native disclosure"
    description="ItDisclosure wraps a native details and summary pair. The summary stays focusable and toggles with a click, Enter or Space, while a boolean v-model tracks the open state."
  >
    <DemoExample
      label="Closed"
      note="Click the summary or press Enter to reveal the content"
      :code="shippingCode"
      fill
    >
      <ItDisclosure v-model="shipping" summary="Shipping options">
        <p>Orders leave the warehouse within two business days. Tracking arrives by email.</p>
      </ItDisclosure>
    </DemoExample>
    <DemoExample
      label="Open by default"
      note="Initialise the boolean ref to true to start open"
      :code="returnsCode"
      fill
    >
      <ItDisclosure v-model="returns" summary="Returns policy">
        <p>Unused items can be returned within 30 days of delivery.</p>
      </ItDisclosure>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Icon and placement"
    description="The icon prop selects the indicator: chevron is the default, plus shows a plus while closed and a cross when open. The iconPlacement prop accepts start, the default, or end to place the icon after the summary text."
  >
    <DemoExample
      label="Plus and cross"
      note="The plus turns into a cross when the panel opens"
      :code="plusCode"
      fill
    >
      <ItDisclosure v-model="plusOpen" summary="Payment options" icon="plus">
        <p>Cards are charged when the order ships.</p>
      </ItDisclosure>
    </DemoExample>
    <DemoExample
      label="Plus icon on the right"
      note="icon-placement end puts the indicator after the summary"
      :code="rightPlusCode"
      fill
    >
      <ItDisclosure
        v-model="rightPlusOpen"
        summary="Delivery estimate"
        icon="plus"
        icon-placement="end"
      >
        <p>Deliveries arrive within two to four business days.</p>
      </ItDisclosure>
    </DemoExample>
    <DemoExample
      label="Chevron on the right"
      note="Placement works with the default chevron too"
      :code="rightChevronCode"
      fill
    >
      <ItDisclosure
        v-model="rightChevronOpen"
        summary="Packaging"
        icon="chevron"
        icon-placement="end"
      >
        <p>Orders ship in recycled cardboard without plastic filler.</p>
      </ItDisclosure>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Rich content"
    description="The default slot accepts native markup, and the summary slot replaces the summary text while keeping the icon and label wrapper. Content sits in it-disclosure-content, which owns the inner padding while summary owns the trigger row."
  >
    <DemoExample
      label="Paragraph and list"
      note="Headings, paragraphs and lists keep their native structure"
      :code="detailsCode"
      fill
    >
      <ItDisclosure v-model="details" summary="Order details">
        <p>Orders leave the warehouse within two business days.</p>
        <ul>
          <li>Tracking arrives by email.</li>
          <li>Signature is required on delivery.</li>
        </ul>
      </ItDisclosure>
    </DemoExample>
  </DemoBlock>
</template>
