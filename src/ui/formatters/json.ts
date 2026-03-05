import type { DesignSystem, FormatterResult } from '../../shared/types';
import { tokenNameToPath, deepSet } from '../../shared/utils';

export function formatJSON(ds: DesignSystem): FormatterResult {
  const tokens: Record<string, unknown> = {};

  if (ds.colors.length) {
    tokens['color'] = {};
    for (const c of ds.colors) {
      deepSet(tokens['color'] as Record<string, unknown>, tokenNameToPath(c.name), {
        $value:       c.hex ?? c.cssGradient,
        $type:        c.type === 'solid' ? 'color' : 'gradient',
        $extensions: {
          hsl:     c.hsl,
          opacity: c.opacity,
          figmaId: c.figmaId,
        },
      });
    }
  }

  if (ds.typography.length) {
    tokens['typography'] = {};
    for (const t of ds.typography) {
      deepSet(tokens['typography'] as Record<string, unknown>, tokenNameToPath(t.name), {
        $value: {
          fontFamily:    t.fontFamily,
          fontWeight:    t.fontWeight,
          fontSize:      `${t.fontSizeRem}rem`,
          lineHeight:    t.lineHeightUnitless ?? t.lineHeightPx,
          letterSpacing: t.letterSpacingPx !== 0 ? `${t.letterSpacingEm}em` : '0',
          textTransform: t.textTransform,
        },
        $type: 'typography',
      });
    }
  }

  if (ds.spacing.length) {
    tokens['spacing'] = {};
    for (const s of ds.spacing) {
      deepSet(tokens['spacing'] as Record<string, unknown>, tokenNameToPath(s.name), {
        $value:      `${s.valuePx}px`,
        $type:       'dimension',
        $extensions: { rem: `${s.valueRem}rem` },
      });
    }
  }

  if (ds.radius.length) {
    tokens['borderRadius'] = {};
    for (const r of ds.radius) {
      deepSet(tokens['borderRadius'] as Record<string, unknown>, tokenNameToPath(r.name), {
        $value:      `${r.valuePx}px`,
        $type:       'dimension',
        $extensions: { rem: `${r.valueRem}rem` },
      });
    }
  }

  if (ds.shadows.length) {
    tokens['shadow'] = {};
    for (const s of ds.shadows) {
      deepSet(tokens['shadow'] as Record<string, unknown>, tokenNameToPath(s.name), {
        $value: s.cssComposite,
        $type:  'shadow',
        $extensions: {
          layers: s.shadows,
        },
      });
    }
  }

  if (ds.opacity.length) {
    tokens['opacity'] = {};
    for (const o of ds.opacity) {
      deepSet(tokens['opacity'] as Record<string, unknown>, tokenNameToPath(o.name), {
        $value: o.value,
        $type:  'opacity',
      });
    }
  }

  const content = JSON.stringify({ ...tokens, $meta: ds.meta }, null, 2);

  return {
    content,
    filename: 'tokens.json',
    mimeType: 'application/json',
    valid:    validateJSON(content),
  };
}

function validateJSON(content: string): boolean {
  try {
    JSON.parse(content);
    return true;
  } catch {
    return false;
  }
}
