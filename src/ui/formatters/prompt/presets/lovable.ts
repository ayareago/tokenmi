import type { PresetConfig } from './types';

export const lovablePreset: PresetConfig = {
  id:          'lovable',
  label:       'Lovable',
  description: 'Formatted as a Lovable knowledge file.',
  fileHeader: [
    `---`,
    `knowledge: design-system`,
    `version: 1.0`,
    `source: figma`,
    `filename: {{FILENAME}}`,
    `exported: {{DATE}}`,
    `---`,
    ``,
    `# Design System Knowledge`,
    ``,
    `> This file defines the design system for this project.`,
    `> Always reference these tokens when generating or editing UI.`,
    `> Never use hardcoded hex values — always use the token names below.`,
    ``,
  ].join('\n'),
  fileFooter:   '',
  sectionOrder: ['colors', 'typography', 'spacing', 'radius', 'shadows', 'components'],
  instructions: '',
  tokenNaming:  'css-var',
  filename:     'design-system.knowledge',
  extension:    'md',
};
