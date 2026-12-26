import type { ThemeRegistrationRaw } from 'shiki'

/**
 * The syntax theme follows the page palette: every colour is a CSS variable
 * resolved when the highlighted HTML is rendered, so one theme serves the
 * light and the dark mode without a second stylesheet.
 */
export const CODE_THEME_NAME = 'infinity-theme-playground'

export const CODE_THEME: ThemeRegistrationRaw = {
  name: CODE_THEME_NAME,
  type: 'dark',
  settings: [
    { settings: { foreground: 'var(--it-fg)' } },
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: 'var(--it-code-comment)', fontStyle: 'italic' },
    },
    {
      scope: [
        'keyword',
        'keyword.control',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.operator.new',
      ],
      settings: { foreground: 'var(--it-code-keyword)' },
    },
    {
      scope: ['string', 'string.quoted', 'string.template', 'string.regexp'],
      settings: { foreground: 'var(--it-code-string)' },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.character'],
      settings: { foreground: 'var(--it-code-number)' },
    },
    {
      scope: ['entity.name.function', 'support.function', 'meta.function-call'],
      settings: { foreground: 'var(--it-code-function)' },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'support.type',
        'support.class',
        'variable.language',
      ],
      settings: { foreground: 'var(--it-code-type)' },
    },
    {
      scope: ['entity.name.tag'],
      settings: { foreground: 'var(--it-code-tag)' },
    },
    {
      scope: ['entity.other.attribute-name'],
      settings: { foreground: 'var(--it-code-attribute)' },
    },
    {
      scope: ['keyword.operator', 'punctuation.accessor'],
      settings: { foreground: 'var(--it-code-operator)' },
    },
    {
      scope: ['punctuation', 'meta.brace'],
      settings: { foreground: 'var(--it-code-punctuation)' },
    },
    {
      scope: ['invalid', 'invalid.illegal'],
      settings: { foreground: 'var(--it-danger)', fontStyle: 'underline' },
    },
  ],
}
