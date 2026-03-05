import { useStore } from '../store';
import type { Preset } from '../store';

const PRESETS: { value: Preset; label: string }[] = [
  { value: 'generic', label: 'Generic' },
  { value: 'v0',      label: 'v0 (Vercel)' },
  { value: 'lovable', label: 'Lovable' },
  { value: 'bolt',    label: 'Bolt' },
];

export function PluginHeader() {
  const preset    = useStore((s) => s.selectedPreset);
  const setPreset = useStore((s) => s.setPreset);
  const status    = useStore((s) => s.status);

  return (
    <header className="flex items-center justify-between px-3 py-2.5 border-b border-surface-border bg-surface-bg shrink-0">
      {/* Wordmark */}
      <div className="flex items-center gap-1.5">
        <span className="text-brand-400 text-xs select-none">✦</span>
        <span className="text-zinc-100 font-semibold text-sm tracking-tight">Tokenmi</span>
      </div>

      {/* Preset selector — only visible when data is ready */}
      {status === 'ready' && (
        <select
          value={preset}
          onChange={(e) => setPreset(e.target.value as Preset)}
          className="text-2xs border border-surface-border rounded-md px-2 py-1 bg-surface-card text-zinc-300 focus:outline-none focus:border-brand-500 transition-colors cursor-pointer"
        >
          {PRESETS.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
      )}
    </header>
  );
}
