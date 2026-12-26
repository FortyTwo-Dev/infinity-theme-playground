<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const linkCode = `<a href="#">Read the installation guide</a>`

const accentCode = `<a class="it-link-accent" href="#">Browse components</a>`

const navCode = `<a class="it-nav-link" href="#" aria-current="page">Components</a>`
</script>

<template>
  <DemoBlock
    title="Links"
    description="Plain links keep the foreground colour and reveal the accent on hover. The it-link-accent helper follows the same colour rule, and it-nav-link turns a link into a compact navigation item with an active state."
  >
    <DemoExample
      label="Default link"
      note="Foreground colour with an accent hover underline"
      :code="linkCode"
      lang="html"
      fill
    >
      <a href="#" @click.prevent>Read the installation guide</a>
    </DemoExample>
    <DemoExample
      label="Accent helper"
      note="it-link-accent keeps the accent hover underline helper"
      :code="accentCode"
      lang="html"
      fill
    >
      <a class="it-link-accent" href="#" @click.prevent>Browse components</a>
    </DemoExample>
    <DemoExample
      label="Active navigation link"
      note="it-nav-link with aria-current=page marks the current page"
      :code="navCode"
      lang="html"
    >
      <a class="it-nav-link" href="#" aria-current="page" @click.prevent>Components</a>
    </DemoExample>
  </DemoBlock>
</template>
