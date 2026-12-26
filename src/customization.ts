export interface CustomizationSection {
  title: string
  paragraphs: string[]
  code?: string
  lang?: string
}

export interface CustomizationTopic {
  id: 'overview' | 'colors' | 'typography' | 'layers' | 'skins'
  label: string
  title: string
  summary: string
  sections: CustomizationSection[]
}

export const CUSTOMIZATION_TOPICS: CustomizationTopic[] = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Customization',
    summary:
      'Infinity Theme is CSS-first: every colour, typeface and component value flows from tokens and cascade layers that the application can rebind in its own stylesheet.',
    sections: [
      {
        title: 'How customization works',
        paragraphs: [
          'Import the theme stylesheet before your own stylesheet, then override tokens in the later one. A plain :root block wins by source order because it is declared after the package, and every component follows through the token cascade.',
          'Brand decisions stay in the application: the theme ships a neutral accent placeholder, status hues and a neutral system font stack, and never a brand colour, brand typeface or brand asset.',
        ],
        code: `import '@infinitylib/infinity-theme'
import './styles/app.css'`,
        lang: 'typescript',
      },
      {
        title: 'A minimal brand layer',
        paragraphs: [
          'The accent pair is the first binding most applications change. Pair the accent with a foreground colour that stays readable on it; a bright accent usually needs dark foreground ink.',
        ],
        code: `:root {
  --it-accent: #ffdf00;
  --it-accent-fg: #000000;
  --it-font-sans: 'My Brand', ui-sans-serif, system-ui, sans-serif;
}`,
        lang: 'css',
      },
    ],
  },
  {
    id: 'colors',
    label: 'Colors',
    title: 'Colors and tokens',
    summary:
      'Semantic tokens describe intent, and components derive their colours from them. Rebinding the semantic tokens updates every component that consumes them.',
    sections: [
      {
        title: 'Semantic tokens',
        paragraphs: [
          'Page surfaces use --it-bg and --it-fg; raised controls such as inputs and cards use --it-surface and --it-surface-fg; --it-muted and --it-border cover secondary text, placeholders and separators.',
          'The accent is bound by --it-accent and --it-accent-fg. Status hues use --it-danger, --it-success, --it-warning and --it-info with their matching -fg pairs, and the focus ring reads --it-focus-ring.',
          'Set the same tokens under [data-theme=\'dark\'] when a brand needs a different dark palette. The default dark theme only overrides the neutral base tokens.',
        ],
        code: `:root {
  --it-accent: #ffdf00;
  --it-accent-fg: #000000;
  --it-focus-ring: var(--it-accent);
}

[data-theme='dark'] {
  --it-bg: oklch(18% 0 0);
  --it-fg: oklch(99% 0 0);
  --it-surface: oklch(24% 0 0);
  --it-border: oklch(35% 0 0);
}`,
        lang: 'css',
      },
      {
        title: 'Status pairs',
        paragraphs: [
          'Each status hue has a paired foreground token. Check contrast for text placed on the status fill whenever you rebind a hue: the default theme pairs its bright status colours with dark ink so small labels such as badges stay readable.',
          'The semantic status tokens feed alerts, badges, progress bars and any component that names a status role, so changing them once updates all of those families.',
        ],
        code: `:root {
  --it-success: oklch(79% 0.209 151.711);
  --it-success-fg: oklch(37% 0.077 168.94);
  --it-danger: oklch(70% 0.191 22.216);
  --it-danger-fg: oklch(27% 0.105 12.094);
}`,
        lang: 'css',
      },
    ],
  },
  {
    id: 'typography',
    label: 'Typography',
    title: 'Typography',
    summary:
      'The library ships no typeface, no font file and no @font-face rule. It defaults to a neutral system stack and lets the application own its font.',
    sections: [
      {
        title: 'Brand font',
        paragraphs: [
          'Load the font in the application stylesheet, then bind --it-font-sans after the theme import. Headings, body text, buttons and fields all inherit the new stack.',
        ],
        code: `@font-face {
  font-family: 'My Brand';
  src: url('./my-brand.woff2') format('woff2');
  font-display: swap;
}

:root {
  --it-font-sans: 'My Brand', ui-sans-serif, system-ui, sans-serif;
}`,
        lang: 'css',
      },
      {
        title: 'Monospace text',
        paragraphs: [
          'Code, keyboard keys and preformatted blocks read --it-font-mono. Bind it when the brand ships a dedicated monospace face.',
        ],
        code: `:root {
  --it-font-mono: 'My Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}`,
        lang: 'css',
      },
      {
        title: 'Vertical rhythm',
        paragraphs: [
          'Typography elements carry no vertical margin: headings, paragraphs, blockquotes, figures, rules and preformatted blocks all reset their margin to zero. The layout owns the spacing so a paragraph inside a card, alert or disclosure never pushes against the component frame.',
          'Space blocks with gap on a flex or grid section, or with padding on a page section. Composed components already provide their own gaps, and the structural tokens --it-stack-gap and --it-section-gap keep the rhythm shared with the rest of the application.',
        ],
        code: `.article {
  display: flex;
  flex-direction: column;
  gap: var(--it-stack-gap);
}

.page-section {
  padding-block: var(--it-section-gap);
}`,
        lang: 'css',
      },
    ],
  },
  {
    id: 'layers',
    label: 'Cascade layers',
    title: 'Cascade layers',
    summary:
      'Theme styles live in four cascade layers: it.tokens, it.base, it.variants and it.overrides. Declaring the order once keeps application styles predictable.',
    sections: [
      {
        title: 'Layer order',
        paragraphs: [
          'The theme declares its own order when it is imported. When the application also declares layers, the first @layer statement wins, so declare the full order once before importing anything else.',
        ],
        code: `@layer it.tokens, it.base, it.variants, it.overrides;`,
        lang: 'css',
      },
      {
        title: 'Tailwind CSS bridge',
        paragraphs: [
          'In a Tailwind CSS project, declare the combined order before importing Tailwind. Tailwind utilities and components then sit above the theme variants while it.overrides stays the last word.',
          'Optionally bridge Tailwind semantic colour names to the theme tokens in the @theme block.',
        ],
        code: `@layer theme, base, it.tokens, it.base, it.variants, components, utilities, it.overrides;

@import 'tailwindcss';
@import '@infinitylib/infinity-theme';

@theme {
  --color-background: var(--it-bg);
  --color-foreground: var(--it-fg);
  --color-primary: var(--it-accent);
  --color-border: var(--it-border);
  --radius-sm: var(--it-radius);
  --radius-md: var(--it-radius);
  --radius-lg: var(--it-radius);
}`,
        lang: 'css',
      },
      {
        title: 'Custom themes',
        paragraphs: [
          'A theme is a named bundle of token bindings selected by data-theme. Scope a custom theme on :root[data-theme=\'...\'] so it outranks the library default bindings on specificity, whatever the declaration order.',
          'A complete custom theme binds the neutral base tokens: bg, fg, surface, surface-fg, muted, border, the disabled ramp and color-scheme. An incomplete theme degrades silently on omitted tokens.',
        ],
        code: `@layer it.tokens {
  :root[data-theme='midnight'] {
    color-scheme: dark;
    --it-bg: oklch(16% 0.03 265);
    --it-fg: oklch(96% 0.01 265);
    --it-surface: oklch(22% 0.03 265);
    --it-surface-fg: var(--it-fg);
    --it-muted: oklch(70% 0.02 265);
    --it-border: oklch(34% 0.04 265);
  }
}`,
        lang: 'css',
      },
    ],
  },
  {
    id: 'skins',
    label: 'Skins and contracts',
    title: 'Skins and contracts',
    summary:
      'High-variance families split into a contract, which holds structure and knobs, and a skin, which binds those knobs to tokens. A rebrand edits the skin only.',
    sections: [
      {
        title: 'How the split works',
        paragraphs: [
          'For example, in the button and input families, components/ holds the contract: layout, states and variant classes, where every design value is a --it-family-* knob. style/ holds the skin: each knob bound to a token or a derived value.',
          'Overriding the skin in the it.tokens layer changes the look without touching structure. Every knob consumed by a contract must be bound by its skin; an unbound knob degrades silently.',
        ],
        code: `@layer it.tokens {
  :where(.it-theme) {
    --it-button-bg: oklch(30% 0.04 250);
    --it-button-fg: oklch(98% 0.01 250);
    --it-button-border-color: oklch(45% 0.06 250);
    --it-button-radius: 0.5rem;
    --it-button-primary-bg: oklch(70% 0.14 230);
    --it-button-primary-fg: oklch(15% 0.02 250);
    --it-button-hover-opacity: 0.85;

    --it-input-bg: oklch(20% 0.03 250);
    --it-input-fg: oklch(98% 0.01 250);
    --it-input-border: oklch(45% 0.08 250);
    --it-input-radius: 0.5rem;
  }
}`,
        lang: 'css',
      },
      {
        title: 'Low-variance components',
        paragraphs: [
          'Families with few design values, such as headings, paragraphs, tables, steps and field wrappers, consume semantic tokens directly and have no skin file.',
          'Keep the two lists equal when a contract or a skin changes: the knob list of the contract is the documented surface of the family.',
        ],
      },
    ],
  },
]
