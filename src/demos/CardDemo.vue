<script setup lang="ts">
import { ItButton } from '@infinitylib/infinity-theme-vue'
import { ItCard, ItCardActions, ItCardBody, ItCardTitle } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const cardCode = `<ItCard border>
  <ItCardBody>
    <ItCardTitle as="h3">Project settings</ItCardTitle>
    <p>Manage who can access this project and what they can change.</p>
    <ItCardActions>
      <ItButton variant="ghost" size="sm">Cancel</ItButton>
      <ItButton size="sm">Save</ItButton>
    </ItCardActions>
  </ItCardBody>
</ItCard>`

const compactCode = `<ItCard border>
  <ItCardBody size="sm">
    <ItCardTitle as="h3" size="sm">Storage used</ItCardTitle>
    <p class="it-small">2.4 GB of 10 GB</p>
  </ItCardBody>
</ItCard>`

const largeCode = `<ItCard>
  <ItCardBody size="lg">
    <ItCardTitle as="h3" size="lg">Invoice #1042</ItCardTitle>
    <p class="it-small it-muted">Due on 30 June, issued on 1 June.</p>
    <ItCardActions justify="between">
      <ItButton variant="secondary" size="sm">Details</ItButton>
      <ItButton size="sm">Pay invoice</ItButton>
    </ItCardActions>
  </ItCardBody>
</ItCard>`

const centeredCode = `<ItCard border>
  <ItCardBody>
    <ItCardTitle as="h3" size="sm">No notifications</ItCardTitle>
    <p class="it-small it-muted">You are all caught up.</p>
    <ItCardActions justify="center">
      <ItButton variant="secondary" size="sm">Refresh</ItButton>
    </ItCardActions>
  </ItCardBody>
</ItCard>`
</script>

<template>
  <DemoBlock
    title="Bordered card"
    description="Compose a card from ItCard, ItCardBody, ItCardTitle and ItCardActions. The border prop draws the frame, and without it the card sits flat on the page surface."
  >
    <DemoExample
      label="Card with actions"
      note="Title, body text and a right aligned action row"
      :code="cardCode"
      fill
    >
      <ItCard border>
        <ItCardBody>
          <ItCardTitle as="h3">Project settings</ItCardTitle>
          <p>Manage who can access this project and what they can change.</p>
          <ItCardActions>
            <ItButton variant="ghost" size="sm">Cancel</ItButton>
            <ItButton size="sm">Save</ItButton>
          </ItCardActions>
        </ItCardBody>
      </ItCard>
    </DemoExample>
    <DemoExample
      label="Compact body"
      note="Body padding reduced to sm for dense layouts"
      :code="compactCode"
      fill
    >
      <ItCard border class="demo-card-flat">
        <ItCardBody size="sm">
          <ItCardTitle as="h3" size="sm">Storage used</ItCardTitle>
          <p class="it-small">2.4 GB of 10 GB</p>
        </ItCardBody>
      </ItCard>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Body sizes and action alignment"
    description="ItCardBody accepts sm, md and lg padding. ItCardActions accepts start, center, end (the default) and between, which is useful when a secondary action sits apart from the main one."
  >
    <DemoExample
      label="Large body"
      note="Wider padding for prominent cards, with actions aligned between"
      :code="largeCode"
      fill
    >
      <ItCard class="demo-card-flat">
        <ItCardBody size="lg">
          <ItCardTitle as="h3" size="lg">Invoice #1042</ItCardTitle>
          <p class="it-small it-muted">Due on 30 June, issued on 1 June.</p>
          <ItCardActions justify="between">
            <ItButton variant="secondary" size="sm">Details</ItButton>
            <ItButton size="sm">Pay invoice</ItButton>
          </ItCardActions>
        </ItCardBody>
      </ItCard>
    </DemoExample>
    <DemoExample
      label="Centered actions"
      note="Useful for short empty states or confirmations"
      :code="centeredCode"
      fill
    >
      <ItCard border>
        <ItCardBody class="demo-card-center">
          <ItCardTitle as="h3" size="sm">No notifications</ItCardTitle>
          <p class="it-small it-muted">You are all caught up.</p>
          <ItCardActions justify="center">
            <ItButton variant="secondary" size="sm">Refresh</ItButton>
          </ItCardActions>
        </ItCardBody>
      </ItCard>
    </DemoExample>
  </DemoBlock>
</template>

<style scoped>
.demo-card-flat {
  inline-size: 100%;
}

.demo-card-center {
  text-align: center;
}
</style>
