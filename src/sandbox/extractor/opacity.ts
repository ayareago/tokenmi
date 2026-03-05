import type { OpacityToken } from '../../shared/types';

const OPACITY_PATTERN = /^(opacity|alpha|transparency)/i;

/**
 * Opacity is not a native Figma style — we infer it by scanning
 * for components whose names match common opacity naming conventions.
 */
export function extractOpacity(): OpacityToken[] {
  const seen   = new Set<number>();
  const tokens: OpacityToken[] = [];

  for (const component of figma.root.findAllWithCriteria({ types: ['COMPONENT'] })) {
    if (!OPACITY_PATTERN.test(component.name)) continue;

    const opacity = (component as ComponentNode).opacity;
    if (typeof opacity !== 'number') continue;
    if (opacity === 1) continue; // skip fully opaque — not useful as a token

    if (!seen.has(opacity)) {
      seen.add(opacity);
      tokens.push({
        name:    component.name,
        figmaId: component.id,
        value:   opacity,
      });
    }
  }

  return tokens.sort((a, b) => a.value - b.value);
}
