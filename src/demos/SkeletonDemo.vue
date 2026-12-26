<script setup lang="ts">
import { ItSkeleton } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const textCode = `<ItSkeleton block width="70%" height="1rem" />`

const circleCode = `<ItSkeleton circle width="3rem" height="3rem" />`

const blockCode = `<ItSkeleton block :width="240" :height="128" />`

const inlineCode = `<h3>Loading <ItSkeleton width="6rem" height="0.75em" /></h3>`

const staticCode = `<ItSkeleton block :animated="false" width="60%" height="1rem" />`
</script>

<template>
  <DemoBlock
    title="Skeleton shapes"
    description="ItSkeleton renders a decorative loading placeholder on a span, valid inside headings, paragraphs, buttons and labels where a div would break the content model. Width and height accept CSS lengths or numbers treated as pixels. The root carries aria-hidden=true, so announce the loading state on the surrounding region."
  >
    <DemoExample
      label="Text line"
      note="A block skeleton sized like a line of body text"
      :code="textCode"
      fill
    >
      <ItSkeleton block width="70%" height="1rem" />
    </DemoExample>
    <DemoExample
      label="Circle"
      note="circle uses --it-radius-full; give it equal width and height"
      :code="circleCode"
    >
      <ItSkeleton circle width="3rem" height="3rem" />
    </DemoExample>
    <DemoExample
      label="Media block"
      note="Numbers become pixels, useful for image and card placeholders"
      :code="blockCode"
      fill
    >
      <ItSkeleton block :width="240" :height="128" />
    </DemoExample>
    <DemoExample
      label="Inline in a heading"
      note="The span base stays valid inside phrasing content where a div would break it"
      :code="inlineCode"
      fill
    >
      <h3>Loading <ItSkeleton width="6rem" height="0.75em" /></h3>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Animation"
    description="The shimmer sweeps across the placeholder by default. Set animated to false for a static placeholder, and prefers-reduced-motion also removes the sweep automatically."
  >
    <DemoExample
      label="Static"
      note="animated false keeps the base block without the moving highlight"
      :code="staticCode"
      fill
    >
      <ItSkeleton block :animated="false" width="60%" height="1rem" />
    </DemoExample>
  </DemoBlock>
</template>
