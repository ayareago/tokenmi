import { UIBridge } from '../bridge';
import { useStore }  from '../store';

export function ErrorScreen() {
  const errorMessage = useStore((s) => s.errorMessage);
  const setStatus    = useStore((s) => s.setStatus);

  function handleRetry() {
    setStatus('detecting');
    UIBridge.runDetection();
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center gap-5">
      <div className="w-12 h-12 rounded-2xl bg-red-950/50 border border-red-500/30 flex items-center justify-center">
        <span className="text-red-400 text-xl">✕</span>
      </div>

      <div className="space-y-1.5">
        <p className="text-zinc-100 text-sm font-medium">Detection failed</p>
        {errorMessage && (
          <p className="text-xs text-zinc-500 font-mono bg-surface-card border border-surface-border px-3 py-2 rounded-lg max-w-[240px] break-words">
            {errorMessage}
          </p>
        )}
      </div>

      <button
        onClick={handleRetry}
        className="text-sm font-medium px-5 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
