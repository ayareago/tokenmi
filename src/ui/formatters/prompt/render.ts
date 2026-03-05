import type { DesignSystem, TokenCategory, FormatterResult } from '../../../shared/types';
import type { Preset } from '../../store';
import { PRESETS }     from './presets';
import type { PresetConfig } from './presets/types';
import {
  renderColors,
  renderTypography,
  renderSpacing,
  renderRadius,
  renderShadows,
  renderComponents,
} from './sections';

export function renderPromptContext(ds: DesignSystem, preset: Preset): FormatterResult {
  const config   = PRESETS[preset];
  const sections = renderSections(ds, config);

  const header = config.fileHeader
    .replace(/{{FILENAME}}/g, ds.meta.figmaFileName)
    .replace(/{{DATE}}/g,     new Date(ds.meta.exportedAt).toLocaleDateString());

  const content = [header, sections, config.fileFooter]
    .filter(Boolean)
    .join('\n');

  return {
    content,
    filename: `${config.filename}.${config.extension}`,
    mimeType: 'text/markdown',
    valid:    content.length > 50,
  };
}

function renderSections(ds: DesignSystem, config: PresetConfig): string {
  return config.sectionOrder
    .map((section) => renderSection(ds, section, config))
    .filter(Boolean)
    .join('\n\n');
}

function renderSection(
  ds: DesignSystem,
  section: TokenCategory,
  config: PresetConfig,
): string {
  switch (section) {
    case 'colors':     return renderColors(ds.colors, config);
    case 'typography': return renderTypography(ds.typography, config);
    case 'spacing':    return renderSpacing(ds.spacing, config);
    case 'radius':     return renderRadius(ds.radius, config);
    case 'shadows':    return renderShadows(ds.shadows, config);
    case 'components': return renderComponents(ds.components, config);
    default:           return '';
  }
}
