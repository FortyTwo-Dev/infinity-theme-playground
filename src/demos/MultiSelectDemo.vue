<script setup lang="ts">
import { computed, ref } from 'vue'
import { ItField, ItMultiSelect } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

type TagVariant = 'accent' | 'neutral' | 'success' | 'warning' | 'danger' | 'info'

const skillOptions = ['TypeScript', 'Vue', 'CSS', 'Accessibility', 'Testing', 'Design systems']
const languageOptions = ['English', 'French', 'Spanish', 'German', 'Italian', 'Japanese']

const tagVariants: { value: TagVariant; label: string; note: string }[] = [
  { value: 'accent', label: 'Accent', note: 'Default brand accent tint' },
  { value: 'neutral', label: 'Neutral', note: 'Quiet foreground tint without status meaning' },
  { value: 'success', label: 'Success', note: 'Positive or completed selection' },
  { value: 'warning', label: 'Warning', note: 'Selection needing attention' },
  { value: 'danger', label: 'Danger', note: 'Failed or critical selection' },
  { value: 'info', label: 'Info', note: 'Informational selection' },
]

const tagSelections = ref<Record<TagVariant, string[]>>({
  accent: ['Vue', 'CSS'],
  neutral: ['Vue', 'CSS'],
  success: ['Vue', 'CSS'],
  warning: ['Vue', 'CSS'],
  danger: ['Vue', 'CSS'],
  info: ['Vue', 'CSS'],
})

function tagVariantCode(variant: TagVariant) {
  return `<ItMultiSelect
  v-model="skills"
  label="Skills"
  :options="options"
  tag-variant="${variant}"
/>`
}

const skills = ref<string[]>(['Vue', 'CSS'])
const limited = ref<string[]>(['Vue'])
const languages = ref<string[]>([])
const locked = ref<string[]>(['Vue'])
const invalidSkills = ref<string[]>([])
const primarySkills = ref<string[]>(['TypeScript'])

const skillsNote = computed(() => `Selected: ${skills.value.join(', ') || 'none'}`)
const limitedNote = computed(
  () => `Selected: ${limited.value.length} of 3 (min 1)`,
)

const basicCode = `<ItMultiSelect
  v-model="skills"
  label="Skills"
  :options="options"
  placeholder="Add skills"
/>`

const limitedCode = `<ItMultiSelect
  v-model="limited"
  label="Skills (1 to 3)"
  :options="options"
  :min="1"
  :max="3"
  placeholder="Choose 1 to 3 skills"
/>`

const emptyCode = `<ItMultiSelect
  v-model="languages"
  label="Languages"
  :options="languageOptions"
  placeholder="Select languages"
/>`

const disabledCode = `<ItMultiSelect
  :model-value="['Vue']"
  label="Skills"
  :options="options"
  disabled
/>`

const invalidCode = `<ItField label="Skills" html-for="skills" error="Select at least one skill.">
  <ItMultiSelect
    id="skills"
    v-model="skills"
    :options="options"
    invalid
    describedby="skills-error"
  />
</ItField>`

const primaryCode = `<ItMultiSelect
  v-model="skills"
  label="Skills"
  :options="options"
  size="sm"
  variant="primary"
/>`
</script>

<template>
  <DemoBlock
    title="Selection and tags"
    description="ItMultiSelect renders an input-style box with removable tags and a toggle button, bound to a string array v-model. Clicking an option toggles it and keeps the list open; Arrow keys, Home, End, Enter, Space and Escape drive the same listbox from the trigger button. Typing letters runs prefix type-ahead over enabled options, and Backspace removes the last tag while above min. min and max bound the number of selected values, and the option and empty slots customise the list content."
  >
    <DemoExample label="Selected tags" :note="skillsNote" :code="basicCode" fill>
      <div class="demo-form">
        <ItMultiSelect
          v-model="skills"
          label="Skills"
          :options="skillOptions"
          placeholder="Add skills"
        />
      </div>
    </DemoExample>
    <DemoExample
      label="Minimum and maximum"
      :note="limitedNote"
      :code="limitedCode"
      fill
    >
      <div class="demo-form">
        <ItMultiSelect
          v-model="limited"
          label="Skills (1 to 3)"
          :options="skillOptions"
          :min="1"
          :max="3"
          placeholder="Choose 1 to 3 skills"
        />
      </div>
    </DemoExample>
    <DemoExample
      label="Empty selection"
      note="Placeholder shows until the first tag is added"
      :code="emptyCode"
      fill
    >
      <div class="demo-form">
        <ItMultiSelect
          v-model="languages"
          label="Languages"
          :options="languageOptions"
          placeholder="Select languages"
        />
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="The toggle and remove buttons are locked"
      :code="disabledCode"
      fill
    >
      <div class="demo-form">
        <ItMultiSelect
          :model-value="locked"
          label="Skills"
          :options="skillOptions"
          disabled
        />
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Tag colors"
    description="tagVariant colours the selected tags with the accent, neutral or a semantic status tint. Background, border and text follow the status tokens, so both colour modes stay readable."
  >
    <DemoExample
      v-for="variant in tagVariants"
      :key="variant.value"
      :label="variant.label"
      :note="variant.note"
      :code="tagVariantCode(variant.value)"
      fill
    >
      <div class="demo-form">
        <ItMultiSelect
          v-model="tagSelections[variant.value]"
          label="Skills"
          :options="skillOptions"
          :tag-variant="variant.value"
        />
      </div>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Validation, sizes and variants"
    description="The box reuses the input family classes for size, primary variant and invalid state, while the shared listbox contract styles the popup."
  >
    <DemoExample
      label="Invalid"
      note="The trigger carries aria-invalid and the field error describes it"
      :code="invalidCode"
      fill
    >
      <div class="demo-form">
        <ItField
          label="Skills"
          html-for="demo-multiselect-invalid"
          error="Select at least one skill."
        >
          <ItMultiSelect
            id="demo-multiselect-invalid"
            v-model="invalidSkills"
            :options="skillOptions"
            invalid
            describedby="demo-multiselect-invalid-error"
          />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Small primary"
      note="Compact box with the accent border"
      :code="primaryCode"
      fill
    >
      <div class="demo-form">
        <ItMultiSelect
          v-model="primarySkills"
          label="Skills"
          :options="skillOptions"
          size="sm"
          variant="primary"
        />
      </div>
    </DemoExample>
  </DemoBlock>
</template>
