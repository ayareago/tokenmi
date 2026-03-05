import type { ColorToken } from '../../shared/types';
import { WarningStore } from '../warnings';
import { rgbToHex, rgbToHexAlpha, rgbToHsl, to255, gradientToCss } from './utils';

export function extractColors(): ColorToken[] {
  const styles = figma.getLocalPaintStyles();
  const tokens: ColorToken[] = [];

  for (const style of styles) {
    if (style.paints.length === 0) {
      tokens.push(makeWarningColor(style.id, style.name, 'No fills defined'));
      continue;
    }

    if (style.paints.length > 1) {
      WarningStore.addTokenWarning(
        style.name,
        'colors',
        `${style.paints.length} fills defined — only first exported`,
      );
    }

    const paint = style.paints[0];

    if (paint.type === 'SOLID') {
      const { r, g, b } = paint.color;
      const opacity = paint.opacity ?? 1;
      tokens.push({
        name:      style.name,
        figmaId:   style.id,
        type:      'solid',
        hex:       rgbToHex(r, g, b),
        hexAlpha:  opacity < 1 ? rgbToHexAlpha(r, g, b, opacity) : undefined,
        hsl:       rgbToHsl(r, g, b),
        rgb:       `rgb(${to255(r)}, ${to255(g)}, ${to255(b)})`,
        opacity,
      });

      if (opacity === 0) {
        WarningStore.addTokenWarning(style.name, 'colors', 'Color is fully transparent');
      }
    } else if (
      paint.type === 'GRADIENT_LINEAR' ||
      paint.type === 'GRADIENT_RADIAL' ||
      paint.type === 'GRADIENT_ANGULAR' ||
      paint.type === 'GRADIENT_DIAMOND'
    ) {
      tokens.push({
        name:        style.name,
        figmaId:     style.id,
        type:        'gradient',
        cssGradient: gradientToCss(paint as GradientPaint),
        hex:         null,
        hsl:         null,
        rgb:         null,
        opacity:     1,
        warning:     'Gradient — CSS value exported, token alias not supported',
      });
    } else {
      tokens.push(makeWarningColor(style.id, style.name, `Unsupported fill type: ${paint.type}`));
    }
  }

  return tokens;
}

function makeWarningColor(figmaId: string, name: string, message: string): ColorToken {
  WarningStore.addTokenWarning(name, 'colors', message);
  return {
    name,
    figmaId,
    type:    'solid',
    hex:     null,
    hsl:     null,
    rgb:     null,
    opacity: 1,
    warning: message,
  };
}
