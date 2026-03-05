import { BASE_FONT_SIZE } from '../../shared/constants';

// ─── Unit conversion ─────────────────────────────────────────────────────────

export function pxToRem(px: number): number {
  return +(px / BASE_FONT_SIZE).toFixed(4);
}

// ─── Color conversion ────────────────────────────────────────────────────────

export function to255(v: number): number {
  return Math.round(v * 255);
}

export function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.round(v * 255).toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function rgbToHexAlpha(r: number, g: number, b: number, a: number): string {
  const alpha = Math.round(a * 255).toString(16).padStart(2, '0').toUpperCase();
  return rgbToHex(r, g, b) + alpha;
}

export function rgbToHsl(r: number, g: number, b: number): string {
  const rN = r, gN = g, bN = b;
  const max = Math.max(rN, gN, bN);
  const min = Math.min(rN, gN, bN);
  const l   = (max + min) / 2;
  let h = 0, s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rN: h = ((gN - bN) / d + (gN < bN ? 6 : 0)) / 6; break;
      case gN: h = ((bN - rN) / d + 2)                  / 6; break;
      case bN: h = ((rN - gN) / d + 4)                  / 6; break;
    }
  }

  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

// ─── Gradient conversion ─────────────────────────────────────────────────────

export function gradientToCss(paint: GradientPaint): string {
  const stops = paint.gradientStops
    .map((stop) => {
      const { r, g, b, a } = stop.color;
      const pct  = Math.round(stop.position * 100);
      const rgba = `rgba(${to255(r)},${to255(g)},${to255(b)},${a.toFixed(2)})`;
      return `${rgba} ${pct}%`;
    })
    .join(', ');

  if (paint.type === 'GRADIENT_LINEAR') {
    const t = paint.gradientTransform;
    const angle = Math.round(
      Math.atan2(t[1][0], t[0][0]) * (180 / Math.PI) + 90,
    );
    return `linear-gradient(${angle}deg, ${stops})`;
  }

  if (paint.type === 'GRADIENT_RADIAL') {
    return `radial-gradient(circle, ${stops})`;
  }

  if (paint.type === 'GRADIENT_ANGULAR') {
    return `conic-gradient(${stops})`;
  }

  return `linear-gradient(${stops})`;
}

// ─── Error ───────────────────────────────────────────────────────────────────

export class ExtractionError extends Error {
  constructor(message: string, public readonly stage: string) {
    super(message);
    this.name = 'ExtractionError';
  }
}
