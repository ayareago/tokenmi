import type { Preset } from '../../../store';
import type { TokenCategory } from '../../../../shared/types';

export interface PresetConfig {
  id:          Preset;
  label:       string;
  description: string;

  fileHeader:   string;
  fileFooter:   string;
  sectionOrder: TokenCategory[];
  instructions: string;
  tokenNaming:  'css-var' | 'camel-case' | 'kebab-case' | 'original';
  filename:     string;
  extension:    'md' | 'txt' | 'mdx';
}
