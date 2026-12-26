import type { Component } from 'vue'

import AccordionDemo from '@/demos/AccordionDemo.vue'
import AlertDemo from '@/demos/AlertDemo.vue'
import AvatarDemo from '@/demos/AvatarDemo.vue'
import BadgeDemo from '@/demos/BadgeDemo.vue'
import BlockquoteDemo from '@/demos/BlockquoteDemo.vue'
import ButtonDemo from '@/demos/ButtonDemo.vue'
import CardDemo from '@/demos/CardDemo.vue'
import CheckboxDemo from '@/demos/CheckboxDemo.vue'
import ChoiceGroupDemo from '@/demos/ChoiceGroupDemo.vue'
import CodeDemo from '@/demos/CodeDemo.vue'
import ComboboxDemo from '@/demos/ComboboxDemo.vue'
import ConfirmDialogDemo from '@/demos/ConfirmDialogDemo.vue'
import ContainerDemo from '@/demos/ContainerDemo.vue'
import CopyFieldDemo from '@/demos/CopyFieldDemo.vue'
import DialogDemo from '@/demos/DialogDemo.vue'
import DisclosureDemo from '@/demos/DisclosureDemo.vue'
import DotsDemo from '@/demos/DotsDemo.vue'
import ErrorBannerDemo from '@/demos/ErrorBannerDemo.vue'
import FieldDemo from '@/demos/FieldDemo.vue'
import FigureImageDemo from '@/demos/FigureImageDemo.vue'
import FileDropzoneDemo from '@/demos/FileDropzoneDemo.vue'
import FlexDemo from '@/demos/FlexDemo.vue'
import FooterDemo from '@/demos/FooterDemo.vue'
import GridDemo from '@/demos/GridDemo.vue'
import HeadingsDemo from '@/demos/HeadingsDemo.vue'
import InlineTextDemo from '@/demos/InlineTextDemo.vue'
import InputDemo from '@/demos/InputDemo.vue'
import KbdDemo from '@/demos/KbdDemo.vue'
import LabelFieldsetDemo from '@/demos/LabelFieldsetDemo.vue'
import LinkDemo from '@/demos/LinkDemo.vue'
import ListsDemo from '@/demos/ListsDemo.vue'
import MeterDemo from '@/demos/MeterDemo.vue'
import MultiSelectDemo from '@/demos/MultiSelectDemo.vue'
import NavbarDemo from '@/demos/NavbarDemo.vue'
import ParagraphDemo from '@/demos/ParagraphDemo.vue'
import PinInputDemo from '@/demos/PinInputDemo.vue'
import ProgressDemo from '@/demos/ProgressDemo.vue'
import RadioDemo from '@/demos/RadioDemo.vue'
import RangeDemo from '@/demos/RangeDemo.vue'
import RatingDemo from '@/demos/RatingDemo.vue'
import RuleDemo from '@/demos/RuleDemo.vue'
import SelectDemo from '@/demos/SelectDemo.vue'
import SidebarDemo from '@/demos/SidebarDemo.vue'
import SkeletonDemo from '@/demos/SkeletonDemo.vue'
import SpinnerDemo from '@/demos/SpinnerDemo.vue'
import StepsDemo from '@/demos/StepsDemo.vue'
import SwitchDemo from '@/demos/SwitchDemo.vue'
import TableDemo from '@/demos/TableDemo.vue'
import TextareaDemo from '@/demos/TextareaDemo.vue'
import ThemeToggleDemo from '@/demos/ThemeToggleDemo.vue'
import ToastDemo from '@/demos/ToastDemo.vue'

export type FamilyId =
  | 'elements'
  | 'actions'
  | 'forms'
  | 'display'
  | 'feedback'
  | 'navigation'
  | 'layout'
  | 'utilities'

export interface Family {
  id: FamilyId
  label: string
}

export type ComponentSource = 'lib' | 'app'

export interface CatalogEntry {
  id: string
  name: string
  /** Component export names shown under the page title. */
  tag: string
  family: FamilyId
  /** `lib` ships in the theme packages, `app` lives in src/components/it. */
  source: ComponentSource
  /** Package location override for base element entries shipped by the CSS theme. */
  location?: string
  summary: string
  demo: Component
}

