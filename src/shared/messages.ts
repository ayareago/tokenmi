import type { DesignSystem, SpacingFrameCandidate, SpacingToken } from './types';

// ─── Extraction stages ──────────────────────────────────────────────────────

export type ExtractionStage =
  | 'colors'
  | 'typography'
  | 'spacing'
  | 'radius'
  | 'shadows'
  | 'opacity'
  | 'variables'
  | 'components'
  | 'assembly';

// ─── Message contracts ──────────────────────────────────────────────────────

export type SandboxToUI =
  | { type: 'DETECTION_COMPLETE';    payload: DesignSystem }
  | { type: 'DETECTION_PROGRESS';    payload: { stage: ExtractionStage; count: number } }
  | { type: 'DETECTION_ERROR';       payload: { message: string; stage: ExtractionStage } }
  | { type: 'SPACING_FRAME_OPTIONS'; payload: { candidates: SpacingFrameCandidate[] } }
  | { type: 'SPACING_FRAME_READY';   payload: { frameId: string; name: string; tokens: SpacingToken[] } }
  | { type: 'NODE_NAME_RESPONSE';    payload: { name: string | null } };

export type UIToSandbox =
  | { type: 'RUN_DETECTION' }
  | { type: 'SET_SPACING_FRAME';  payload: { frameId: string } }
  | { type: 'REQUEST_NODE_NAME'; payload: { nodeId: string } }
  | { type: 'CLOSE_PLUGIN' };
