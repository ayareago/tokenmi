import type { DesignSystem } from '../shared/types';
import type { ExtractionStage } from '../shared/messages';
import { PLUGIN_VERSION } from '../shared/constants';
import { WarningStore } from './warnings';
import { extractColors }     from './extractor/colors';
import { extractTypography } from './extractor/typography';
import { extractSpacing }    from './extractor/spacing';
import { extractRadius }     from './extractor/radius';
import { extractShadows }    from './extractor/shadows';
import { extractOpacity }    from './extractor/opacity';
import { extractVariables }  from './extractor/variables';
import { extractComponents } from './extractor/components';

export async function assemble(spacingFrameId?: string): Promise<DesignSystem> {
  WarningStore.clear();

  // Parallel extractors — all independent of each other
  const [colors, typography, shadows, components, variables] = await Promise.all([
    safeExtract('colors',     extractColors),
    safeExtract('typography', extractTypography),
    safeExtract('shadows',    extractShadows),
    safeExtract('components', extractComponents),
    safeExtract('variables',  extractVariables),
  ]);

  // Sequential — spacing needs user input, radius is sync
  const spacing = spacingFrameId
    ? await safeExtract('spacing', () => extractSpacing(spacingFrameId))
    : [];

  const radius  = await safeExtract('radius',  extractRadius);
  const opacity = await safeExtract('opacity', extractOpacity);

  figma.ui.postMessage({ type: 'DETECTION_PROGRESS', payload: { stage: 'assembly', count: 0 } });

  return {
    meta: {
      figmaFileName: figma.root.name,
      figmaFileKey:  figma.fileKey ?? 'unknown',
      exportedAt:    new Date().toISOString(),
      pluginVersion: PLUGIN_VERSION,
      hasVariables:  variables.length > 0,
    },
    colors,
    typography,
    spacing,
    radius,
    shadows,
    opacity,
    components,
    variables,
    warnings: WarningStore.getAll(),
  };
}

async function safeExtract<T>(
  stage: ExtractionStage,
  fn: () => T | Promise<T>,
): Promise<T extends unknown[] ? T : T[]> {
  try {
    figma.ui.postMessage({ type: 'DETECTION_PROGRESS', payload: { stage, count: 0 } });
    const result = await fn();
    return result as T extends unknown[] ? T : T[];
  } catch (e) {
    WarningStore.add({
      tokenName: stage,
      category:  stage,
      severity:  'error',
      message:   (e as Error).message,
    });
    return [] as unknown as T extends unknown[] ? T : T[];
  }
}
