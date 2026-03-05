import type { PresetConfig } from './types';

export const boltPreset: PresetConfig = {
  id:          'bolt',
  label:       'Bolt (StackBlitz)',
  description: 'Formatted as a Bolt .context.md file.',
  fileHeader: [
    `<!-- .context.md -->`,
    `<!-- Bolt will use this file as persistent design system context -->`,
    ``,
    `# Project Design System`,
    ``,
    `**Source:** {{FILENAME}} (Figma)  `,
    `**Exported:** {{DATE}}`,
    ``,
    `Reference these tokens in all generated components. Do not deviate from this system.`,
    ``,
  ].join('\n'),
  fileFooter:   `\n<!-- End of design system context -->`,
  sectionOrder: ['colors', 'typography', 'spacing', 'components', 'radius', 'shadows'],
  instructions: '',
  tokenNaming:  'css-var',
  filename:     '.context',
  extension:    'md',
};
