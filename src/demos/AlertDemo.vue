<script setup lang="ts">
import { ItAlert } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const alerts = [
  { variant: 'neutral', note: 'General note or context', message: 'This section is read-only.' },
  { variant: 'primary', note: 'Highlighted information', message: 'A new version is available.' },
  { variant: 'success', note: 'Action completed', message: 'Your changes have been saved.' },
  { variant: 'warning', note: 'Something needs attention', message: 'Your session expires in 5 minutes.' },
  { variant: 'danger', note: 'Error or failure', message: 'The request could not be completed.' },
  { variant: 'info', note: 'Neutral information', message: 'Scheduled maintenance starts at 02:00.' },
  { variant: 'ghost', note: 'Quiet inline notice', message: 'Last updated yesterday.' },
] as const

function alertCode(alert: (typeof alerts)[number]) {
  return `<ItAlert variant="${alert.variant}">${alert.message}</ItAlert>`
}

const iconTitleCode = `<ItAlert variant="success">
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>

  <div class="it-alert-body">
    <h4>Changes saved</h4>
    <p>Your profile is now visible to the team.</p>
  </div>
</ItAlert>`

const titleLinkCode = `<ItAlert variant="primary">
  <div class="it-alert-body">
    <h4>New version available</h4>
    <p>Reload the page to get the latest fixes and improvements.</p>
    <p><a href="#">See what changed</a></p>
  </div>
</ItAlert>`
</script>

<template>
  <DemoBlock
    title="Variants"
    description="Alerts use semantic status colours: neutral for general notes, primary for highlighted information, success, warning, danger and info for outcomes, and ghost for a quiet notice that stays in the flow."
  >
    <DemoExample
      v-for="alert in alerts"
      :key="alert.variant"
      :label="alert.variant"
      :note="alert.note"
      :code="alertCode(alert)"
      fill
    >
      <ItAlert :variant="alert.variant">{{ alert.message }}</ItAlert>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Title and content"
    description="The default slot accepts native markup. Place an icon as a sibling, then stack a heading and paragraphs inside it-alert-body; the body gap handles the rhythm while the element margins are reset. Links inside the alert inherit its foreground colour."
  >
    <DemoExample
      label="Icon, title and description"
      note="SVG icon, h4 and p stacked in it-alert-body"
      :code="iconTitleCode"
      fill
    >
      <ItAlert variant="success">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <div class="it-alert-body">
          <h4>Changes saved</h4>
          <p>Your profile is now visible to the team.</p>
        </div>
      </ItAlert>
    </DemoExample>
    <DemoExample
      label="Title, description and link"
      note="The link inherits the alert foreground instead of the page colour"
      :code="titleLinkCode"
      fill
    >
      <ItAlert variant="primary">
        <div class="it-alert-body">
          <h4>New version available</h4>
          <p>Reload the page to get the latest fixes and improvements.</p>
          <p><a href="#" @click.prevent>See what changed</a></p>
        </div>
      </ItAlert>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Live announcement"
    description="With live, the alert carries role=status so a message shown later is announced by screen readers. Keep alerts that are always present non-live to avoid repeating them on page load."
  >
    <DemoExample
      label="Live region"
      note="Carries role=status so the message is announced when it appears"
      code='<ItAlert variant="success" live>Your changes have been saved.</ItAlert>'
      fill
    >
      <ItAlert variant="success" live>Your changes have been saved.</ItAlert>
    </DemoExample>
  </DemoBlock>
</template>