export const FAMILIES: Family[] = [
  { id: 'elements', label: 'Elements' },
  { id: 'actions', label: 'Actions' },
  { id: 'forms', label: 'Forms' },
  { id: 'display', label: 'Display' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'layout', label: 'Layout' },
  { id: 'utilities', label: 'Utilities' },
]

export function familyLabel(id: FamilyId): string {
  return FAMILIES.find((family) => family.id === id)?.label ?? id
}

export const CATALOG: CatalogEntry[] = [
  {
    id: 'headings',
    name: 'Headings',
    tag: 'h1 · h2 · h3 · h4 · h5 · h6',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Editorial heading scale from h1 to h6, also available as it-h1 to it-h6 classes. Headings carry no vertical margin, so the layout owns the spacing.',
    demo: HeadingsDemo,
  },
  {
    id: 'paragraph',
    name: 'Paragraph',
    tag: 'p · .it-p',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Body paragraph with relaxed line height and no vertical margin by default. Both p and the it-p class share the style, and the layout spaces blocks with gap or padding.',
    demo: ParagraphDemo,
  },
  {
    id: 'link',
    name: 'Link',
    tag: 'a · .it-link-accent · .it-nav-link',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Inline link, accent link helper and navigation link with an active state. Plain links keep the foreground colour and reveal the accent on hover.',
    demo: LinkDemo,
  },
  {
    id: 'inline-text',
    name: 'Inline text',
    tag: 'strong · em · small · mark',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Bold, italic, small and highlighted inline text styled directly on native elements so inline semantics carry their own visual weight.',
    demo: InlineTextDemo,
  },
  {
    id: 'blockquote',
    name: 'Blockquote',
    tag: 'blockquote',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Quotation block with an accent rule on the start edge and muted text, with no vertical margin by default.',
    demo: BlockquoteDemo,
  },
  {
    id: 'code',
    name: 'Code',
    tag: 'code · kbd · samp · pre',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Inline code, keyboard keys, sample output and preformatted blocks sharing the monospace stack, surface tokens and framed pre block.',
    demo: CodeDemo,
  },
  {
    id: 'lists',
    name: 'Lists',
    tag: 'ul · ol',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Unordered and ordered lists with the outer margin reset and inline start padding kept for native markers.',
    demo: ListsDemo,
  },
  {
    id: 'table',
    name: 'Table',
    tag: 'table · th · td',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Native table with collapsed borders, surface header cells, compact cell padding and start aligned text.',
    demo: TableDemo,
  },
  {
    id: 'figure-image',
    name: 'Figure and image',
    tag: 'figure · figcaption · img',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Figure and caption with a small internal gap, plus image helpers for fluid, cover, contain and round rendering.',
    demo: FigureImageDemo,
  },
  {
    id: 'rule',
    name: 'Rule',
    tag: 'hr',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Horizontal rule drawn from the border token with no vertical margin, leaving the surrounding layout in charge of spacing.',
    demo: RuleDemo,
  },
  {
    id: 'label-fieldset',
    name: 'Label and fieldset',
    tag: 'label · fieldset · legend',
    family: 'elements',
    source: 'lib',
    location: '@infinitylib/infinity-theme',
    summary:
      'Native label, fieldset and legend styling with the it-fieldset-plain variant for groups that need structure without a frame.',
    demo: LabelFieldsetDemo,
  },
  {
    id: 'button',
    name: 'Button',
    tag: 'ItButton',
    family: 'actions',
    source: 'lib',
    summary:
      'Buttons trigger actions or choices. Variants set the weight of the action, sizes follow the control scale, and loading and disabled states block interaction.',
    demo: ButtonDemo,
  },
  {
    id: 'field',
    name: 'Field',
    tag: 'ItField',
    family: 'forms',
    source: 'lib',
    summary:
      'Wraps a form control with its label, hint, error message, optional hint slot and required or optional markers. It generates hint and error ids and exposes them to the control through scoped slot props.',
    demo: FieldDemo,
  },
  {
    id: 'input',
    name: 'Input',
    tag: 'ItInput · ItFileInput',
    family: 'forms',
    source: 'lib',
    summary:
      'Native text and file inputs with typed values, sizes, primary and invalid variants, disabled state, readonly and native constraint attributes, v-model for text and a change event carrying File objects. The native file picker keeps its browser text and gains a divider based on the input border.',
    demo: InputDemo,
  },
  {
    id: 'combobox',
    name: 'Combobox',
    tag: 'ItCombobox',
    family: 'forms',
    source: 'lib',
    summary:
      'Text input with role=combobox and a filtered listbox, keyboard navigation, aria-activedescendant, empty state and the shared input size, variant and invalid classes.',
    demo: ComboboxDemo,
  },
  {
    id: 'file-dropzone',
    name: 'FileDropzone',
    tag: 'ItFileDropzone',
    family: 'forms',
    source: 'lib',
    summary:
      'Drag-and-drop file area around a visually hidden native file input, with title, hint, selected file summary, accept, multiple, invalid and disabled states and a change event carrying File objects.',
    demo: FileDropzoneDemo,
  },
  {
    id: 'textarea',
    name: 'Textarea',
    tag: 'ItTextarea',
    family: 'forms',
    source: 'lib',
    summary:
      'Resizable multi-line text field with rows, maxlength, optional live character counter, sizes, primary and invalid variants and a disabled state.',
    demo: TextareaDemo,
  },
  {
    id: 'select',
    name: 'Select',
    tag: 'ItSelect · ItOption',
    family: 'forms',
    source: 'lib',
    summary:
      'Native select and its option component, with sizes, primary and invalid variants, disabled state and v-model.',
    demo: SelectDemo,
  },
  {
    id: 'multi-select',
    name: 'MultiSelect',
    tag: 'ItMultiSelect',
    family: 'forms',
    source: 'lib',
    summary:
      'Multi-select box with removable tags, toggle button, accessible listbox, keyboard navigation, min and max selection bounds, semantic tag colour variants, invalid and disabled states, and hidden inputs for form submission.',
    demo: MultiSelectDemo,
  },
  {
    id: 'pin-input',
    name: 'PinInput',
    tag: 'ItPinInput',
    family: 'forms',
    source: 'lib',
    summary:
      'Row of single-character PIN or OTP inputs with paste distribution, arrow and Backspace navigation, one-time-code autocomplete, sizes, variants, invalid and disabled states.',
    demo: PinInputDemo,
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    tag: 'ItCheckbox',
    family: 'forms',
    source: 'lib',
    summary: 'Native checkbox wrapped in its label, with a boolean v-model and a disabled state.',
    demo: CheckboxDemo,
  },
  {
    id: 'switch',
    name: 'Switch',
    tag: 'ItSwitch',
    family: 'forms',
    source: 'lib',
    summary:
      'Native checkbox styled as a switch with role=switch, boolean v-model, optional label, disabled state and three sizes.',
    demo: SwitchDemo,
  },
  {
    id: 'radio',
    name: 'Radio',
    tag: 'ItRadio',
    family: 'forms',
    source: 'lib',
    summary: 'Native radio wrapped in its label, grouped by name and bound to a string v-model.',
    demo: RadioDemo,
  },
  {
    id: 'choice-group',
    name: 'Choice group',
    tag: 'ItChoiceGroup · ItChoice',
    family: 'forms',
    source: 'lib',
    summary:
      'Radiogroup of choice labels sharing one name and string v-model, with configurable columns and rows, default selection, optional clearable deselection, group and option disabled states and a hidden native radio.',
    demo: ChoiceGroupDemo,
  },
  {
    id: 'rating',
    name: 'Rating',
    tag: 'ItRating',
    family: 'forms',
    source: 'lib',
    summary:
      'Radiogroup of star radios with a numeric v-model, configurable max, accent filled stars, accessible per-star labels and a disabled state.',
    demo: RatingDemo,
  },
  {
    id: 'range',
    name: 'Range',
    tag: 'ItRange',
    family: 'forms',
    source: 'lib',
    summary: 'Native range slider with numeric v-model, min, max, step and a disabled state.',
    demo: RangeDemo,
  },
  {
    id: 'card',
    name: 'Card',
    tag: 'ItCard · ItCardBody · ItCardTitle · ItCardActions',
    family: 'display',
    source: 'app',
    summary:
      'Composable surface made of a card, body, title and action row, with optional border, body sizes, title sizes and action alignment.',
    demo: CardDemo,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    tag: 'ItAvatar',
    family: 'display',
    source: 'lib',
    summary:
      'Image or initials avatar built on a native img or span, with sizes, circle and square shapes, accessible labels and a custom fallback slot.',
    demo: AvatarDemo,
  },
  {
    id: 'badge',
    name: 'Badge',
    tag: 'ItBadge',
    family: 'display',
    source: 'lib',
    summary:
      'Compact status label with semantic variants, soft and outline styles, two sizes and an optional remove button.',
    demo: BadgeDemo,
  },
  {
    id: 'dots',
    name: 'Dots',
    tag: 'ItDots',
    family: 'display',
    source: 'lib',
    summary:
      'Row of pulsing dots that grow and shrink in sequence on a span, with configurable count, left to right or right to left direction, optional colour fade, sizes, semantic colour variants and circle or square shapes.',
    demo: DotsDemo,
  },
  {
    id: 'kbd',
    name: 'Kbd',
    tag: 'ItKbd',
    family: 'display',
    source: 'lib',
    summary:
      'Keyboard keycap around the native kbd element, with sm, md and lg sizes and surface, border, radius and mono tokens.',
    demo: KbdDemo,
  },
  {
    id: 'progress',
    name: 'Progress',
    tag: 'ItProgress',
    family: 'display',
    source: 'lib',
    summary:
      'Native progress bar, determinate or indeterminate, with semantic colour variants and an accessible label.',
    demo: ProgressDemo,
  },
  {
    id: 'meter',
    name: 'Meter',
    tag: 'ItMeter',
    family: 'display',
    source: 'lib',
    summary:
      'Native meter gauge with value, min, max, low, high, optimum and an accessible label, styled by the meter track, radius and status tokens.',
    demo: MeterDemo,
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    tag: 'ItSkeleton',
    family: 'display',
    source: 'lib',
    summary:
      'Decorative loading placeholder built on a span, with width, height, circle, block, static and animation controls. Hidden from assistive technology and reduced-motion aware.',
    demo: SkeletonDemo,
  },
  {
    id: 'spinner',
    name: 'Spinner',
    tag: 'ItSpinner',
    family: 'display',
    source: 'lib',
    summary:
      'Rotating loading ring on a span with optional status label, three sizes, circle and square shapes, semantic colour variants and reduced-motion handling.',
    demo: SpinnerDemo,
  },
  {
    id: 'steps',
    name: 'Steps',
    tag: 'ItSteps',
    family: 'display',
    source: 'lib',
    summary:
      'Ordered list of steps that marks the current one with aria-current=step, horizontally or vertically.',
    demo: StepsDemo,
  },
  {
    id: 'disclosure',
    name: 'Disclosure',
    tag: 'ItDisclosure',
    family: 'display',
    source: 'lib',
    summary:
      'Native details and summary pair with a boolean v-model, a content slot and a chevron or plus and cross icon that can sit before or after the summary.',
    demo: DisclosureDemo,
  },
  {
    id: 'accordion',
    name: 'Accordion',
    tag: 'ItAccordion',
    family: 'display',
    source: 'app',
    summary:
      'Stacked disclosures in one frame, opening one panel at a time by default or several at once with multiple, with configurable icons and content from items or named slots.',
    demo: AccordionDemo,
  },
  {
    id: 'alert',
    name: 'Alert',
    tag: 'ItAlert',
    family: 'feedback',
    source: 'lib',
    summary:
      'Inline message box with status variants and an optional live region so messages shown later are announced.',
    demo: AlertDemo,
  },
  {
    id: 'dialog',
    name: 'Dialog',
    tag: 'ItDialog',
    family: 'feedback',
    source: 'app',
    summary:
      'Modal dialog built on the native dialog element, with position, persistence and a close event.',
    demo: DialogDemo,
  },
  {
    id: 'confirm-dialog',
    name: 'ConfirmDialog',
    tag: 'ItConfirmDialog',
    family: 'feedback',
    source: 'app',
    summary:
      'Confirmation prompt built on Dialog with confirm and cancel events, loading and error states.',
    demo: ConfirmDialogDemo,
  },
  {
    id: 'toast',
    name: 'Toast',
    tag: 'ItToast',
    family: 'feedback',
    source: 'app',
    summary:
      'Fixed notification region anchored to any horizontal and vertical edge; place an Alert inside.',
    demo: ToastDemo,
  },
  {
    id: 'error-banner',
    name: 'ErrorBanner',
    tag: 'ItErrorBanner',
    family: 'feedback',
    source: 'app',
    summary: 'Error message with a retry action, suited to failed requests.',
    demo: ErrorBannerDemo,
  },
  {
    id: 'navbar',
    name: 'Navbar',
    tag: 'ItNavbar',
    family: 'navigation',
    source: 'app',
    summary: 'Header bar with start, navigation and end slots, plus an optional sticky mode.',
    demo: NavbarDemo,
  },
  {
    id: 'sidebar',
    name: 'Sidebar',
    tag: 'ItSidebar',
    family: 'navigation',
    source: 'app',
    summary: 'Grouped side navigation with active item tracking and an optional mobile drawer.',
    demo: SidebarDemo,
  },
  {
    id: 'footer',
    name: 'Footer',
    tag: 'ItFooter',
    family: 'navigation',
    source: 'app',
    summary: 'Footer with a credit line and navigation links, both optional.',
    demo: FooterDemo,
  },
  {
    id: 'theme-toggle',
    name: 'ThemeToggle',
    tag: 'ItThemeToggle',
    family: 'navigation',
    source: 'app',
    summary: 'Icon button that flips a light or dark mode and exposes accessible labels.',
    demo: ThemeToggleDemo,
  },
  {
    id: 'container',
    name: 'Container',
    tag: 'LContainer',
    family: 'layout',
    source: 'app',
    summary: 'Centered layout container with max width sizes, fluid mode and inner padding.',
    demo: ContainerDemo,
  },
  {
    id: 'grid',
    name: 'Grid',
    tag: 'LGrid',
    family: 'layout',
    source: 'app',
    summary: 'CSS grid wrapper with fixed or automatic columns, breakpoint lists and gap sizes.',
    demo: GridDemo,
  },
  {
    id: 'flex',
    name: 'Flex',
    tag: 'LFlex',
    family: 'layout',
    source: 'app',
    summary:
      'Flexbox wrapper with direction, wrapping, alignment, justification, gaps and a full width mode.',
    demo: FlexDemo,
  },
  {
    id: 'copy-field',
    name: 'CopyField',
    tag: 'ItCopyField',
    family: 'utilities',
    source: 'app',
    summary: 'Monospace value with a copy button that confirms success or reports a failure.',
    demo: CopyFieldDemo,
  },
]

/** Presentation order of the future Infinity Theme Layout candidates. */
export const LAYOUT_ORDER = [
  'error-banner',
  'card',
  'accordion',
  'dialog',
  'confirm-dialog',
  'toast',
  'navbar',
  'sidebar',
  'footer',
  'theme-toggle',
  'container',
  'grid',
  'flex',
  'copy-field',
] as const

/** App components that belong to the future Infinity Theme Layout subsite. */
export const LAYOUT_ENTRIES: CatalogEntry[] = (() => {
  const entriesById = new Map(CATALOG.map((entry) => [entry.id, entry]))
  return LAYOUT_ORDER.flatMap((id) => {
    const entry = entriesById.get(id)
    return entry && entry.source === 'app' ? [entry] : []
  })
})()
