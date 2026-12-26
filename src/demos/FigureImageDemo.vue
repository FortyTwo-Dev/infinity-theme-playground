<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const figureCode = `<figure>
  <img
    src="/element-figure.svg"
    alt="Abstract landscape with hills and a sun"
  />
  <figcaption>Figure: a fluid image with a muted caption.</figcaption>
</figure>`

const avatarCode = `<img
  class="it-img it-img-round"
  src="/element-avatar.svg"
  alt="Illustrated profile avatar"
  width="96"
  height="96"
/>`
</script>

<template>
  <DemoBlock
    title="Figure and image"
    description="A figure stacks its image and caption with a small gap and carries no outer margin. Images are fluid by default, and the it-img-* helpers add fluid width, object fit and a round crop."
  >
    <DemoExample
      label="Figure and caption"
      note="Fluid image with a muted figcaption below"
      :code="figureCode"
      lang="html"
      fill
    >
      <figure>
        <img src="/element-figure.svg" alt="Abstract landscape with hills and a sun" />
        <figcaption>Figure: a fluid image with a muted caption.</figcaption>
      </figure>
    </DemoExample>
    <DemoExample
      label="Round avatar"
      note="it-img-round uses --it-radius-full; it-img keeps the image fluid"
      :code="avatarCode"
      lang="html"
    >
      <img
        class="it-img it-img-round"
        src="/element-avatar.svg"
        alt="Illustrated profile avatar"
        width="96"
        height="96"
      />
    </DemoExample>
  </DemoBlock>
</template>
