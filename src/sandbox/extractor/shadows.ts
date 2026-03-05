import type { ShadowToken, ShadowLayer } from '../../shared/types';
import { rgbToHex, to255 } from './utils';

export function extractShadows(): ShadowToken[] {
  const styles = figma.getLocalEffectStyles();
  const tokens: ShadowToken[] = [];

  for (const style of styles) {
    const shadowEffects = style.effects.filter(
      (e): e is DropShadowEffect | InnerShadowEffect =>
        (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW') &&
        e.visible !== false,
    );

    if (shadowEffects.length === 0) continue;

    const layers: ShadowLayer[] = shadowEffects.map((e) => {
      const isInner = e.type === 'INNER_SHADOW';
      const inset   = isInner ? 'inset ' : '';
      const { r, g, b, a } = e.color;
      const spread = (e as DropShadowEffect).spread ?? 0;

      const cssValue = `${inset}${e.offset.x}px ${e.offset.y}px ${e.radius}px ${spread}px rgba(${to255(r)},${to255(g)},${to255(b)},${a.toFixed(2)})`;

      return {
        type:     isInner ? 'inner-shadow' : 'drop-shadow',
        x:        e.offset.x,
        y:        e.offset.y,
        blur:     e.radius,
        spread,
        color:    rgbToHex(r, g, b),
        opacity:  a,
        cssValue,
      };
    });

    tokens.push({
      name:         style.name,
      figmaId:      style.id,
      shadows:      layers,
      cssComposite: layers.map((s) => s.cssValue).join(', '),
    });
  }

  return tokens;
}
