import { BASE_FONT_SIZE } from './constants';

// ─── Unit conversion ─────────────────────────────────────────────────────────

export function pxToRem(px: number): number {
  return +(px / BASE_FONT_SIZE).toFixed(4);
}

// ─── Token name formatters ───────────────────────────────────────────────────

/** "brand/Primary Color" → "brand-primary-color" */
export function tokenNameToCssVar(name: string): string {
  return name
    .toLowerCase()
    .replace(/\//g, '-')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

/** "brand/primary color" → "brandPrimaryColor" */
export function tokenNameToCamelCase(name: string): string {
  return name
    .replace(/[/\s]+(.)/g, (_, c: string) => c.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, '')
    .replace(/^[A-Z]/, (c) => c.toLowerCase());
}

/** "brand/primary" → ["brand", "primary"] */
export function tokenNameToPath(name: string): string[] {
  return name.split('/').map((s) =>
    s.trim().toLowerCase().replace(/\s+/g, '_'),
  );
}

// ─── String utilities ────────────────────────────────────────────────────────

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

// ─── Object utilities ────────────────────────────────────────────────────────

/** Deeply set a value at a path inside an object, creating nodes as needed. */
export function deepSet(
  obj: Record<string, unknown>,
  path: string[],
  value: unknown,
): void {
  let current = obj;
  for (let i = 0; i < path.length - 1; i++) {
    const key = path[i];
    if (!current[key] || typeof current[key] !== 'object') {
      current[key] = {};
    }
    current = current[key] as Record<string, unknown>;
  }
  current[path[path.length - 1]] = value;
}

/** Like deepSet but converts each path segment to camelCase. */
export function deepSetCamel(
  obj: Record<string, unknown>,
  name: string,
  value: unknown,
): void {
  const parts = name.split('/').map((s) => s.trim());
  if (parts.length === 1) {
    obj[tokenNameToCamelCase(name)] = value;
    return;
  }
  let current = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = tokenNameToCamelCase(parts[i]);
    if (!current[key] || typeof current[key] !== 'object') {
      current[key] = {};
    }
    current = current[key] as Record<string, unknown>;
  }
  current[tokenNameToCamelCase(parts[parts.length - 1])] = value;
}
