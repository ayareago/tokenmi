import type {
  ColorToken,
  TypographyToken,
  SpacingToken,
  RadiusToken,
  ShadowToken,
  ComponentToken,
} from '../../../shared/types';
import { tokenNameToCssVar, tokenNameToCamelCase } from '../../../shared/utils';
import type { PresetConfig } from './presets/types';

// ─── Token name formatter ────────────────────────────────────────────────────

export function formatTokenName(name: string, naming: PresetConfig['tokenNaming']): string {
  switch (naming) {
    case 'css-var':    return `--${tokenNameToCssVar(name)}`;
    case 'camel-case': return tokenNameToCamelCase(name);
    case 'kebab-case': return tokenNameToCssVar(name);
    case 'original':   return name;
  }
}

// ─── Section renderers ───────────────────────────────────────────────────────

export function renderColors(tokens: ColorToken[], config: PresetConfig): string {
  if (!tokens.length) return '';

  const rows = tokens.map((c) => {
    const name = formatTokenName(c.name, config.tokenNaming);
    const hex  = c.hex ?? 'gradient';
    const hsl  = c.hsl ?? '—';
    const op   = c.opacity < 1 ? c.opacity.toFixed(2) : '1';
    return `| \`${name}\` | \`${hex}\` | ${hsl} | ${op} |`;
  });

  return [
    `## Colors`,
    ``,
    `| Token | Hex | HSL | Opacity |`,
    `|-------|-----|-----|---------|`,
    ...rows,
  ].join('\n');
}

export function renderTypography(tokens: TypographyToken[], config: PresetConfig): string {
  if (!tokens.length) return '';

  const rows = tokens.map((t) => {
    const name = formatTokenName(t.name, config.tokenNaming);
    const lh   = t.lineHeightUnitless != null
      ? t.lineHeightUnitless.toFixed(2)
      : t.lineHeightPx;
    return `| \`${name}\` | ${t.fontFamily} | ${t.fontSizePx}px / ${t.fontSizeRem}rem | ${t.fontWeight} | ${lh} |`;
  });

  return [
    `## Typography`,
    ``,
    `| Token | Family | Size | Weight | Line Height |`,
    `|-------|--------|------|--------|-------------|`,
    ...rows,
  ].join('\n');
}

export function renderSpacing(tokens: SpacingToken[], config: PresetConfig): string {
  if (!tokens.length) return '';

  const rows = tokens.map((s) => {
    const name = formatTokenName(s.name, config.tokenNaming);
    return `| \`${name}\` | ${s.valuePx}px | ${s.valueRem}rem |`;
  });

  return [
    `## Spacing`,
    ``,
    `| Token | px | rem |`,
    `|-------|----|-----|`,
    ...rows,
  ].join('\n');
}

export function renderRadius(tokens: RadiusToken[], config: PresetConfig): string {
  if (!tokens.length) return '';

  const rows = tokens.map((r) => {
    const name = formatTokenName(r.name, config.tokenNaming);
    return `| \`${name}\` | ${r.valuePx}px | ${r.valueRem}rem |`;
  });

  return [
    `## Border Radius`,
    ``,
    `| Token | px | rem |`,
    `|-------|----|-----|`,
    ...rows,
  ].join('\n');
}

export function renderShadows(tokens: ShadowToken[], config: PresetConfig): string {
  if (!tokens.length) return '';

  const rows = tokens.map((s) => {
    const name = formatTokenName(s.name, config.tokenNaming);
    return `| \`${name}\` | \`${s.cssComposite}\` |`;
  });

  return [
    `## Shadows`,
    ``,
    `| Token | CSS Value |`,
    `|-------|-----------|`,
    ...rows,
  ].join('\n');
}

export function renderComponents(tokens: ComponentToken[], _config: PresetConfig): string {
  if (!tokens.length) return '';

  const lines: string[] = [`## Components`, ``];

  for (const comp of tokens) {
    if (comp.type === 'set') {
      lines.push(`### ${comp.name}`);
      if (comp.description) lines.push(`> ${comp.description}`);
      lines.push(``);
      const props = Object.entries(comp.variantProperties);
      if (props.length) {
        for (const [prop, def] of props) {
          lines.push(`- **${prop}**: ${def.values.join(' | ')}`);
        }
      }
      lines.push(``);
    } else {
      lines.push(`- **${comp.name}**${comp.description ? ` — ${comp.description}` : ''}`);
    }
  }

  return lines.join('\n');
}
