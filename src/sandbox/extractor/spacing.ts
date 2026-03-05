import type { SpacingToken, SpacingFrameCandidate } from '../../shared/types';
import { pxToRem, ExtractionError } from './utils';

const SPACING_PATTERN = /^(spacing|space|scale|grid|layout)/i;

export function detectSpacingFrame(): SpacingFrameCandidate[] {
  const candidates: SpacingFrameCandidate[] = [];

  for (const page of figma.root.children) {
    if (page.type !== 'PAGE') continue;
    for (const node of page.children) {
      if (
        (node.type === 'FRAME' || node.type === 'COMPONENT') &&
        SPACING_PATTERN.test(node.name)
      ) {
        candidates.push({ frameId: node.id, name: node.name, pageId: page.id });
      }
    }
  }

  return candidates;
}

export function extractSpacing(frameId: string): SpacingToken[] {
  const frame = figma.getNodeById(frameId);

  if (!frame) {
    throw new ExtractionError(
      'Spacing frame not found — it may have been deleted',
      'spacing',
    );
  }

  if (
    frame.type !== 'FRAME' &&
    frame.type !== 'COMPONENT' &&
    frame.type !== 'GROUP'
  ) {
    throw new ExtractionError(
      `Node "${frame.name}" is not a frame or group`,
      'spacing',
    );
  }

  const tokens: SpacingToken[] = [];
  const parent = frame as FrameNode | GroupNode;

  for (const child of parent.children) {
    if (
      child.type !== 'RECTANGLE' &&
      child.type !== 'FRAME' &&
      child.type !== 'VECTOR' &&
      child.type !== 'ELLIPSE'
    )
      continue;

    const node  = child as RectangleNode | FrameNode;
    const value = node.height; // convention: height = spacing value in px

    if (value <= 0) continue;

    tokens.push({
      name:     child.name,
      figmaId:  child.id,
      valuePx:  value,
      valueRem: pxToRem(value),
    });
  }

  return tokens.sort((a, b) => a.valuePx - b.valuePx);
}
