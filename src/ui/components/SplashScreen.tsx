import { UIBridge } from '../bridge';
import { useStore }  from '../store';

export function SplashScreen() {
  const setStatus = useStore((s) => s.setStatus);

  function handleDetect() {
    setStatus('detecting');
    UIBridge.runDetection();
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center gap-5 pb-12">

      {/* Icon */}
      <div className="relative shrink-0">
        <div className="w-14 h-14 rounded-2xl bg-brand-950 border border-brand-500/30 flex items-center justify-center shadow-lg shadow-brand-500/10">
          <span className="text-brand-400 text-2xl">✦</span>
        </div>
        <div className="absolute inset-0 rounded-2xl bg-brand-500/10 blur-xl -z-10" />
      </div>

      {/* Copy */}
      <div className="w-full space-y-1.5">
        <h1 className="text-zinc-100 text-base font-semibold">Tokenmi</h1>
        <p className="text-zinc-500 text-xs leading-relaxed w-full">
          Export your Figma design system to AI tools —{' '}
          v0, Lovable, Bolt, and more.
        </p>
      </div>

      {/* CTA */}
      <button
        onClick={handleDetect}
        className="w-full bg-brand-600 hover:bg-brand-500 active:bg-brand-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors shadow-md shadow-brand-500/20"
      >
        Detect Design System
      </button>

      {/* Trust notes */}
      <div className="w-full space-y-1">
        <p className="text-zinc-600 text-2xs">Reads local styles, text styles &amp; variables.</p>
        <p className="text-zinc-600 text-2xs">No data ever leaves your machine.</p>
      </div>

    </div>
  );
}
