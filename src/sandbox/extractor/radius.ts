import type { RadiusToken } from '../../shared/types';
import { pxToRem } from './utils';

const RADIUS_PATTERN = /^(radius|rounded|corner|border-radius)/i;

export function extractRadius(sourceFrameId?: string): RadiusToken[] {
  if (sourceFrameId) return extractFromFrame(sourceFrameId);
  return inferFromComponents();
}

function inferFromComponents(): RadiusToken[] {
  const seen   = new Map<number, string>();
  const tokens: RadiusToken[] = [];

  for (const component of figma.root.findAllWithCriteria({ types: ['COMPONENT'] })) {
    if (!RADIUS_PATTERN.test(component.name)) continue;

    const radius = (component as ComponentNode).cornerRadius;
    if (typeof radius !== 'number' || radius < 0) continue;

    if (!seen.has(radius)) {
      seen.set(radius, component.name);
      tokens.push({
        name:     component.name,
        figmaId:  component.id,
        valuePx:  radius,
        valueRem: pxToRem(radius),
      });
    }
  }

  return tokens.sort((a, b) => a.valuePx - b.valuePx);
}

function extractFromFrame(frameId: string): RadiusToken[] {
  const frame = figma.getNodeById(frameId);
  if (!frame || (frame.type !== 'FRAME' && frame.type !== 'GROUP')) return [];

  const tokens: RadiusToken[] = [];
  const parent = frame as FrameNode | GroupNode;

  for (const child of parent.children) {
    if (
      child.type !== 'RECTANGLE' &&
      child.type !== 'FRAME' &&
      child.type !== 'ELLIPSE'
    )
      continue;

    const node   = child as RectangleNode | FrameNode;
    const radius = node.cornerRadius;
    if (typeof radius !== 'number' || radius < 0) continue;

    tokens.push({
      name:     child.name,
      figmaId:  child.id,
      valuePx:  radius,
      valueRem: pxToRem(radius),
    });
  }

  return tokens.sort((a, b) => a.valuePx - b.valuePx);
}
