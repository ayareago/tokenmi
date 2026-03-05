import type { SandboxToUI } from '../shared/messages';
import type { DesignSystem } from '../shared/types';
import type { ExtractionStage } from '../shared/messages';

export class SandboxBridge {
  static send(msg: SandboxToUI): void {
    figma.ui.postMessage(msg);
  }

  static sendDetectionComplete(ds: DesignSystem): void {
    // Must be fully JSON-serializable — strip undefined, circular refs
    const serialized = JSON.parse(JSON.stringify(ds)) as DesignSystem;
    this.send({ type: 'DETECTION_COMPLETE', payload: serialized });
  }

  static sendProgress(stage: ExtractionStage, count = 0): void {
    this.send({ type: 'DETECTION_PROGRESS', payload: { stage, count } });
  }

  static sendError(message: string, stage: ExtractionStage): void {
    this.send({ type: 'DETECTION_ERROR', payload: { message, stage } });
  }
}
