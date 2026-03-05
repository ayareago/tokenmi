import type { TypographyToken } from '../../shared/types';
import { WarningStore } from '../warnings';
import { pxToRem } from './utils';

export function extractTypography(): TypographyToken[] {
  return figma.getLocalTextStyles().map((style) => {
    const lhPx   = resolveLineHeightPx(style.lineHeight, style.fontSize);
    const lhUnit = resolveLineHeightUnitless(style.lineHeight, style.fontSize);
    const lsPx   = resolveLetterSpacingPx(style.letterSpacing, style.fontSize);
    const weight = fontStyleToWeight(style.fontName.style);

    if (weight === 400 && !WEIGHT_MAP[style.fontName.style.toLowerCase()]) {
      WarningStore.addTokenWarning(
        style.name,
        'typography',
        `Unknown font style "${style.fontName.style}" — defaulting to weight 400`,
      );
    }

    return {
      name:               style.name,
      figmaId:            style.id,
      fontFamily:         style.fontName.family,
      fontStyle:          style.fontName.style,
      fontWeight:         weight,
      fontSizePx:         style.fontSize,
      fontSizeRem:        pxToRem(style.fontSize),
      lineHeightPx:       lhPx,
      lineHeightUnitless: lhUnit,
      letterSpacingPx:    lsPx,
      letterSpacingEm:    style.fontSize > 0 ? lsPx / style.fontSize : 0,
      textTransform:      textCaseToCss(style.textCase),
      textDecoration:     (style.textDecoration ?? 'NONE').toLowerCase().replace('_', '-'),
      paragraphSpacing:   style.paragraphSpacing ?? 0,
    };
  });
}

// ─── Line height resolution ──────────────────────────────────────────────────

function resolveLineHeightPx(lh: LineHeight, fontSize: number): number | 'auto' {
  if (lh.unit === 'AUTO')    return 'auto';
  if (lh.unit === 'PIXELS')  return lh.value;
  if (lh.unit === 'PERCENT') return (lh.value / 100) * fontSize;
  return 'auto';
}

function resolveLineHeightUnitless(lh: LineHeight, fontSize: number): number | null {
  if (lh.unit === 'AUTO')    return null;
  if (lh.unit === 'PIXELS')  return fontSize > 0 ? lh.value / fontSize : null;
  if (lh.unit === 'PERCENT') return lh.value / 100;
  return null;
}

function resolveLetterSpacingPx(ls: LetterSpacing, fontSize: number): number {
  if (ls.unit === 'PIXELS')  return ls.value;
  if (ls.unit === 'PERCENT') return (ls.value / 100) * fontSize;
  return 0;
}

// ─── Font weight map ─────────────────────────────────────────────────────────

const WEIGHT_MAP: Record<string, number> = {
  'thin':        100,
  'extra light': 200,
  'extralight':  200,
  'ultra light': 200,
  'light':       300,
  'regular':     400,
  'normal':      400,
  'medium':      500,
  'semi bold':   600,
  'semibold':    600,
  'demi bold':   600,
  'bold':        700,
  'extra bold':  800,
  'extrabold':   800,
  'ultra bold':  800,
  'black':       900,
  'heavy':       900,
};

export function fontStyleToWeight(style: string): number {
  return WEIGHT_MAP[style.toLowerCase()] ?? 400;
}

// ─── Text case → CSS ─────────────────────────────────────────────────────────

function textCaseToCss(textCase: TextCase | undefined): string {
  switch (textCase) {
    case 'UPPER':      return 'uppercase';
    case 'LOWER':      return 'lowercase';
    case 'TITLE':      return 'capitalize';
    case 'SMALL_CAPS': return 'small-caps';
    default:           return 'none';
  }
}
