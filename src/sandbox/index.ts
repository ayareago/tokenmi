/// <reference types="@figma/plugin-typings" />

import { PLUGIN_UI_WIDTH, PLUGIN_UI_HEIGHT } from '../shared/constants';
import type { UIToSandbox } from '../shared/messages';
import { assemble }         from './assembler';
import { SandboxBridge }    from './bridge';
import { detectSpacingFrame, extractSpacing } from './extractor/spacing';

figma.showUI(__html__, {
  width:  PLUGIN_UI_WIDTH,
  height: PLUGIN_UI_HEIGHT,
  title:  'Tokenmi',
});

figma.ui.onmessage = async (msg: UIToSandbox) => {
  switch (msg.type) {
    case 'RUN_DETECTION':
      await runDetection();
      break;

    case 'SET_SPACING_FRAME':
      await handleSpacingFrameSet(msg.payload.frameId);
      break;

    case 'REQUEST_NODE_NAME': {
      const node = figma.getNodeById(msg.payload.nodeId);
      SandboxBridge.send({
        type:    'NODE_NAME_RESPONSE',
        payload: { name: node?.name ?? null },
      });
      break;
    }

    case 'CLOSE_PLUGIN':
      figma.closePlugin();
      break;
  }
};

async function runDetection(): Promise<void> {
  try {
    // Detect spacing frame candidates
    const candidates = detectSpacingFrame();
    let spacingFrameId: string | undefined;

    if (candidates.length === 1) {
      // Auto-select the only match
      spacingFrameId = candidates[0].frameId;
    } else if (candidates.length > 1) {
      // Multiple candidates — let the user pick
      SandboxBridge.send({
        type:    'SPACING_FRAME_OPTIONS',
        payload: { candidates },
      });
      // Continue without spacing; user will trigger SET_SPACING_FRAME
    }

    const ds = await assemble(spacingFrameId);
    SandboxBridge.sendDetectionComplete(ds);
  } catch (e) {
    SandboxBridge.sendError((e as Error).message, 'assembly');
  }
}

async function handleSpacingFrameSet(frameId: string): Promise<void> {
  try {
    const tokens = extractSpacing(frameId);
    const node   = figma.getNodeById(frameId);
    SandboxBridge.send({
      type:    'SPACING_FRAME_READY',
      payload: { frameId, name: node?.name ?? frameId, tokens },
    });
  } catch (e) {
    SandboxBridge.sendError((e as Error).message, 'spacing');
  }
}
