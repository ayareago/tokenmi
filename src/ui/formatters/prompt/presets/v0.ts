import type { PresetConfig } from './types';

export const v0Preset: PresetConfig = {
  id:          'v0',
  label:       'v0 (Vercel)',
  description: 'Formatted as a v0 system prompt block.',
  fileHeader: [
    `You are building a UI component using this design system.`,
    ``,
    `RULES:`,
    `- Use ONLY the colors, font sizes, spacing, and radius values defined below`,
    `- Do NOT invent values not in this system`,
    `- Reference CSS custom properties or Tailwind classes derived from these tokens`,
    `- Prefer --css-variable syntax when outputting inline styles`,
    `- When asked for a component, always apply the typography and spacing scale`,
    ``,
    `<design-system>`,
  ].join('\n'),
  fileFooter:   `</design-system>`,
  sectionOrder: ['colors', 'typography', 'spacing', 'radius', 'shadows', 'components'],
  instructions: '',
  tokenNaming:  'css-var',
  filename:     'v0-design-system',
  extension:    'md',
};
