<script setup lang="ts">
import { ref } from 'vue'
import { ItRating } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const rating = ref(4)
const maxRating = ref(7)

const basicCode = `<ItRating v-model="rating" label="Product rating" />`

const disabledCode = `<ItRating :model-value="3" label="Average rating" disabled />`

const maxCode = `<ItRating v-model="maxRating" label="Satisfaction" :max="10" />`
</script>

<template>
  <DemoBlock
    title="Star rating"
    description="ItRating renders a radiogroup of native radio inputs with star icons. The number v-model holds the selected star, stars up to that value use the accent colour, and each radio carries an accessible name such as 4 out of 5."
  >
    <DemoExample
      label="Interactive"
      :note="`Selected: ${rating} out of 5`"
      :code="basicCode"
    >
      <ItRating v-model="rating" label="Product rating" />
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="Shows 3 filled stars and ignores pointer and keyboard input"
      :code="disabledCode"
    >
      <ItRating :model-value="3" label="Average rating" disabled />
    </DemoExample>
    <DemoExample
      label="Custom max"
      note="Ten stars for a wider scale"
      :code="maxCode"
    >
      <ItRating v-model="maxRating" label="Satisfaction" :max="10" />
    </DemoExample>
  </DemoBlock>
</template>
