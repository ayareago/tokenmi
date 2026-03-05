// ─── Core design system ────────────────────────────────────────────────────

export interface DesignSystem {
  meta:       DesignSystemMeta;
  colors:     ColorToken[];
  typography: TypographyToken[];
  spacing:    SpacingToken[];
  radius:     RadiusToken[];
  shadows:    ShadowToken[];
  opacity:    OpacityToken[];
  components: ComponentToken[];
  variables:  VariableCollection[];
  warnings:   Warning[];
}

export interface DesignSystemMeta {
  figmaFileName: string;
  figmaFileKey:  string;
  exportedAt:    string; // ISO 8601
  pluginVersion: string;
  hasVariables:  boolean;
}

// ─── Token types ────────────────────────────────────────────────────────────

export interface ColorToken {
  name:         string;
  figmaId:      string;
  type:         'solid' | 'gradient';
  hex:          string | null;
  hexAlpha?:    string;
  hsl:          string | null;
  rgb:          string | null;
  opacity:      number;
  cssGradient?: string;
  warning?:     string;
}

export interface TypographyToken {
  name:               string;
  figmaId:            string;
  fontFamily:         string;
  fontStyle:          string;
  fontWeight:         number;
  fontSizePx:         number;
  fontSizeRem:        number;
  lineHeightPx:       number | 'auto';
  lineHeightUnitless: number | null;
  letterSpacingPx:    number;
  letterSpacingEm:    number;
  textTransform:      string;
  textDecoration:     string;
  paragraphSpacing:   number;
}

export interface SpacingToken {
  name:     string;
  figmaId:  string;
  valuePx:  number;
  valueRem: number;
}

export interface RadiusToken {
  name:     string;
  figmaId:  string;
  valuePx:  number;
  valueRem: number;
}

export interface ShadowToken {
  name:         string;
  figmaId:      string;
  shadows:      ShadowLayer[];
  cssComposite: string;
}

export interface ShadowLayer {
  type:     'drop-shadow' | 'inner-shadow';
  x:        number;
  y:        number;
  blur:     number;
  spread:   number;
  color:    string;
  opacity:  number;
  cssValue: string;
}

export interface OpacityToken {
  name:    string;
  figmaId: string;
  value:   number; // 0-1
}

export interface ComponentSetToken {
  type:              'set';
  id:                string;
  name:              string;
  figmaId:           string;
  description:       string;
  variantProperties: Record<string, { values: string[] }>;
}

export interface StandaloneComponentToken {
  type:        'standalone';
  id:          string;
  name:        string;
  figmaId:     string;
  description: string;
}

export type ComponentToken = ComponentSetToken | StandaloneComponentToken;

export interface VariableCollection {
  id:        string;
  name:      string;
  modes:     { name: string; modeId: string }[];
  variables: VariableToken[];
}

export interface VariableToken {
  id:           string;
  name:         string;
  resolvedType: 'COLOR' | 'FLOAT' | 'STRING' | 'BOOLEAN';
  valuesByMode: Record<string, VariableValue>;
  scopes:       string[];
  alias:        string | null;
}

export type VariableValue =
  | string
  | number
  | boolean
  | { r: number; g: number; b: number; a: number };

export interface Warning {
  tokenName: string;
  category:  string;
  severity:  'warn' | 'error';
  message:   string;
}

// ─── Spacing frame detection ────────────────────────────────────────────────

export interface SpacingFrameCandidate {
  frameId: string;
  name:    string;
  pageId:  string;
}

// ─── Formatter ──────────────────────────────────────────────────────────────

export interface FormatterResult {
  content:  string;
  filename: string;
  mimeType: string;
  valid:    boolean;
  error?:   string;
}

export type Formatter = (ds: DesignSystem) => FormatterResult;

export type TokenCategory =
  | 'colors'
  | 'typography'
  | 'spacing'
  | 'radius'
  | 'shadows'
  | 'components';
