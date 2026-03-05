import type { SandboxToUI, UIToSandbox } from '../shared/messages';

export class UIBridge {
  static send(msg: UIToSandbox): void {
    parent.postMessage({ pluginMessage: msg }, '*');
  }

  static listen(handler: (msg: SandboxToUI) => void): () => void {
    const listener = (event: MessageEvent) => {
      if (event.data?.pluginMessage) {
        handler(event.data.pluginMessage as SandboxToUI);
      }
    };
    window.addEventListener('message', listener);
    return () => window.removeEventListener('message', listener);
  }

  // Convenience senders
  static runDetection():                  void { this.send({ type: 'RUN_DETECTION' }); }
  static setSpacingFrame(frameId: string): void { this.send({ type: 'SET_SPACING_FRAME', payload: { frameId } }); }
  static requestNodeName(nodeId: string):  void { this.send({ type: 'REQUEST_NODE_NAME', payload: { nodeId } }); }
  static closePlugin():                   void { this.send({ type: 'CLOSE_PLUGIN' }); }
}
